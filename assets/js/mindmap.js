/* 格物 · 交互式思维导图
 * 桌面端：双侧模块卡片 + 中心根节点 + SVG 渐变连线；支持拖拽平移、按钮/ Ctrl+滚轮缩放、适应画布。
 * 移动端：自动切换为纵向模块卡片列表（纯 CSS 断点，无需额外库）。
 * 依赖：window.GEWU_ICONS；数据与状态通过 options 注入，不直接读写 localStorage。
 */
(function (global) {
  'use strict';

  var W = 1340;
  var PAD = 28;
  var CARD_W = 392;
  var ROOT_W = 236;
  var TOP = 24;
  var GAP_Y = 26;
  var MIN_H = 680;
  var FILTERS = ['all', 'high', 'key', 'learned', 'unlearned'];

  function esc(v) {
    return String(v === undefined || v === null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function create(root, options) {
    if (!root || !options || !options.data) return null;
    var data = options.data;
    var topics = data.topics || [];
    var modules = data.modules || [];
    var topicById = new Map(topics.map(function (t) { return [t.id, t]; }));
    var icon = function (name, size, cls) { return global.GEWU_ICONS.get(name, size, cls); };
    var getState = options.getState || function () { return { learned: {}, choice: {}, big: {} }; };
    var onToggleLearned = options.onToggleLearned || function () {};
    var filter = FILTERS.indexOf(options.initialFilter) >= 0 ? options.initialFilter : 'all';
    var mq = global.matchMedia ? global.matchMedia('(min-width: 900px)') : null;
    var isDesktop = function () { return mq ? mq.matches : true; };
    var wasDesktop = isDesktop();
    var lastSig = null;
    var lastVw = 0;
    var baseScale = 0.9;
    var scale = 0.9;
    var tx = 0;
    var ty = 0;
    var destroyed = false;
    var rafId = null;

    function moduleCardHtml(m, mobile) {
      var mTopics = topics.filter(function (t) { return t.moduleId === m.id; });
      var rows = mTopics.map(function (t) {
        var hf = t.highFrequency || {};
        return '<div class="topic-row" data-topic-row data-topic-id="' + esc(t.id) + '" style="--mc:' + esc(m.color) + ';--mt:' + esc(m.tint) + '">' +
          '<a class="topic-link" href="#/topic/' + esc(t.id) + '" title="' + esc(t.title) + '">' +
            '<span class="topic-code">' + esc(t.id) + '</span>' +
            '<span class="topic-name">' + esc(t.mapTitle || t.title) + '</span>' +
          '</a>' +
          '<span class="topic-tags">' +
            (hf.isHigh ? '<span class="mini-tag tag-hf" title="近六年湖北卷考查 ' + esc(hf.years) + ' 年、累计 ' + esc(hf.score) + ' 分">' + icon('flame', 11) + '<span>高频</span></span>' : '') +
            (t.isKey ? '<span class="mini-tag tag-key" title="' + esc(t.keyReason) + '">' + icon('target', 11) + '<span>重难点</span></span>' : '') +
          '</span>' +
          '<button type="button" class="topic-check" data-action="toggle-learned" data-topic-id="' + esc(t.id) + '" aria-pressed="false" aria-label="标记已学完：' + esc(t.title) + '" title="标记为已学完">' + icon('check', 12) + '</button>' +
        '</div>';
      }).join('');
      return '<section class="module-card' + (mobile ? ' module-card--mobile' : '') + '" data-mm-card data-module-id="' + esc(m.id) + '" style="--mc:' + esc(m.color) + ';--mt:' + esc(m.tint) + ';--mi:' + m.order + '" aria-labelledby="mm-title-' + esc(m.id) + '-' + (mobile ? 'm' : 'd') + '">' +
        '<div class="module-head">' +
          '<span class="module-badge">' + icon(m.icon || 'layers', 20) + '</span>' +
          '<div class="module-head-main">' +
            '<div class="module-kicker">模块 ' + String(m.order).padStart(2, '0') + ' · ' + mTopics.length + ' 个考点</div>' +
            '<h3 class="module-title" id="mm-title-' + esc(m.id) + '-' + (mobile ? 'm' : 'd') + '">' + esc(m.shortTitle) + '</h3>' +
            '<div class="module-books">' + esc(m.books) + '</div>' +
          '</div>' +
          '<div class="module-side"><span class="module-learned" data-module-learned="' + esc(m.id) + '">0/' + mTopics.length + '</span><span class="module-side-label">已学完</span></div>' +
        '</div>' +
        '<div class="module-topics">' + rows + '</div>' +
      '</section>';
    }

    function rootHtml(mobile) {
      return '<div class="' + (mobile ? 'mobile-root' : 'map-root') + '" data-mm-root>' +
        '<div class="root-seal">' + icon('sparkle', 22) + '</div>' +
        '<div class="root-kicker">GEWU · PHYSICS</div>' +
        '<div class="root-title">高中物理</div>' +
        '<div class="root-sub">' + (mobile ? '真题知识图谱' : '知识图谱') + '</div>' +
        '<div class="root-divider"></div>' +
        '<div class="root-progress"><b data-mm-learned>0</b><span> / <span data-mm-total>' + topics.length + '</span> 个考点已学完</span></div>' +
        '<div class="root-bar"><i data-mm-bar></i></div>' +
        '<div class="root-foot">' + modules.length + ' 大模块 · ' + (data.meta && data.meta.counts ? data.meta.counts.questions : 360) + ' 道高考真题</div>' +
      '</div>';
    }

    function skeleton() {
      return '<div class="map-viewport" data-mm-viewport tabindex="0" aria-label="高中物理知识图谱画布，可拖动平移，或使用工具栏缩放与适应">' +
          '<div class="map-canvas" data-mm-canvas>' +
            '<svg class="map-links" data-mm-links aria-hidden="true" focusable="false"></svg>' +
            rootHtml(false) +
            modules.map(function (m) { return moduleCardHtml(m, false); }).join('') +
            '<div class="map-empty" data-mm-empty hidden>' +
              '<span class="map-empty-icon">' + icon('compass', 30) + '</span>' +
              '<h3>这个筛选下还没有考点</h3>' +
              '<p>换个筛选条件，或先标记几个已学完的考点。</p>' +
            '</div>' +
          '</div>' +
          '<div class="map-overlay map-overlay-top"><span class="map-status-pill">' + icon('layers', 13) + '<span data-mm-status>全部 ' + topics.length + ' 个考点</span></span></div>' +
          '<div class="map-hint">' + icon('hand', 13) + '<span>拖动平移 · Ctrl + 滚轮缩放</span></div>' +
          '<div class="map-toolbar" role="group" aria-label="导图缩放控制">' +
            '<button type="button" data-mm="zoom-out" aria-label="缩小" title="缩小（-）">' + icon('minus', 16) + '</button>' +
            '<span class="zoom-readout" data-mm-readout aria-live="polite">100%</span>' +
            '<button type="button" data-mm="zoom-in" aria-label="放大" title="放大（+）">' + icon('plus', 16) + '</button>' +
            '<span class="toolbar-divider"></span>' +
            '<button type="button" data-mm="fit" class="fit-btn" aria-label="适应画布" title="适应画布（0）">' + icon('maximize', 14) + '<span>适应</span></button>' +
          '</div>' +
        '</div>' +
        '<div class="map-mobile">' +
          rootHtml(true) +
          '<div class="map-mobile-empty" data-mm-mobile-empty hidden><h3>这个筛选下还没有考点</h3><p>换个筛选条件，或先标记几个已学完的考点。</p></div>' +
          modules.map(function (m) { return moduleCardHtml(m, true); }).join('') +
        '</div>' +
        '<div class="map-mobile-tip">' + icon('info', 13) + '<span>点右上角圆点可标记“已学完”；点击考点进入知识、网课与真题。</span></div>';
    }

    root.innerHTML = skeleton();
    var viewport = root.querySelector('[data-mm-viewport]');
    var canvas = root.querySelector('[data-mm-canvas]');
    var rootEl = viewport.querySelector('[data-mm-root]');
    var linksEl = viewport.querySelector('[data-mm-links]');
    var readout = viewport.querySelector('[data-mm-readout]');
    var mobile = root.querySelector('.map-mobile');
    var rootSignature = null;

    function matchesFilter(t, state, f) {
      switch (f) {
        case 'high': return !!(t.highFrequency && t.highFrequency.isHigh);
        case 'key': return !!t.isKey;
        case 'learned': return !!state.learned[t.id];
        case 'unlearned': return !state.learned[t.id];
        default: return true;
      }
    }

    function applyStateEffects(state) {
      var learnedCount = 0;
      topics.forEach(function (t) { if (state.learned[t.id]) learnedCount++; });
      root.querySelectorAll('[data-topic-row]').forEach(function (row) {
        var tid = row.getAttribute('data-topic-id');
        var t = topicById.get(tid);
        if (!t) return;
        var on = !!state.learned[tid];
        row.classList.toggle('is-learned', on);
        var btn = row.querySelector('.topic-check');
        if (btn) {
          btn.classList.toggle('is-on', on);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
          btn.setAttribute('aria-label', (on ? '取消已学完：' : '标记已学完：') + t.title);
          btn.setAttribute('title', on ? '已学完，点击取消' : '标记为已学完');
        }
      });
      root.querySelectorAll('[data-mm-learned]').forEach(function (el) { el.textContent = String(learnedCount); });
      root.querySelectorAll('[data-mm-total]').forEach(function (el) { el.textContent = String(topics.length); });
      var pct = topics.length ? Math.round(learnedCount / topics.length * 100) : 0;
      root.querySelectorAll('[data-mm-bar]').forEach(function (el) { el.style.width = pct + '%'; });
      modules.forEach(function (m) {
        var list = topics.filter(function (t) { return t.moduleId === m.id; });
        var done = list.filter(function (t) { return state.learned[t.id]; }).length;
        root.querySelectorAll('[data-module-learned="' + m.id + '"]').forEach(function (el) {
          el.textContent = done + '/' + list.length;
          el.classList.toggle('is-done', list.length > 0 && done === list.length);
        });
        root.querySelectorAll('[data-mm-card][data-module-id="' + m.id + '"]').forEach(function (card) {
          card.classList.toggle('is-module-done', list.length > 0 && done === list.length);
        });
      });
    }

    function applyVisibility(state) {
      var visibleIds = [];
      topics.forEach(function (t) {
        var show = matchesFilter(t, state, filter);
        if (show) visibleIds.push(t.id);
        root.querySelectorAll('[data-topic-row][data-topic-id="' + t.id + '"]').forEach(function (row) {
          row.hidden = !show;
          var link = row.querySelector('.topic-link');
          var btn = row.querySelector('.topic-check');
          if (link) link.setAttribute('tabindex', show ? '0' : '-1');
          if (btn) btn.disabled = !show;
        });
      });
      var visibleSet = new Set(visibleIds);
      modules.forEach(function (m) {
        var list = topics.filter(function (t) { return t.moduleId === m.id; });
        var visibleCount = list.filter(function (t) { return visibleSet.has(t.id); }).length;
        root.querySelectorAll('[data-mm-card][data-module-id="' + m.id + '"]').forEach(function (card) {
          card.hidden = visibleCount === 0;
        });
      });
      var empty = visibleIds.length === 0;
      root.querySelectorAll('[data-mm-empty], [data-mm-mobile-empty]').forEach(function (el) { el.hidden = !empty; });
      root.querySelectorAll('[data-mm-status]').forEach(function (el) {
        el.textContent = filter === 'all' ? ('全部 ' + topics.length + ' 个考点') : ('筛选出 ' + visibleIds.length + ' / ' + topics.length + ' 个考点');
      });
      return filter + '|' + visibleIds.join(',');
    }

    function clampPan() {
      var H = parseFloat(canvas.style.height) || 760;
      var vw = viewport.clientWidth;
      var vh = viewport.clientHeight;
      var sw = W * scale;
      var sh = H * scale;
      if (sw <= vw) tx = (vw - sw) / 2;
      else tx = Math.min(80, Math.max(vw - sw - 80, tx));
      if (sh <= vh) ty = (vh - sh) / 2;
      else ty = Math.min(80, Math.max(vh - sh - 80, ty));
    }

    function applyTransform() {
      canvas.style.transform = 'translate(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px) scale(' + scale.toFixed(4) + ')';
      if (readout) readout.textContent = Math.round(scale / baseScale * 100) + '%';
    }

    function drawLinks() {
      var rootTop = parseFloat(rootEl.style.top) || 0;
      var rootH = rootEl.offsetHeight;
      var sy = rootTop + rootH / 2;
      var sxL = (W - ROOT_W) / 2 - 8;
      var sxR = (W + ROOT_W) / 2 + 8;
      var defs = '';
      var paths = '';
      modules.forEach(function (m, idx) {
        var card = viewport.querySelector('[data-mm-card][data-module-id="' + m.id + '"]');
        if (!card || card.hidden) return;
        var isLeft = idx % 2 === 0;
        var cardX = parseFloat(card.style.left) || 0;
        var cardY = parseFloat(card.style.top) || 0;
        var cardH = card.offsetHeight;
        var sx = isLeft ? sxL : sxR;
        var txp = isLeft ? cardX + CARD_W + 10 : cardX - 10;
        var tyv = cardY + cardH / 2;
        var dir = isLeft ? -1 : 1;
        var c1x = sx + dir * 74;
        var c2x = txp - dir * 74;
        var d = 'M ' + sx + ' ' + sy + ' C ' + c1x + ' ' + sy + ', ' + c2x + ' ' + tyv + ', ' + txp + ' ' + tyv;
        defs += '<linearGradient id="mm-grad-' + esc(m.id) + '" gradientUnits="userSpaceOnUse" x1="' + sx + '" y1="' + sy + '" x2="' + txp + '" y2="' + tyv + '">' +
          '<stop offset="0" stop-color="#e2bf79" stop-opacity="0.8"></stop><stop offset="1" stop-color="' + esc(m.color) + '" stop-opacity="0.9"></stop></linearGradient>';
        paths += '<path class="map-link-halo" d="' + d + '" fill="none" stroke="' + esc(m.color) + '" stroke-opacity="0.08" stroke-width="12" stroke-linecap="round"></path>' +
          '<path class="map-link" d="' + d + '" fill="none" stroke="url(#mm-grad-' + esc(m.id) + ')" stroke-width="2.4" stroke-linecap="round"></path>' +
          '<circle class="map-link-dot" cx="' + txp + '" cy="' + tyv + '" r="4.4" fill="' + esc(m.color) + '" stroke="#fffdf8" stroke-width="2"></circle>';
      });
      linksEl.setAttribute('viewBox', '0 0 ' + W + ' ' + H_now);
      linksEl.setAttribute('width', W);
      linksEl.setAttribute('height', H_now);
      linksEl.style.width = W + 'px';
      linksEl.style.height = H_now + 'px';
      linksEl.innerHTML = '<defs>' + defs + '</defs>' + paths;
    }

    var H_now = 760;

    function layout() {
      if (!isDesktop()) return;
      var leftCards = [];
      var rightCards = [];
      modules.forEach(function (m, idx) {
        var card = viewport.querySelector('[data-mm-card][data-module-id="' + m.id + '"]');
        if (!card) return;
        card.style.width = CARD_W + 'px';
        (idx % 2 === 0 ? leftCards : rightCards).push(card);
      });
      function place(list, x) {
        var y = TOP;
        list.forEach(function (card) {
          if (card.hidden) return;
          card.style.left = x + 'px';
          card.style.top = y + 'px';
          y += card.offsetHeight + GAP_Y;
        });
        return y - GAP_Y;
      }
      var leftBottom = place(leftCards, PAD);
      var rightBottom = place(rightCards, W - PAD - CARD_W);
      var cardsBottom = Math.max(leftBottom, rightBottom, TOP);
      // 底部为悬浮的提示条与缩放工具条留白，避免遮挡最后一行考点。
      H_now = Math.max(cardsBottom + TOP + 64, MIN_H);
      canvas.style.width = W + 'px';
      canvas.style.height = H_now + 'px';
      rootEl.style.width = ROOT_W + 'px';
      rootEl.style.left = ((W - ROOT_W) / 2) + 'px';
      var rootH = rootEl.offsetHeight;
      rootEl.style.top = Math.max(TOP, Math.round((H_now - rootH) / 2)) + 'px';
      drawLinks();
    }

    function fit() {
      if (!isDesktop()) return;
      var H = parseFloat(canvas.style.height) || H_now;
      var vw = viewport.clientWidth;
      if (!vw) return;
      baseScale = Math.min(1.04, Math.max(0.55, (vw - 16) / W));
      scale = baseScale;
      viewport.style.height = Math.round(H * baseScale) + 'px';
      tx = (vw - W * scale) / 2;
      ty = 0;
      clampPan();
      applyTransform();
    }

    function zoomAt(factor, px, py) {
      if (!isDesktop()) return;
      var vw = viewport.clientWidth;
      var vh = viewport.clientHeight;
      if (!vw || !vh) return;
      var H = parseFloat(canvas.style.height) || H_now;
      var target = scale * factor;
      target = Math.min(baseScale * 2.2, Math.max(baseScale * 0.72, target));
      if (Math.abs(target - scale) < 0.0005) return;
      var k = target / scale;
      tx = px - (px - tx) * k;
      ty = py - (py - ty) * k;
      scale = target;
      clampPan();
      applyTransform();
    }

    function zoomButton(factor) {
      var vw = viewport.clientWidth;
      var vh = viewport.clientHeight;
      zoomAt(factor, vw / 2, vh / 2);
    }

    function refresh(opts) {
      if (destroyed) return;
      opts = opts || {};
      var state = getState();
      applyStateEffects(state);
      var sig = applyVisibility(state);
      var desktop = isDesktop();
      if (desktop) {
        if (sig !== lastSig || opts.forceFit || !wasDesktop) {
          lastSig = sig;
          layout();
          fit();
        }
        lastVw = viewport.clientWidth;
      } else {
        lastSig = sig;
      }
      wasDesktop = desktop;
      if (opts.forceFit && desktop) fit();
    }

    function setFilter(next) {
      if (FILTERS.indexOf(next) < 0) return;
      filter = next;
      refresh({ forceFit: true });
    }

    function scheduleResize() {
      if (destroyed) return;
      if (rafId) return;
      rafId = global.requestAnimationFrame(function () {
        rafId = null;
        if (destroyed) return;
        var desktop = isDesktop();
        if (!desktop) { wasDesktop = false; lastSig = null; return; }
        if (!wasDesktop) { refresh({ forceFit: true }); return; }
        var vw = viewport.clientWidth;
        if (vw && Math.abs(vw - lastVw) > 1) {
          lastVw = vw;
          layout();
          fit();
        }
      });
    }

    // ---- 事件绑定 ----
    function onRootClick(e) {
      var btn = e.target.closest('[data-action="toggle-learned"]');
      if (btn && root.contains(btn)) {
        e.preventDefault();
        var tid = btn.getAttribute('data-topic-id');
        if (tid && btn.getAttribute('data-mm-busy') !== '1') onToggleLearned(tid, btn);
      }
    }

    var pan = null;
    function onPointerDown(e) {
      if (e.button !== undefined && e.button !== 0) return;
      var interactive = e.target.closest('a, button, .map-toolbar');
      if (interactive) return;
      pan = { id: e.pointerId, x: e.clientX, y: e.clientY, tx: tx, ty: ty };
      try { viewport.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      viewport.classList.add('is-panning');
      e.preventDefault();
    }
    function onPointerMove(e) {
      if (!pan || e.pointerId !== pan.id) return;
      tx = pan.tx + (e.clientX - pan.x);
      ty = pan.ty + (e.clientY - pan.y);
      clampPan();
      applyTransform();
    }
    function endPan(e) {
      if (!pan || (e && e.pointerId !== undefined && e.pointerId !== pan.id)) return;
      try { viewport.releasePointerCapture(pan.id); } catch (err) { /* ignore */ }
      pan = null;
      viewport.classList.remove('is-panning');
    }
    function onWheel(e) {
      if (!e.ctrlKey) return;
      e.preventDefault();
      var rect = viewport.getBoundingClientRect();
      var factor = Math.exp(-e.deltaY * 0.0018);
      zoomAt(factor, e.clientX - rect.left, e.clientY - rect.top);
    }
    function onToolbarClick(e) {
      var btn = e.target.closest('[data-mm]');
      if (!btn || !viewport.contains(btn)) return;
      var action = btn.getAttribute('data-mm');
      if (action === 'zoom-in') zoomButton(1.16);
      else if (action === 'zoom-out') zoomButton(1 / 1.16);
      else if (action === 'fit') fit();
    }
    function onKeyDown(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest('a, button')) return;
      var vw = viewport.clientWidth;
      var vh = viewport.clientHeight;
      if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomAt(1.16, vw / 2, vh / 2); }
      else if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomAt(1 / 1.16, vw / 2, vh / 2); }
      else if (e.key === '0') { e.preventDefault(); fit(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); tx += 48; clampPan(); applyTransform(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); tx -= 48; clampPan(); applyTransform(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); ty += 48; clampPan(); applyTransform(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); ty -= 48; clampPan(); applyTransform(); }
    }

    root.addEventListener('click', onRootClick);
    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove);
    viewport.addEventListener('pointerup', endPan);
    viewport.addEventListener('pointercancel', endPan);
    viewport.addEventListener('wheel', onWheel, { passive: false });
    viewport.addEventListener('click', onToolbarClick);
    viewport.addEventListener('keydown', onKeyDown);
    global.addEventListener('resize', scheduleResize);
    var ro = null;
    if (global.ResizeObserver) {
      ro = new ResizeObserver(function () { scheduleResize(); });
      ro.observe(root);
    }

    refresh({ forceFit: true });

    return {
      refresh: refresh,
      setFilter: setFilter,
      fit: fit,
      getFilter: function () { return filter; },
      zoomBy: function (factor) { zoomButton(factor); },
      destroy: function () {
        destroyed = true;
        if (rafId) { global.cancelAnimationFrame(rafId); rafId = null; }
        root.removeEventListener('click', onRootClick);
        viewport.removeEventListener('pointerdown', onPointerDown);
        viewport.removeEventListener('pointermove', onPointerMove);
        viewport.removeEventListener('pointerup', endPan);
        viewport.removeEventListener('pointercancel', endPan);
        viewport.removeEventListener('wheel', onWheel);
        viewport.removeEventListener('click', onToolbarClick);
        viewport.removeEventListener('keydown', onKeyDown);
        global.removeEventListener('resize', scheduleResize);
        if (ro) { ro.disconnect(); ro = null; }
      }
    };
  }

  global.GEWU_MINDMAP = { create: create, FILTERS: FILTERS };
})(window);
