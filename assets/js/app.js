(function () {
  'use strict';

  var D = window.PHYSICS_DATA;
  var doc = document;
  if (!D || !window.GEWU_STORE || !window.GEWU_ICONS || !window.GEWU_MINDMAP) {
    var boot = doc.getElementById('app');
    if (boot) {
      var missing = [];
      if (!D) missing.push('题库数据');
      if (!window.GEWU_ICONS) missing.push('图标组件');
      if (!window.GEWU_STORE) missing.push('进度存储');
      if (!window.GEWU_MINDMAP) missing.push('导图组件');
      boot.innerHTML = '<div class="boot boot-error"><b>应用数据没有加载成功。</b><span>如果你是从网上打开，可能是网络较慢或连接中断，请检查网络后重新加载；如果你打开的是本地文件，请确认已完整解压，且 data/ 与 assets/ 位于同一目录，不要单独移动 index.html。</span><a class="btn btn-primary" href="./">重新加载</a>' + (missing.length ? '<span class="boot-error-detail">未能加载：' + missing.join('、') + '</span>' : '') + '</div>';
    }
    return;
  }

  var topics = D.topics.slice().sort(function (a, b) { return a.order - b.order; });
  var modules = D.modules.slice().sort(function (a, b) { return a.order - b.order; });
  var topicMap = new Map(topics.map(function (t) { return [t.id, t]; }));
  var questionMap = new Map(D.questions.map(function (q) { return [q.id, q]; }));
  var moduleMap = new Map(modules.map(function (m) { return [m.id, m]; }));
  var STORE = window.GEWU_STORE.createStore(D);
  var COUNTS = {
    modules: modules.length,
    topics: topics.length,
    questions: D.questions.length,
    choice: D.questions.filter(function (q) { return q.role === 'choice'; }).length,
    big: D.questions.filter(function (q) { return q.role === 'big'; }).length
  };
  var HIGH_TOPICS = topics.filter(function (t) { return t.highFrequency && t.highFrequency.isHigh; });
  var KEY_TOPICS = topics.filter(function (t) { return t.isKey; });
  var MAP_FILTERS = [
    { key: 'all', label: '全部', icon: 'layers' },
    { key: 'high', label: '高频考点', icon: 'flame' },
    { key: 'key', label: '重难点', icon: 'target' },
    { key: 'learned', label: '已学完', icon: 'checkCircle' },
    { key: 'unlearned', label: '未学完', icon: 'circle' }
  ];

  var ui = {
    currentRoute: null,
    mapController: null,
    mapFilter: 'all',
    topicsFilter: { query: '', module: 'all', status: 'all', tag: 'all' },
    selection: { qid: null, labels: [] },
    storageDismissed: false,
    lightboxFocus: null
  };

  /* ------------------------------------------------------------------ *
   * 基础工具
   * ------------------------------------------------------------------ */

  function $(selector, root) { return (root || doc).querySelector(selector); }
  function $$(selector, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(selector)); }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function icon(name, size, cls) {
    var out = window.GEWU_ICONS.get(name, size || 16, cls || '');
    return out || '';
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function prefersReducedMotion() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  var RING_R = 52;
  var RING_C = 2 * Math.PI * RING_R;
  function ringHtml(pct) {
    var p = Math.max(0, Math.min(100, Number(pct) || 0));
    var offset = RING_C * (1 - p / 100);
    return '<svg class="ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
      '<circle class="ring-track" cx="60" cy="60" r="' + RING_R + '"></circle>' +
      '<circle class="ring-value" cx="60" cy="60" r="' + RING_R + '" stroke-dasharray="' + RING_C.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '"></circle>' +
      '</svg>';
  }

  function starsHtml(n, size) {
    var v = Math.max(0, Math.min(5, parseInt(n, 10) || 0));
    var html = '';
    for (var i = 0; i < 5; i++) {
      html += '<span class="star ' + (i < v ? 'is-on' : '') + '">' + icon('star', size || 11) + '</span>';
    }
    return '<span class="stars" role="img" aria-label="难度 ' + v + ' 星（共 5 星）">' + html + '</span>';
  }

  function diffLabel(n) {
    var found = (D.meta.difficultyScale || []).filter(function (x) { return x.stars === n; })[0];
    return found ? found.label : '';
  }

  function fmtPlay(n) {
    n = Number(n) || 0;
    if (n >= 1e8) return (n / 1e8).toFixed(1).replace(/\.0$/, '') + ' 亿';
    if (n >= 1e4) {
      var w = n / 1e4;
      return (w >= 100 ? Math.round(w) : w.toFixed(1).replace(/\.0$/, '')) + ' 万';
    }
    return String(n);
  }

  function fmtDuration(sec) {
    sec = Math.max(0, Math.round(Number(sec) || 0));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    return h ? h + ':' + pad2(m) + ':' + pad2(s) : m + ':' + pad2(s);
  }

  function dateOnly(value) {
    if (!value) return '';
    var m = String(value).match(/^(\d{4}-\d{2}-\d{2})/);
    return m ? m[1] : String(value).slice(0, 10);
  }

  function fmtDateTime(iso) {
    if (!iso) return '未知时间';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function verifiedOn() {
    var lv = D.sources && D.sources.linkVerification;
    return (lv && lv.verifiedOn) || dateOnly(D.linksVerifiedAt) || '';
  }

  /* ------------------------------------------------------------------ *
   * 学习状态统计
   * ------------------------------------------------------------------ */

  function correctLetters(q) {
    return String(q.correctAnswer || '').toUpperCase().replace(/[^A-Z]/g, '').split('').filter(Boolean).sort();
  }

  function isMultiChoice(q) {
    return (q.type && q.type.indexOf('多选') >= 0) || correctLetters(q).length > 1;
  }

  function choiceStatus(q, rec) {
    if (!rec) return 'todo';
    var sel = (rec.selected || []).slice().sort();
    var ans = correctLetters(q);
    if (sel.join('') === ans.join('')) return 'correct';
    if (sel.length < ans.length && sel.every(function (l) { return ans.indexOf(l) >= 0; })) return 'partial';
    return 'wrong';
  }

  function choiceStatusText(status) {
    return status === 'correct' ? '答对' : status === 'partial' ? '漏选' : status === 'wrong' ? '答错' : '未作答';
  }

  function bigStatusLabel(status) {
    return status === 'mastered' ? '已掌握' : status === 'review' ? '还需巩固' : status === 'seen' ? '已看解析' : '未作答';
  }

  function computeGlobalStats() {
    var st = STORE.getState();
    var g = { learned: 0, choiceDone: 0, choiceCorrect: 0, bigRevealed: 0, bigMastered: 0, bigReview: 0 };
    topics.forEach(function (t) { if (st.learned[t.id]) g.learned++; });
    D.questions.forEach(function (q) {
      var rec = q.role === 'choice' ? st.choice[q.id] : st.big[q.id];
      if (q.role === 'choice' && rec) {
        g.choiceDone++;
        if (choiceStatus(q, rec) === 'correct') g.choiceCorrect++;
      } else if (q.role === 'big' && rec) {
        if (rec.revealed) g.bigRevealed++;
        if (rec.status === 'mastered') g.bigMastered++;
        if (rec.status === 'review') g.bigReview++;
      }
    });
    g.practiceDone = g.choiceDone + g.bigRevealed;
    return g;
  }

  function computeTopicStats(tid) {
    var st = STORE.getState();
    var t = topicMap.get(tid);
    var out = { learned: !!st.learned[tid], choiceDone: 0, choiceCorrect: 0, bigRevealed: 0, bigMastered: 0, bigReview: 0, practiceDone: 0, practiceTotal: 12, pct: 0 };
    if (!t) return out;
    t.questionIds.choice.forEach(function (qid) {
      var rec = st.choice[qid];
      if (rec) {
        out.choiceDone++;
        if (choiceStatus(questionMap.get(qid), rec) === 'correct') out.choiceCorrect++;
      }
    });
    t.questionIds.big.forEach(function (qid) {
      var rec = st.big[qid];
      if (rec) {
        if (rec.revealed) out.bigRevealed++;
        if (rec.status === 'mastered') out.bigMastered++;
        if (rec.status === 'review') out.bigReview++;
      }
    });
    out.practiceTotal = t.questionIds.choice.length + t.questionIds.big.length;
    out.practiceDone = out.choiceDone + out.bigMastered;
    out.pct = out.practiceTotal ? Math.round(out.practiceDone / out.practiceTotal * 100) : 0;
    return out;
  }

  /* ------------------------------------------------------------------ *
   * 通用片段
   * ------------------------------------------------------------------ */

  function tagsHtml(t, detailed) {
    var html = '';
    var hf = t.highFrequency || {};
    if (hf.isHigh) {
      if (detailed) {
        html += '<span class="badge badge-hf" title="' + esc(hf.basis || '') + '">' + icon('flame', 13) + '<span>高频考点</span><b>' + hf.years + ' 年 · ' + hf.score + ' 分</b></span>';
      } else {
        html += '<span class="mini-tag tag-hf" title="' + esc(hf.basis || '') + '">' + icon('flame', 11) + '<span>高频</span></span>';
      }
    }
    if (t.isKey) {
      if (detailed) {
        html += '<span class="badge badge-key" title="' + esc(t.keyReason || '') + '">' + icon('target', 13) + '<span>重难点</span></span>';
      } else {
        html += '<span class="mini-tag tag-key" title="' + esc(t.keyReason || '') + '">' + icon('target', 11) + '<span>重难点</span></span>';
      }
    }
    return html;
  }

  function learnedControlHtml(t, learned) {
    return '<button type="button" class="btn learn-btn ' + (learned ? 'is-learned' : '') + '" data-action="toggle-learned-topic" data-topic-id="' + esc(t.id) + '" aria-pressed="' + (learned ? 'true' : 'false') + '">' +
      icon(learned ? 'checkCircle' : 'circle', 16) + '<span>' + (learned ? '已学完 · 点击取消' : '标记为已学完') + '</span></button>';
  }

  /* ------------------------------------------------------------------ *
   * 路由与导航
   * ------------------------------------------------------------------ */

  function parseRoute() {
    var raw = String(window.location.hash || '').replace(/^#\/?/, '');
    raw = raw.split('?')[0];
    var parts = raw.split('/').filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    if (!parts.length || parts[0] === 'map') return { name: 'map' };
    if (parts[0] === 'topics') return { name: 'topics' };
    if (parts[0] === 'progress') return { name: 'progress' };
    if (parts[0] === 'bank') return { name: 'bank', bank: parts.slice(1) };
    if (parts[0] === 'topic' && parts[1] && topicMap.has(parts[1])) {
      var tab = ['knowledge', 'courses', 'choice', 'big', 'lab'].indexOf(parts[2]) >= 0 ? parts[2] : 'knowledge';
      var q = null;
      if (parts[3] && /^\d+$/.test(parts[3])) q = parseInt(parts[3], 10);
      return { name: 'topic', topicId: parts[1], tab: tab, qIndex: q };
    }
    return { name: 'notFound', path: raw };
  }

  function updateNav(route) {
    var active = route.name === 'topics' ? 'topics' : route.name === 'progress' ? 'progress' : route.name === 'bank' ? 'bank' : 'map';
    $$('[data-nav]').forEach(function (a) {
      var on = a.getAttribute('data-nav') === active;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function updateNavProgress() {
    var n = Object.keys(STORE.getState().learned).length;
    var total = topics.length;
    var pct = total ? Math.round(n / total * 100) : 0;
    var label = $('[data-nav-learned]');
    if (label) label.textContent = n + '/' + total;
    var wrap = $('[data-nav-progress]');
    if (wrap) {
      wrap.style.setProperty('--p', pct);
      wrap.setAttribute('aria-label', '学习进度：已学完 ' + n + ' / ' + total + ' 个考点');
      wrap.setAttribute('title', '已学完 ' + n + ' / ' + total + ' 个考点');
    }
  }

  function updateStorageWarning() {
    var el = doc.getElementById('storage-warning');
    if (!el) return;
    var info = STORE.info();
    var msg = '';
    var tone = 'warn';
    if (info.corrupted) {
      msg = '检测到本机存储中的学习记录格式异常，本次已从空白进度开始；进行新的标记前，旧数据不会被覆盖。';
      tone = 'error';
    } else if (info.recovered) {
      msg = '本机学习记录中有部分无法识别的条目，已自动忽略；有效记录仍然保留。';
    } else if (!info.available) {
      msg = '当前浏览器无法使用本地存储（可能是隐私模式或存储被禁用），本次标记仅在当前页面有效；建议及时导出备份。';
      tone = 'error';
    }
    if (!msg || ui.storageDismissed) {
      el.hidden = true;
      el.innerHTML = '';
      return;
    }
    el.hidden = false;
    el.className = 'storage-banner is-' + tone;
    el.setAttribute('role', tone === 'error' ? 'alert' : 'status');
    el.innerHTML = '<span class="storage-icon">' + icon('alert', 16) + '</span><span class="storage-msg">' + esc(msg) + '</span>' +
      '<button type="button" class="storage-close" data-action="dismiss-storage" aria-label="关闭提示">' + icon('x', 14) + '</button>';
  }

  function afterStateChange() {
    updateNavProgress();
    updateStorageWarning();
    syncMapFilterChips();
  }

  /* ------------------------------------------------------------------ *
   * 弹层：Toast / 对话框 / 图片预览
   * ------------------------------------------------------------------ */

  function showToast(text, tone) {
    var root = doc.getElementById('toast-root');
    if (!root) return;
    tone = tone || 'success';
    var iconName = tone === 'error' ? 'alert' : tone === 'info' ? 'info' : 'checkCircle';
    // 同一时刻只保留最新一条反馈，避免连续操作时旧提示（如“已掌握”）与新提示（如“还需巩固”）同时出现造成误读。
    root.innerHTML = '';
    var el = doc.createElement('div');
    el.className = 'toast toast-' + tone;
    el.setAttribute('role', tone === 'error' ? 'alert' : 'status');
    el.innerHTML = icon(iconName, 16) + '<span>' + esc(text) + '</span>';
    root.appendChild(el);
    window.setTimeout(function () {
      el.classList.add('is-leaving');
      window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 280);
    }, 3200);
  }

  function focusableIn(root) {
    return $$('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', root).filter(function (el) {
      return el.offsetParent !== null || el === doc.activeElement;
    });
  }

  function showDialog(opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      var root = doc.getElementById('modal-root');
      if (!root) { resolve(null); return; }
      var prevFocus = doc.activeElement;
      var buttons = opts.buttons && opts.buttons.length ? opts.buttons : [{ label: '关闭', value: 'cancel', kind: 'ghost' }];
      var overlay = doc.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.innerHTML = '<div class="modal ' + (opts.size === 'wide' ? 'modal-wide' : '') + '" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">' +
        '<div class="modal-head"><div class="modal-head-copy"><div class="eyebrow">' + esc(opts.eyebrow || 'GEWU') + '</div><h2 id="modal-title">' + esc(opts.title || '') + '</h2></div>' +
        '<button type="button" class="modal-close" data-modal-close aria-label="关闭对话框">' + icon('x', 18) + '</button></div>' +
        '<div class="modal-body">' + (opts.html || '') + '</div>' +
        '<div class="modal-actions">' + buttons.map(function (b) {
          var kind = b.kind === 'primary' ? 'btn-primary' : b.kind === 'danger' ? 'btn-danger' : 'btn-ghost';
          return '<button type="button" class="btn ' + kind + '" data-modal-value="' + esc(b.value) + '">' + esc(b.label) + '</button>';
        }).join('') + '</div></div>';

      function close(value) {
        doc.removeEventListener('keydown', onKey, true);
        overlay.remove();
        if (!doc.querySelector('.modal-overlay')) doc.body.classList.remove('no-scroll');
        if (prevFocus && typeof prevFocus.focus === 'function') {
          try { prevFocus.focus({ preventScroll: true }); } catch (e) {}
        }
        resolve(value);
      }

      function onKey(e) {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          close(opts.cancelValue || 'cancel');
        } else if (e.key === 'Tab') {
          var list = focusableIn(overlay);
          if (!list.length) { e.preventDefault(); return; }
          var first = list[0];
          var last = list[list.length - 1];
          if (e.shiftKey && (doc.activeElement === first || !overlay.contains(doc.activeElement))) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && (doc.activeElement === last || !overlay.contains(doc.activeElement))) { e.preventDefault(); first.focus(); }
        }
      }

      overlay.addEventListener('click', function (e) {
        var t = e.target;
        if (t === overlay) { close(opts.cancelValue || 'cancel'); return; }
        if (t.closest('[data-modal-close]')) { close(opts.cancelValue || 'cancel'); return; }
        var valueBtn = t.closest('[data-modal-value]');
        if (valueBtn) close(valueBtn.getAttribute('data-modal-value'));
      });

      root.appendChild(overlay);
      doc.body.classList.add('no-scroll');
      doc.addEventListener('keydown', onKey, true);
      window.requestAnimationFrame(function () {
        overlay.classList.add('is-open');
        var primary = overlay.querySelector('.modal-actions .btn-primary, .modal-actions .btn-danger') || overlay.querySelector('button');
        if (primary) primary.focus();
      });
    });
  }

  function openLightbox(img) {
    var lb = doc.getElementById('lightbox');
    if (!lb) return;
    ui.lightboxFocus = doc.activeElement;
    var src = img.getAttribute('src');
    var alt = img.getAttribute('alt') || '题目配图';
    var cap = '';
    var fig = img.closest('figure');
    if (fig) {
      var fc = fig.querySelector('figcaption');
      if (fc) cap = fc.textContent.trim();
    }
    if (!cap) cap = alt;
    var imgEl = lb.querySelector('.lightbox-img');
    imgEl.src = src || '';
    imgEl.alt = alt;
    var capEl = lb.querySelector('.lightbox-caption');
    capEl.textContent = cap;
    capEl.hidden = !cap;
    lb.hidden = false;
    window.requestAnimationFrame(function () { lb.classList.add('is-open'); });
    doc.body.classList.add('no-scroll');
    var closeBtn = lb.querySelector('.lightbox-close');
    if (closeBtn) { try { closeBtn.focus({ preventScroll: true }); } catch (e) {} }
  }

  function closeLightbox() {
    var lb = doc.getElementById('lightbox');
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    lb.classList.remove('is-open');
    if (!doc.querySelector('.modal-overlay')) doc.body.classList.remove('no-scroll');
    var target = ui.lightboxFocus;
    ui.lightboxFocus = null;
    if (target && typeof target.focus === 'function') {
      try { target.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  /* ------------------------------------------------------------------ *
   * 首页 / 思维导图
   * ------------------------------------------------------------------ */

  function filterMatches(t, filter, st) {
    if (filter === 'high') return !!(t.highFrequency && t.highFrequency.isHigh);
    if (filter === 'key') return !!t.isKey;
    if (filter === 'learned') return !!st.learned[t.id];
    if (filter === 'unlearned') return !st.learned[t.id];
    return true;
  }

  function mapFilterCount(filter) {
    var st = STORE.getState();
    if (filter === 'all') return topics.length;
    return topics.filter(function (t) { return filterMatches(t, filter, st); }).length;
  }

  function mapFilterChipsHtml() {
    return MAP_FILTERS.map(function (f) {
      var on = ui.mapFilter === f.key;
      return '<button type="button" class="filter-chip ' + (on ? 'is-active' : '') + '" data-map-filter="' + f.key + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        icon(f.icon, 14) + '<span>' + f.label + '</span><span class="chip-count" data-filter-count>' + mapFilterCount(f.key) + '</span></button>';
    }).join('');
  }

  function syncMapFilterChips() {
    var st = STORE.getState();
    $$('[data-map-filter]').forEach(function (btn) {
      var f = btn.getAttribute('data-map-filter');
      var on = f === ui.mapFilter;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      var c = btn.querySelector('[data-filter-count]');
      if (c) c.textContent = String(filterMatches && f ? (f === 'all' ? topics.length : topics.filter(function (t) { return filterMatches(t, f, st); }).length) : 0);
    });
  }

  function setMapFilter(filter) {
    if (!window.GEWU_MINDMAP || window.GEWU_MINDMAP.FILTERS.indexOf(filter) < 0) return;
    ui.mapFilter = filter;
    if (ui.mapController) ui.mapController.setFilter(filter);
    syncMapFilterChips();
  }

  function handleMapToggle(tid, btn) {
    if (btn) btn.setAttribute('data-mm-busy', '1');
    var res = STORE.toggleLearned(tid);
    var t = topicMap.get(tid);
    if (ui.mapController) ui.mapController.refresh();
    afterStateChange();
    if (res.ok && t) {
      showToast(res.learned ? '已标记“' + t.title + '”为已学完' : '已取消“' + t.title + '”的已学完标记', res.learned ? 'success' : 'info');
    }
  }

  function buildSourceBar() {
    var ss = D.meta.sourceStats;
    var total = ss.total || 1;
    var rows = D.sourceGroups.map(function (g) {
      var n = ss.byGroup && ss.byGroup[g.key] ? ss.byGroup[g.key].total : 0;
      return { key: g.key, label: g.shortLabel || g.label, n: n, pct: n / total * 100 };
    });
    return {
      bar: '<div class="source-bar" role="img" aria-label="题源结构：' + rows.map(function (r) { return r.label + ' ' + r.n + ' 道'; }).join('，') + '">' +
        rows.map(function (r) { return '<i class="src-seg src-' + r.key + '" style="width:' + r.pct.toFixed(2) + '%"></i>'; }).join('') + '</div>',
      legend: '<div class="source-legend">' + rows.map(function (r) {
        return '<span><i class="src-dot src-' + r.key + '"></i>' + esc(r.label) + ' <b>' + r.n + '</b></span>';
      }).join('') + '</div>'
    };
  }

  function mapViewHtml() {
    var st = STORE.getState();
    var g = computeGlobalStats();
    var learnedPct = topics.length ? Math.round(g.learned / topics.length * 100) : 0;
    var last = st.lastTopicId && topicMap.get(st.lastTopicId);
    var nextT = last || topics.filter(function (t) { return !st.learned[t.id]; })[0] || topics[0];
    var ctaLabel = last ? (st.learned[last.id] ? '继续复习' : '继续学习') : (g.learned > 0 ? '继续学习' : '开始学习');
    var note;
    if (g.learned === 0) note = '从第一个考点开始，先把运动学的主线串起来；每学完一个，就在导图上点亮它。';
    else if (g.learned >= topics.length) note = '三十个考点已全部标记学完。接下来，用“还需巩固”的大题做二轮复盘，把方法真正变成得分能力。';
    else note = '已学完 ' + g.learned + ' 个考点，还剩 ' + (topics.length - g.learned) + ' 个。继续把它们连成一张完整的图。';
    var src = buildSourceBar();
    var ss = D.meta.sourceStats;
    return '<div class="page home-page">' +
      '<section class="home-hero" aria-labelledby="hero-title">' +
        '<div class="hero-copy">' +
          '<div class="hero-kicker"><span class="kicker-line"></span><span>' + esc(D.meta.latin || 'GEWU') + ' · PHYSICS ATLAS</span><span class="kicker-dot"></span><span>人教版新课标</span></div>' +
          '<h1 class="hero-title" id="hero-title">把高中物理，<br><span class="hero-em">连成一张图。</span></h1>' +
          '<p class="hero-lead">' + esc(D.meta.description || '') + '</p>' +
          '<div class="hero-actions">' +
            '<a class="btn btn-primary btn-lg" href="#/topic/' + nextT.id + '">' + icon('play', 16) + '<span>' + ctaLabel + ' · ' + nextT.id + '</span>' + icon('arrowRight', 15) + '</a>' +
            '<a class="btn btn-ghost btn-lg" href="#/topics">' + icon('list', 16) + '<span>浏览考点清单</span></a>' +
          '</div>' +
          '<div class="hero-stats" aria-label="内容规模">' +
            '<div class="hero-stat"><b>' + COUNTS.topics + '</b><span>核心考点</span><small>六大模块 · 六册教材</small></div>' +
            '<div class="hero-stat"><b>' + COUNTS.questions + '</b><span>高考真题</span><small>' + COUNTS.choice + ' 选择 + ' + COUNTS.big + ' 综合大题</small></div>' +
            '<div class="hero-stat"><b>' + HIGH_TOPICS.length + '</b><span>高频考点</span><small>近六年湖北卷口径</small></div>' +
            '<div class="hero-stat"><b>' + KEY_TOPICS.length + '</b><span>重难点</span><small>逐考点给出定位理由</small></div>' +
          '</div>' +
        '</div>' +
        '<aside class="study-card" aria-label="我的学习台">' +
          '<div class="study-card-top"><div class="study-eyebrow"><span class="dot-live"></span>我的学习台</div><span class="study-badge">' + icon('checkCircle', 12) + ' 离线可用</span></div>' +
          '<div class="study-main">' +
            '<div class="study-ring-wrap">' + ringHtml(learnedPct) + '<div class="study-ring-center"><b>' + g.learned + '</b><span>/ ' + topics.length + '</span></div></div>' +
            '<div class="study-ring-copy"><div class="study-ring-label">已学完考点</div><div class="study-ring-note">' + (g.learned === topics.length ? '全部学完，进入复盘' : '还差 ' + (topics.length - g.learned) + ' 个，继续连图') + '</div><div class="study-ring-sub">标记自动保存在本机浏览器</div></div>' +
          '</div>' +
          '<a class="study-cta" href="#/topic/' + nextT.id + '"><span class="study-cta-icon">' + icon('play', 15) + '</span><span class="study-cta-text"><small>' + ctaLabel + ' · ' + nextT.id + '</small><b>' + esc(nextT.mapTitle || nextT.title) + '</b></span>' + icon('arrowRight', 16) + '</a>' +
          '<p class="study-note">' + esc(note) + '</p>' +
          '<div class="study-metrics">' +
            '<div><span>选择题已作答</span><b>' + g.choiceDone + '<small> / ' + COUNTS.choice + '</small></b></div>' +
            '<div><span>大题已掌握</span><b>' + g.bigMastered + '<small> / ' + COUNTS.big + '</small></b></div>' +
          '</div>' +
          '<div class="study-source"><div class="study-source-head"><span>题源结构</span><span>' + ss.hubeiRelated + ' 道湖北相关 · ' + ss.other + ' 道其他</span></div>' + src.bar + src.legend + '</div>' +
        '</aside>' +
      '</section>' +

      '<section class="map-section" aria-labelledby="map-title">' +
        '<div class="section-head">' +
          '<div class="section-head-copy"><div class="eyebrow">KNOWLEDGE MAP</div><h2 id="map-title">六大模块，三十个考点</h2><p class="section-lead">点击任意考点进入学习；圆点可标记“已学完”。导图支持拖拽、缩放与筛选，所有进度自动保存在本机。</p></div>' +
          '<div class="map-legend" aria-label="图例">' +
            '<span class="legend-item legend-hf">' + icon('flame', 13) + '高频考点</span>' +
            '<span class="legend-item legend-key">' + icon('target', 13) + '重难点</span>' +
            '<span class="legend-item"><span class="legend-check">' + icon('check', 10) + '</span>已学完</span>' +
            '<button type="button" class="text-btn" data-action="open-rules">' + icon('info', 14) + '标注口径与题源</button>' +
          '</div>' +
        '</div>' +
        '<div class="map-filterbar">' +
          '<div class="filter-chips" role="group" aria-label="筛选导图考点">' + mapFilterChipsHtml() + '</div>' +
          '<span class="map-filter-note">' + icon('filter', 13) + '筛选后自动重排，只保留符合条件的考点</span>' +
        '</div>' +
        '<div id="map-root" class="map-stage"></div>' +
      '</section>' +
    '</div>';
  }

  function mountMap() {
    var root = doc.getElementById('map-root');
    if (!root || !window.GEWU_MINDMAP) return;
    ui.mapController = window.GEWU_MINDMAP.create(root, {
      data: D,
      getState: function () { return STORE.getState(); },
      onToggleLearned: handleMapToggle,
      initialFilter: ui.mapFilter
    });
  }

  /* ------------------------------------------------------------------ *
   * 考点清单
   * ------------------------------------------------------------------ */

  function hasTopicsFilter() {
    var f = ui.topicsFilter;
    return !!String(f.query || '').trim() || f.module !== 'all' || f.status !== 'all' || f.tag !== 'all';
  }

  function topicsFilterSummary() {
    if (!hasTopicsFilter()) return '按教材顺序排列';
    var f = ui.topicsFilter;
    var parts = [];
    var q = String(f.query || '').trim();
    if (q) parts.push('关键词“' + q + '”');
    if (f.module !== 'all') {
      var m = moduleMap.get(f.module);
      parts.push(m ? m.shortTitle : f.module);
    }
    if (f.status !== 'all') parts.push(f.status === 'learned' ? '已学完' : '未学完');
    if (f.tag !== 'all') parts.push(f.tag === 'high' ? '高频考点' : '重难点');
    return parts.join(' · ');
  }

  function filteredTopics() {
    var st = STORE.getState();
    var f = ui.topicsFilter;
    var tokens = String(f.query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    return topics.filter(function (t) {
      if (f.module !== 'all' && t.moduleId !== f.module) return false;
      var learned = !!st.learned[t.id];
      if (f.status === 'learned' && !learned) return false;
      if (f.status === 'unlearned' && learned) return false;
      if (f.tag === 'high' && !(t.highFrequency && t.highFrequency.isHigh)) return false;
      if (f.tag === 'key' && !t.isKey) return false;
      if (tokens.length) {
        var mod = moduleMap.get(t.moduleId) || {};
        var k = t.knowledge || {};
        var hay = [t.id, t.title, t.mapTitle, t.book, t.moduleTitle, mod.shortTitle, k.overview, k.keyReason, t.searchKeyword]
          .concat(k.keyPoints || [], k.methods || [], k.pitfalls || [])
          .concat(t.isKey ? ['重难点'] : [], (t.highFrequency && t.highFrequency.isHigh) ? ['高频', '高频考点'] : [])
          .join(' ').toLowerCase();
        if (!tokens.every(function (tok) { return hay.indexOf(tok) >= 0; })) return false;
      }
      return true;
    });
  }

  function topicCardHtml(t) {
    var ps = computeTopicStats(t.id);
    var mod = moduleMap.get(t.moduleId) || {};
    return '<article class="topic-card card" style="--mc:' + t.moduleColor + ';--mt:' + t.moduleTint + '">' +
      '<div class="tc-top"><span class="tc-module">' + icon(mod.icon || 'layers', 13) + '<span>' + esc(mod.shortTitle || t.moduleTitle || '') + '</span></span><span class="tc-code">' + t.id + '</span></div>' +
      '<h3 class="tc-title"><a href="#/topic/' + t.id + '">' + esc(t.title) + '</a></h3>' +
      '<p class="tc-overview">' + esc((t.knowledge && t.knowledge.overview) || '') + '</p>' +
      '<div class="tc-tags">' + tagsHtml(t, false) + '<span class="tc-diff">' + starsHtml(t.difficulty, 11) + '<span>' + esc(diffLabel(t.difficulty)) + '</span></span></div>' +
      '<div class="tc-progress"><div class="tc-bar"><i style="width:' + ps.pct + '%"></i></div><span>选择 ' + ps.choiceDone + '/10 · 大题掌握 ' + ps.bigMastered + '/2</span></div>' +
      '<div class="tc-foot">' +
        '<button type="button" id="learn-topic-' + t.id + '" class="learn-btn learn-btn-sm ' + (ps.learned ? 'is-learned' : '') + '" data-action="toggle-learned-topic" data-topic-id="' + t.id + '" aria-pressed="' + (ps.learned ? 'true' : 'false') + '">' + icon(ps.learned ? 'checkCircle' : 'circle', 15) + '<span>' + (ps.learned ? '已学完' : '标记已学完') + '</span></button>' +
        '<a class="tc-enter" href="#/topic/' + t.id + '">进入考点 ' + icon('arrowRight', 14) + '</a>' +
      '</div>' +
    '</article>';
  }

  function topicsResultsInnerHtml(list) {
    if (!list.length) {
      return '<div class="empty-state card"><div class="empty-art">' + icon('search', 30) + '</div><h3>没有找到匹配的考点</h3><p>试试更短的关键词，或清除部分筛选条件。</p><button type="button" class="btn btn-primary" data-action="clear-topic-filters">' + icon('rotate', 15) + '清除全部筛选</button></div>';
    }
    return list.map(topicCardHtml).join('');
  }

  function updateTopicsResults() {
    var list = filteredTopics();
    var wrap = doc.getElementById('topics-results');
    if (!wrap) return;
    wrap.innerHTML = topicsResultsInnerHtml(list);
    var cnt = doc.getElementById('topics-count');
    if (cnt) cnt.textContent = String(list.length);
    var desc = doc.getElementById('topics-filter-desc');
    if (desc) desc.textContent = topicsFilterSummary();
    var clr = doc.querySelector('[data-action="clear-topic-filters"]');
    if (clr) clr.hidden = !hasTopicsFilter();
    var sc = doc.querySelector('[data-action="clear-topic-search"]');
    if (sc) sc.hidden = !String(ui.topicsFilter.query || '').trim();
  }

  function filterButtonsHtml(group, options, current) {
    return options.map(function (o) {
      var on = o.value === current;
      return '<button type="button" id="filter-' + group + '-' + o.value + '" class="filter-pill ' + (on ? 'is-active' : '') + '" data-topics-filter="' + group + '" data-value="' + esc(o.value) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(o.label) + '</button>';
    }).join('');
  }

  function topicsViewHtml() {
    var f = ui.topicsFilter;
    var list = filteredTopics();
    var count = list.length;
    var moduleOpts = [{ value: 'all', label: '全部模块' }].concat(modules.map(function (m) { return { value: m.id, label: m.shortTitle }; }));
    var statusOpts = [{ value: 'all', label: '全部状态' }, { value: 'learned', label: '已学完' }, { value: 'unlearned', label: '未学完' }];
    var tagOpts = [{ value: 'all', label: '全部标签' }, { value: 'high', label: '高频考点' }, { value: 'key', label: '重难点' }];
    return '<div class="page topics-page">' +
      '<header class="page-head">' +
        '<div class="page-head-copy"><div class="eyebrow">TOPIC LIBRARY</div><h1>考点清单</h1><p>三十个核心考点，按人教版新课标六册梳理。搜索关键词，或按模块、学习状态与标签筛选，找到此刻最该学的那一个。</p></div>' +
        '<div class="page-head-note"><span class="head-note-num">' + COUNTS.topics + '</span><span>个核心考点<br>每个 10 选择 + 2 综合大题</span></div>' +
      '</header>' +
      '<div class="filters-panel card">' +
        '<div class="search-box"><span class="search-ico">' + icon('search', 18) + '</span>' +
          '<input id="topic-search" type="search" placeholder="搜索考点，如：平抛、洛伦兹力、变压器、实验…" value="' + esc(f.query) + '" autocomplete="off" aria-label="搜索考点" spellcheck="false">' +
          '<button type="button" class="search-clear" data-action="clear-topic-search" aria-label="清空搜索"' + (String(f.query || '').trim() ? '' : ' hidden') + '>' + icon('x', 14) + '</button>' +
        '</div>' +
        '<div class="filter-row"><span class="filter-key">模块</span><div class="filter-options" role="group" aria-label="按模块筛选">' + filterButtonsHtml('module', moduleOpts, f.module) + '</div></div>' +
        '<div class="filter-row"><span class="filter-key">状态</span><div class="filter-options" role="group" aria-label="按学习状态筛选">' + filterButtonsHtml('status', statusOpts, f.status) + '</div></div>' +
        '<div class="filter-row"><span class="filter-key">标签</span><div class="filter-options" role="group" aria-label="按标签筛选">' + filterButtonsHtml('tag', tagOpts, f.tag) + '</div></div>' +
      '</div>' +
      '<div class="results-bar">' +
        '<div class="results-count"><b id="topics-count">' + count + '</b><span> 个考点</span><span class="results-sep">/</span><span class="results-total">共 ' + topics.length + ' 个</span></div>' +
        '<span class="results-hint" id="topics-filter-desc">' + esc(topicsFilterSummary()) + '</span>' +
        '<button type="button" class="text-btn" data-action="clear-topic-filters"' + (hasTopicsFilter() ? '' : ' hidden') + '>' + icon('rotate', 13) + '清除筛选</button>' +
      '</div>' +
      '<div class="topics-grid" id="topics-results">' + topicsResultsInnerHtml(list) + '</div>' +
    '</div>';
  }

  /* ------------------------------------------------------------------ *
   * 考点详情：知识梳理 / 网课推荐
   * ------------------------------------------------------------------ */

  function topicHeroHtml(t, ps) {
    var mod = moduleMap.get(t.moduleId) || {};
    var learned = ps.learned;
    return '<section class="topic-hero' + (learned ? ' is-learned' : '') + '" style="--mc:' + t.moduleColor + ';--mt:' + t.moduleTint + '">' +
      '<div class="hero-watermark" aria-hidden="true">' + t.id + '</div>' +
      '<div class="topic-hero-main">' +
        '<nav class="breadcrumb" aria-label="面包屑"><a href="#/map">' + icon('map', 13) + '<span>思维导图</span></a>' + icon('chevronRight', 12) + '<a href="#/topics">考点清单</a>' + icon('chevronRight', 12) + '<span class="crumb-current" aria-current="page">' + t.id + '</span></nav>' +
        '<div class="topic-badges">' +
          '<span class="badge badge-module">' + icon(mod.icon || 'layers', 13) + '<span>' + esc(mod.shortTitle || t.moduleTitle || '') + '</span></span>' +
          tagsHtml(t, true) +
          '<span class="badge badge-diff" title="难度星级：' + esc(diffLabel(t.difficulty)) + '">' + starsHtml(t.difficulty, 12) + '<span>难度 ' + t.difficulty + ' 星 · ' + esc(diffLabel(t.difficulty)) + '</span></span>' +
        '</div>' +
        '<h1 class="topic-title">' + esc(t.title) + '</h1>' +
        '<p class="topic-meta">' + icon('book', 14) + '<span>' + esc(t.book) + '</span><span class="meta-dot">·</span>' + icon('layers', 14) + '<span>' + esc(t.moduleTitle || mod.title || '') + '</span></p>' +
      '</div>' +
      '<div class="topic-hero-side">' +
        '<div class="topic-ring-wrap">' +
          '<div class="topic-ring">' + ringHtml(ps.pct) + '<div class="topic-ring-center"><b>' + ps.practiceDone + '</b><span>/' + ps.practiceTotal + '</span></div></div>' +
          '<div class="topic-ring-copy"><span class="topic-ring-label">本考点练习</span><b>' + ps.practiceDone + ' / ' + ps.practiceTotal + '</b><small>选择 ' + ps.choiceDone + '/10 · 大题掌握 ' + ps.bigMastered + '/2</small></div>' +
        '</div>' +
        '<div class="topic-actions"><span data-learned-control>' + learnedControlHtml(t, learned) + '</span><button type="button" class="btn btn-on-color" data-action="print">' + icon('printer', 15) + '<span>打印本页</span></button></div>' +
      '</div>' +
    '</section>';
  }

  function topicTabsHtml(t, tab, ps) {
    var tabs = [
      { key: 'knowledge', label: '知识梳理', icon: 'book' },
      { key: 'courses', label: '网课推荐', icon: 'play', count: t.links.length + ' 节' },
      { key: 'choice', label: '选择题', icon: 'list', count: ps.choiceDone + '/' + t.questionIds.choice.length },
      { key: 'big', label: '综合大题', icon: 'compass', count: ps.bigMastered + '/' + t.questionIds.big.length },
      { key: 'lab', label: '专属实验', icon: 'flask' }
    ];
    return '<nav class="topic-tabs" id="topic-tabs" aria-label="考点内容导航"><div class="topic-tabs-inner">' +
      tabs.map(function (x) {
        var on = tab === x.key;
        return '<a class="topic-tab ' + (on ? 'is-active' : '') + '" href="#/topic/' + t.id + '/' + x.key + '"' + (on ? ' aria-current="page"' : '') + '>' + icon(x.icon, 15) + '<span>' + x.label + '</span>' + (x.count ? '<span class="tab-count">' + x.count + '</span>' : '') + '</a>';
      }).join('') +
      '<span class="tabs-note">' + icon('checkCircle', 13) + '进度自动保存</span>' +
    '</div></nav>';
  }

  function topicPagerHtml(t) {
    var i = topics.findIndex(function (x) { return x.id === t.id; });
    var prev = topics[i - 1];
    var next = topics[i + 1];
    var prevHtml = prev ? '<a class="pager-card pager-card-prev" href="#/topic/' + prev.id + '"><span class="pager-dir">' + icon('arrowLeft', 14) + '上一考点</span><b>' + esc(prev.title) + '</b><small>' + prev.id + ' · ' + esc(prev.moduleTitle || '') + '</small></a>' : '<span class="pager-card pager-card-empty"></span>';
    var nextHtml = next ? '<a class="pager-card pager-card-next" href="#/topic/' + next.id + '"><span class="pager-dir">下一考点' + icon('arrowRight', 14) + '</span><b>' + esc(next.title) + '</b><small>' + next.id + ' · ' + esc(next.moduleTitle || '') + '</small></a>' : '<span class="pager-card pager-card-empty"></span>';
    return '<nav class="topic-pager" aria-label="考点导航">' + prevHtml +
      '<a class="pager-card pager-home" href="#/map">' + icon('map', 18) + '<span>回到思维导图</span></a>' +
      nextHtml + '</nav>';
  }

  function methodCardsHtml(methods) {
    return (methods || []).map(function (m, i) {
      var text = String(m || '');
      var title = '方法 ' + pad2(i + 1);
      var body = text;
      var sep = text.search(/[：:]/);
      if (sep > 0 && sep <= 18) {
        title = text.slice(0, sep);
        body = text.slice(sep + 1).trim();
      }
      return '<div class="method-item"><div class="method-head"><span class="method-index">' + pad2(i + 1) + '</span><b>' + esc(title) + '</b></div><p>' + esc(body) + '</p></div>';
    }).join('');
  }

  function examCardHtml(t) {
    var hf = t.highFrequency || {};
    var rule = D.meta.highFrequencyRule || {};
    var years = (rule.recentYears || []).slice();
    if (!years.length) years = [2021, 2022, 2023, 2024, 2025, 2026];
    var byYear = {};
    years.forEach(function (y) { byYear[y] = 0; });
    (t.examLog || []).forEach(function (e) { if (byYear[e.year] != null) byYear[e.year] += e.score || 0; });
    var values = years.map(function (y) { return byYear[y] || 0; });
    var maxScore = Math.max.apply(null, values.concat([1]));
    var bars = years.map(function (y, i) {
      var v = values[i];
      var pct = Math.round(v / maxScore * 100);
      return '<div class="exam-col" title="' + y + ' 年：' + v + ' 分"><span class="exam-val' + (v ? '' : ' is-zero') + '">' + v + '</span><div class="exam-bar-track"><i class="exam-bar-fill" style="height:' + pct + '%"></i></div><span class="exam-year">' + String(y).slice(2) + '</span></div>';
    }).join('');
    var chartLabel = '近六年湖北卷本考点分值：' + years.map(function (y, i) { return y + ' 年 ' + values[i] + ' 分'; }).join('，');
    var log = (t.examLog || []).map(function (e) {
      var m = moduleMap.get(t.moduleId) || {};
      return '<li class="exam-log-item"><span class="exam-log-year">' + e.year + '</span><div class="exam-log-copy"><b>' + esc(e.point || e.type || '') + '</b><small>' + esc(e.type || '') + ' · ' + e.score + ' 分' + (e.included ? ' · 已入选题库' : ' · 未入选题库，计入考情') + '</small></div></li>';
    }).join('');
    var meter;
    if (hf.isHigh) {
      meter = '<div class="hf-meter is-high">' + icon('flame', 14) + '<div><b>高频考点</b><p>' + esc(hf.basis || ('近六年被考查 ' + hf.years + ' 年、累计 ' + hf.score + ' 分，达到高频口径。')) + '</p><small>口径：被考查年份 ≥ ' + rule.minYears + ' 年，或累计分值 ≥ ' + rule.minScore + ' 分。</small></div></div>';
    } else {
      meter = '<div class="hf-meter">' + icon('info', 14) + '<div><b>非高频考点</b><p>近六年被考查 ' + (hf.years || 0) + ' 年、累计 ' + (hf.score || 0) + ' 分，未达到高频口径。</p><small>口径：被考查年份 ≥ ' + rule.minYears + ' 年，或累计分值 ≥ ' + rule.minScore + ' 分。</small></div></div>';
    }
    return '<section class="side-card exam-card card" aria-labelledby="exam-title-' + t.id + '">' +
      '<div class="side-card-head"><div><div class="eyebrow">EXAM TREND</div><h3 id="exam-title-' + t.id + '">近六年湖北卷考情</h3></div><span class="exam-badge">' + icon('chart', 14) + '2021—2026</span></div>' +
      '<div class="exam-summary"><div><b>' + (hf.years || 0) + '</b><span>年考查</span></div><div><b>' + (hf.score || 0) + '</b><span>累计分值</span></div><div><b>' + (hf.questionCount || (t.examLog || []).length) + '</b><span>道题</span></div></div>' +
      '<div class="exam-chart" role="img" aria-label="' + esc(chartLabel) + '">' + bars + '</div>' +
      '<div class="exam-chart-note">单位：分 · 统计范围：2021—2026 年湖北卷全部 ' + ((D.exam && D.exam.totalQuestions) || 92) + ' 题 / ' + ((D.exam && D.exam.totalScore) || 600) + ' 分</div>' +
      '<div class="exam-points"><div class="side-subhead">考查记录</div><ul class="exam-log">' + (log || '<li class="exam-log-empty">近六年湖北卷未单独考查本考点。</li>') + '</ul></div>' + meter +
    '</section>';
  }

  function knowledgeTabHtml(t) {
    var k = t.knowledge || {};
    var ps = computeTopicStats(t.id);
    var keyCard = t.isKey
      ? '<section class="side-card key-card card is-key"><div class="eyebrow">KEY DIFFICULTY</div><div class="key-title-row">' + icon('target', 20) + '<h3>重难点定位</h3></div><p>' + esc(t.keyReason || '') + '</p><div class="key-hint">' + icon('lightbulb', 13) + '建议先看懂方法模型，再用选择题检验，最后攻克综合大题。</div></section>'
      : '<section class="side-card key-card card"><div class="eyebrow">POSITIONING</div><div class="key-title-row">' + icon('info', 20) + '<h3>考点定位</h3></div><p>' + esc(t.keyReason || '') + '</p></section>';
    var formulas = (k.formulas || []).map(function (f, i) {
      return '<div class="formula-item"><div class="formula-index">FORMULA ' + pad2(i + 1) + '</div><div class="formula-math">' + f.html + '</div><p class="formula-caption">' + esc(f.caption || '') + '</p></div>';
    }).join('');
    var keyPoints = (k.keyPoints || []).map(function (p, i) {
      return '<li><span class="kp-num">' + pad2(i + 1) + '</span><p>' + esc(p) + '</p></li>';
    }).join('');
    var methods = methodCardsHtml(k.methods);
    var pitfalls = (k.pitfalls || []).map(function (p) {
      return '<li>' + icon('alert', 15) + '<span>' + esc(p) + '</span></li>';
    }).join('');
    return '<div class="knowledge-layout">' +
      '<div class="knowledge-main">' +
        '<section class="overview-card card"><div class="overview-mark">' + icon('lightbulb', 28) + '</div><div class="overview-copy"><div class="eyebrow">OVERVIEW</div><h2>先看懂这一考点</h2><p class="overview-text">' + esc(k.overview || '') + '</p></div></section>' +
        '<section class="knowledge-card card"><div class="card-head"><div class="card-title"><span class="section-icon">' + icon('list', 18) + '</span><h2>核心知识</h2></div><span class="card-hint">' + (k.keyPoints || []).length + ' 条要点</span></div><ol class="keypoints">' + keyPoints + '</ol></section>' +
        '<section class="formula-card card"><div class="card-head"><div class="card-title"><span class="section-icon">' + icon('sparkle', 18) + '</span><h2>核心公式</h2></div><span class="card-hint">' + (k.formulas || []).length + ' 个公式 · 注明适用条件</span></div><div class="formula-grid">' + formulas + '</div></section>' +
        '<section class="method-card card"><div class="card-head"><div class="card-title"><span class="section-icon">' + icon('compass', 18) + '</span><h2>方法模型</h2></div><span class="card-hint">把思路变成步骤</span></div><div class="method-grid">' + methods + '</div></section>' +
        '<section class="pitfall-card card"><div class="card-head"><div class="card-title"><span class="section-icon is-warn">' + icon('alert', 18) + '</span><h2>易错提醒</h2></div><span class="card-hint">考前再看一眼</span></div><ul class="pitfall-list">' + pitfalls + '</ul></section>' +
      '</div>' +
      '<aside class="knowledge-side" aria-label="考点定位与考情">' + keyCard + examCardHtml(t) +
        '<section class="side-card next-card card"><div class="eyebrow">NEXT STEP</div><h3>从理解到得分</h3><p>先用 2 节精选网课补齐方法，再用 10 道选择题 + 2 道综合大题检验掌握程度。</p><a class="btn btn-primary btn-block" href="#/topic/' + t.id + '/choice">' + icon('list', 15) + '开始选择题练习' + icon('arrowRight', 14) + '</a><a class="btn btn-ghost btn-block" href="#/topic/' + t.id + '/courses">' + icon('play', 14) + '先看网课推荐</a></section>' +
      '</aside>' +
    '</div>';
  }

  function courseCardHtml(l, index, t) {
    var mod = moduleMap.get(t.moduleId) || {};
    var platform = l.platform === 'bilibili' ? 'Bilibili 公开课' : String(l.platform || '公开课');
    return '<article class="course-card card">' +
      '<a class="course-thumb" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer" aria-label="在 B 站打开课程：' + esc(l.title) + '" style="--mc:' + t.moduleColor + ';--mt:' + t.moduleTint + '">' +
        '<span class="course-thumb-grid" aria-hidden="true"></span><span class="course-thumb-icon" aria-hidden="true">' + icon(mod.icon || 'play', 86) + '</span>' +
        '<span class="course-rec">' + icon('play', 11) + '推荐课程 ' + pad2(index + 1) + '</span>' +
        '<span class="course-play" aria-hidden="true">' + icon('play', 24) + '</span>' +
        '<span class="course-duration">' + icon('clock', 12) + fmtDuration(l.duration) + '</span>' +
      '</a>' +
      '<div class="course-body">' +
        '<div class="course-meta-top"><span class="course-platform">' + icon('play', 11) + esc(platform) + '</span><span class="verified">' + icon('checkCircle', 12) + '已核验</span></div>' +
        '<h3 class="course-title">' + esc(l.title) + '</h3>' +
        '<div class="course-author"><span class="ca-item">' + icon('user', 13) + esc(l.author || '') + '</span><span class="ca-item">' + icon('eye', 13) + fmtPlay(l.play) + ' 播放</span><span class="ca-item">' + icon('clock', 13) + esc(dateOnly(l.published)) + ' 发布</span></div>' +
        '<p class="course-reason">' + esc(l.reason || '') + '</p>' +
        '<a class="btn btn-primary course-go" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + icon('external', 15) + '<span>在 B 站观看</span>' + icon('arrowUpRight', 13) + '</a>' +
      '</div>' +
    '</article>';
  }

  function coursesTabHtml(t) {
    var links = (t.links || []).slice(0, 2);
    var lv = D.sources.linkVerification || {};
    return '<div class="courses-wrap">' +
      '<div class="courses-intro"><div><div class="eyebrow">VIDEO COURSES</div><h2>先听懂，再练透</h2><p>每个考点配 2 节 B 站公开课，优先选择与考点高度相关、讲解系统的免费课程；点击封面或按钮即可直达。</p></div><span class="verify-pill">' + icon('checkCircle', 14) + '<span>' + links.length + ' 条直达 · 已逐条核验</span></span></div>' +
      '<div class="course-grid">' + links.map(function (l, i) { return courseCardHtml(l, i, t); }).join('') + '</div>' +
      '<div class="search-fallback card"><div class="search-fallback-icon">' + icon('search', 22) + '</div><div class="search-fallback-copy"><div class="eyebrow">SEARCH FALLBACK</div><h3>没找到合适的？用关键词再搜一搜</h3><p>备用搜索词：<span class="search-keyword">' + esc(t.searchKeyword || '') + '</span></p></div><a class="btn btn-ghost" href="' + esc(t.searchFallback || '#') + '" target="_blank" rel="noopener noreferrer">' + icon('external', 15) + '<span>在 B 站搜索更多课程</span></a></div>' +
      '<div class="course-note">' + icon('info', 15) + '<p>课程链接于 <b>' + esc(verifiedOn()) + '</b> 逐条核验（共 ' + (lv.directLinks || 60) + ' 条直达、' + (lv.searchFallbacks || 30) + ' 个搜索备用）。视频内容来自 B 站公开资源，版权归原作者所有；若链接失效，请使用上方搜索备用。核验只代表链接与课程信息在核验时有效，不代表对课程内容的商业推荐。</p></div>' +
    '</div>';
  }

  /* ------------------------------------------------------------------ *
   * 考点详情：选择题 / 综合大题
   * ------------------------------------------------------------------ */

  function sourceRowHtml(q) {
    return '<div class="q-source-row"><span class="source-chip source-' + q.source.categoryKey + '">' + icon('book', 12) + '<span>' + esc(q.source.label) + '</span></span>' +
      (q.source.archiveUrl ? '<a class="archive-link" href="' + esc(q.source.archiveUrl) + '" target="_blank" rel="noopener noreferrer">' + icon('external', 12) + '<span>查看原卷档案</span></a>' : '') +
      '</div>';
  }

  function qHeadHtml(q, kindLabel, idx) {
    return '<div class="q-head"><div class="q-head-tags"><span class="q-index">' + kindLabel + ' ' + pad2(idx + 1) + '</span><span class="q-type">' + esc(q.type) + '</span><span class="q-score">' + q.score + ' 分</span><span class="q-diff">' + starsHtml(q.difficulty.stars, 11) + '<span>' + esc(q.difficulty.label) + '</span></span></div><span class="q-id" title="题目编号">' + esc(q.id) + '</span></div>';
  }

  function analysisCardHtml(q) {
    return '<div class="analysis-card"><div class="analysis-head"><span class="section-label">' + icon('lightbulb', 15) + '<span>详细解析</span></span><span class="analysis-meta">' + esc(q.source.label) + '</span></div><div class="rich-content analysis-body">' + (q.analysisHtml || '<p>暂无解析。</p>') + '</div></div>';
  }

  function questionCardHtml(q, idx, total, t, optionHtmlOverride) {
    var rec = STORE.getState().choice[q.id];
    var submitted = !!rec;
    var selected = rec ? (rec.selected || []).slice() : (ui.selection.qid === q.id ? ui.selection.labels.slice() : []);
    var status = choiceStatus(q, rec);
    var multi = isMultiChoice(q);
    var opts = q.options.map(function (opt) {
      var label = opt.label;
      var isSel = selected.indexOf(label) >= 0;
      var ans = correctLetters(q);
      var isAns = ans.indexOf(label) >= 0;
      var cls = 'option-item';
      if (submitted) {
        if (isAns) cls += ' is-correct';
        else if (isSel) cls += ' is-wrong';
        if (isSel) cls += ' is-selected';
        if (!isAns && !isSel) cls += ' is-dim';
      } else if (isSel) {
        cls += ' is-selected';
      }
      return '<button type="button" class="' + cls + '" data-action="select-option" data-qid="' + esc(q.id) + '" data-label="' + esc(label) + '" aria-pressed="' + (isSel ? 'true' : 'false') + '"' + (submitted ? ' disabled' : '') + '><span class="option-letter">' + esc(label) + '</span><span class="option-content rich-content">' + opt.html + '</span></button>';
    }).join('');
    var selectionState = submitted ? '作答已保存' : (selected.length ? '已选 ' + selected.slice().sort().join('') : '尚未选择');
    var actions = '<div class="q-actions"><span class="selection-state" data-selection-state aria-live="polite">' + selectionState + '</span><div class="q-action-buttons">' +
      '<button type="button" class="btn btn-primary" data-action="submit-choice" data-qid="' + esc(q.id) + '"' + ((!submitted && selected.length) ? '' : ' disabled') + '>' + icon('check', 16) + '<span>' + (submitted ? '已提交' : '提交答案') + '</span></button>' +
      (submitted ? '<button type="button" class="btn btn-ghost" data-action="redo-choice" data-qid="' + esc(q.id) + '">' + icon('rotate', 15) + '<span>重做本题</span></button>' : '') +
      '</div><span class="q-progress">第 ' + (idx + 1) + ' / ' + total + ' 题</span></div>';
    var result = '';
    if (submitted) {
      var tone = status === 'correct' ? 'is-correct' : status === 'partial' ? 'is-partial' : 'is-wrong';
      var resultTitle = status === 'correct' ? '回答正确' : status === 'partial' ? '部分正确 · 多选漏选' : '回答有误';
      var resultIcon = status === 'correct' ? 'checkCircle' : status === 'partial' ? 'alert' : 'x';
      var detail = status === 'correct' ? '所选答案与标准答案完全一致。' : status === 'partial' ? '所选选项均正确，但还有正确选项没有选出；按选择题评分规则，本题计为错误。' : '所选答案与标准答案不一致，请对照解析订正。';
      result = '<div class="result-panel ' + tone + '" id="result-panel" tabindex="-1" role="status"><div class="result-main"><span class="result-icon">' + icon(resultIcon, 22) + '</span><div><div class="result-title">' + resultTitle + '</div><div class="result-desc">' + detail + '</div></div></div><div class="result-answers"><div class="result-answer"><span>你的答案</span><b class="ans-chip">' + esc(selected.slice().sort().join('') || '—') + '</b></div><div class="result-answer"><span>标准答案</span><b class="ans-chip is-correct">' + esc(q.correctAnswer) + '</b></div><span class="result-type">' + esc(q.type) + '</span></div></div>';
    }
    return '<article class="q-card card" id="question-card" tabindex="-1" style="--mc:' + t.moduleColor + ';--mt:' + t.moduleTint + '">' +
      qHeadHtml(q, '选择题', idx) + sourceRowHtml(q) +
      '<div class="q-stem rich-content">' + q.stemHtml + '</div>' +
      (optionHtmlOverride || ('<div class="q-options' + (q.optionImages ? ' is-image-options' : '') + '" role="group" aria-label="选项">' + opts + '</div><div class="q-hint">' + icon('info', 13) + '<span>' + (multi ? '多选题：选出所有正确选项后提交；漏选按错误计。' : '单选题：选出唯一正确选项后提交。') + '</span></div>')) +
      actions + result +
      (submitted ? analysisCardHtml(q) : '<div class="analysis-locked">' + icon('eye', 15) + '<span>提交答案后，将显示正确答案与详细解析。</span></div>') +
      paginationHtml(t.id, 'choice', idx, total) +
    '</article>';
  }

  function paginationHtml(tid, tab, idx, total) {
    var prev = idx > 0 ? '<a class="q-pager q-pager-prev" href="#/topic/' + tid + '/' + tab + '/' + idx + '">' + icon('arrowLeft', 15) + '<span><small>上一题</small>' + pad2(idx) + '</span></a>' : '<span class="q-pager-placeholder"></span>';
    var next = idx < total - 1 ? '<a class="q-pager q-pager-next" href="#/topic/' + tid + '/' + tab + '/' + (idx + 2) + '"><span><small>下一题</small>' + pad2(idx + 2) + '</span>' + icon('arrowRight', 15) + '</a>' : '<span class="q-pager-placeholder"></span>';
    return '<div class="q-pagination">' + prev + next + '</div>';
  }

  function choiceSidebarHtml(t, qs, activeIndex) {
    var st = STORE.getState();
    var counts = { todo: 0, correct: 0, partial: 0, wrong: 0 };
    var cells = qs.map(function (q, i) {
      var rec = st.choice[q.id];
      var status = choiceStatus(q, rec);
      counts[status]++;
      var current = i === activeIndex;
      var label = '第 ' + (i + 1) + ' 题，' + choiceStatusText(status) + (current ? '，当前题' : '');
      return '<a class="sheet-cell is-' + status + (current ? ' is-current' : '') + '" href="#/topic/' + t.id + '/choice/' + (i + 1) + '" aria-label="' + esc(label) + '"' + (current ? ' aria-current="true"' : '') + '>' + pad2(i + 1) + '<span class="cell-dot" aria-hidden="true"></span></a>';
    }).join('');
    var done = counts.correct + counts.partial + counts.wrong;
    return '<aside class="answer-sheet card" aria-label="选择题答题卡">' +
      '<div class="sheet-head"><div><div class="eyebrow">ANSWER SHEET</div><h3>选择题 · 答题卡</h3></div><span class="sheet-count">' + done + ' / ' + qs.length + '</span></div>' +
      '<div class="sheet-bar"><i style="width:' + (qs.length ? Math.round(done / qs.length * 100) : 0) + '%"></i></div>' +
      '<div class="sheet-grid">' + cells + '</div>' +
      '<div class="sheet-legend"><span><i class="sheet-dot is-correct"></i>答对 ' + counts.correct + '</span><span><i class="sheet-dot is-wrong"></i>答错 ' + counts.wrong + '</span><span><i class="sheet-dot is-partial"></i>漏选 ' + counts.partial + '</span><span><i class="sheet-dot is-todo"></i>未答 ' + counts.todo + '</span></div>' +
      '<div class="sheet-note">' + icon('info', 13) + '<span>点击题号切换题目。提交后立即判分并展开解析，作答记录自动保存，可随时重做。</span></div>' +
    '</aside>';
  }

  function choiceTabHtml(t, route, ps) {
    var qs = t.questionIds.choice.map(function (id) { return questionMap.get(id); }).filter(Boolean);
    if (!qs.length) return '<div class="empty-state card"><h3>本考点暂无选择题</h3></div>';
    var activeIndex = (route.qIndex && route.qIndex >= 1 && route.qIndex <= qs.length) ? route.qIndex - 1 : 0;
    return '<div class="practice-layout" id="practice-top" tabindex="-1">' +
      choiceSidebarHtml(t, qs, activeIndex) +
      '<div class="practice-main">' + questionCardHtml(qs[activeIndex], activeIndex, qs.length, t) + '</div>' +
    '</div>';
  }

  function bigSidebarHtml(t, qs, activeIndex) {
    var st = STORE.getState();
    var mastered = 0;
    var items = qs.map(function (q, i) {
      var rec = st.big[q.id];
      var status = rec ? rec.status : 'todo';
      if (status === 'mastered') mastered++;
      var current = i === activeIndex;
      var label = '综合大题 ' + pad2(i + 1) + '，' + bigStatusLabel(status) + (current ? '，当前题' : '');
      return '<a class="big-sheet-item is-' + status + (current ? ' is-current' : '') + '" href="#/topic/' + t.id + '/big/' + (i + 1) + '" aria-label="' + esc(label) + '"' + (current ? ' aria-current="true"' : '') + '>' +
        '<span class="big-sheet-num">' + pad2(i + 1) + '</span>' +
        '<span class="big-sheet-copy"><b>' + esc(q.type) + ' · ' + q.score + ' 分</b><small>' + bigStatusLabel(status) + '</small></span>' +
        '<span class="big-sheet-state">' + icon(status === 'mastered' ? 'checkCircle' : status === 'review' ? 'rotate' : status === 'seen' ? 'eye' : 'circle', 16) + '</span>' +
      '</a>';
    }).join('');
    return '<aside class="answer-sheet card" aria-label="综合大题答题卡">' +
      '<div class="sheet-head"><div><div class="eyebrow">ANSWER SHEET</div><h3>综合大题 · 答题卡</h3></div><span class="sheet-count">' + mastered + ' / ' + qs.length + '</span></div>' +
      '<div class="big-sheet-list">' + items + '</div>' +
      '<div class="sheet-note">' + icon('info', 13) + '<span>先独立作答，再查看参考答案与详细解析；对照解析后自评“已掌握”或“还需巩固”，系统会据此生成学习建议。</span></div>' +
    '</aside>';
  }

  function bigQuestionCardHtml(q, idx, total, t) {
    var rec = STORE.getState().big[q.id];
    var revealed = !!(rec && rec.revealed);
    var status = rec ? rec.status : 'seen';
    var actions;
    if (!revealed) {
      actions = '<div class="big-actions"><button type="button" class="btn btn-primary btn-lg" data-action="reveal-big" data-qid="' + esc(q.id) + '">' + icon('eye', 18) + '<span>查看参考答案与解析</span></button><span class="big-tip">' + icon('lightbulb', 14) + '建议先限时独立完成，再核对答案。</span></div>';
    } else {
      var selfAssess = '<div class="self-assess" id="self-assess"><div class="self-assess-copy"><div class="section-label">' + icon('target', 15) + '<span>学后自评</span></div><p>对照参考答案与解析，诚实评估这道题的掌握程度。自评结果只保存在本机，用来生成学习建议。</p></div>' +
        '<div class="self-assess-actions">' +
          '<button type="button" id="assess-mastered-' + esc(q.id) + '" class="btn assess-btn ' + (status === 'mastered' ? 'is-active is-mastered' : 'btn-ghost') + '" data-action="assess-big" data-qid="' + esc(q.id) + '" data-status="mastered" aria-pressed="' + (status === 'mastered' ? 'true' : 'false') + '">' + icon('checkCircle', 16) + '<span>已掌握</span></button>' +
          '<button type="button" id="assess-review-' + esc(q.id) + '" class="btn assess-btn ' + (status === 'review' ? 'is-active is-review' : 'btn-ghost') + '" data-action="assess-big" data-qid="' + esc(q.id) + '" data-status="review" aria-pressed="' + (status === 'review' ? 'true' : 'false') + '">' + icon('rotate', 16) + '<span>还需巩固</span></button>' +
        '</div></div>';
      var resetBtn = '<button type="button" class="btn btn-ghost" data-action="reset-big" data-qid="' + esc(q.id) + '">' + icon('rotate', 15) + '<span>重做本题</span></button>';
      actions = '<div class="answer-panel" id="answer-panel" tabindex="-1"><div class="answer-panel-head"><span class="section-label">' + icon('book', 15) + '<span>参考答案</span></span><span class="answer-tag">' + esc(q.type) + ' · ' + q.score + ' 分</span></div>' +
        (q.answerHtml ? '<div class="rich-content answer-content">' + q.answerHtml + '</div>' : '') + (q.embeddedNoteHtml || '') + '</div>' +
        analysisCardHtml(q) + selfAssess +
        '<div class="big-footer"><span class="big-footer-note">' + icon('info', 13) + '自评完成后再进入下一题，答题卡会同步更新。</span>' + resetBtn + '</div>';
    }
    return '<article class="q-card q-card-big card" id="question-card" tabindex="-1" style="--mc:' + t.moduleColor + ';--mt:' + t.moduleTint + '">' +
      qHeadHtml(q, '综合大题', idx) + sourceRowHtml(q) +
      '<div class="q-stem rich-content">' + q.stemHtml + '</div>' +
      '<div class="big-answer-hint">' + icon('compass', 15) + '<span>综合大题：写出必要的文字说明、方程式和重要演算步骤，再对照参考答案与详细解析。</span></div>' +
      actions +
      paginationHtml(t.id, 'big', idx, total) +
    '</article>';
  }

  function bigTabHtml(t, route, ps) {
    var qs = t.questionIds.big.map(function (id) { return questionMap.get(id); }).filter(Boolean);
    if (!qs.length) return '<div class="empty-state card"><h3>本考点暂无综合大题</h3></div>';
    var activeIndex = (route.qIndex && route.qIndex >= 1 && route.qIndex <= qs.length) ? route.qIndex - 1 : 0;
    return '<div class="practice-layout" id="practice-top" tabindex="-1">' +
      bigSidebarHtml(t, qs, activeIndex) +
      '<div class="practice-main">' + bigQuestionCardHtml(qs[activeIndex], activeIndex, qs.length, t) + '</div>' +
    '</div>';
  }

  function labsTabHtml(t) {
    if (window.GEWU_LABS && typeof window.GEWU_LABS.labTabHtml === 'function') {
      var html = window.GEWU_LABS.labTabHtml(t);
      if (html) return html;
    }
    return '<div class="empty-state card lab-missing"><div class="eyebrow">DEDICATED LAB</div><h3>专属实验暂未就绪</h3><p>请刷新页面重试；若问题持续，请确认 data/labs.js 与 assets/js/labs.js 完整。</p></div>';
  }

  function topicViewHtml(route) {
    var t = topicMap.get(route.topicId);
    if (!t) return notFoundHtml();
    var tab = route.tab || 'knowledge';
    var ps = computeTopicStats(t.id);
    var content;
    if (tab === 'courses') content = coursesTabHtml(t);
    else if (tab === 'choice') content = choiceTabHtml(t, route, ps);
    else if (tab === 'big') content = bigTabHtml(t, route, ps);
    else if (tab === 'lab') content = labsTabHtml(t);
    else content = knowledgeTabHtml(t);
    var pager = (tab === 'knowledge' || tab === 'courses' || tab === 'lab') ? topicPagerHtml(t) : '';
    return '<div class="page topic-page" style="--mc:' + t.moduleColor + ';--mt:' + t.moduleTint + '">' +
      topicHeroHtml(t, ps) + topicTabsHtml(t, tab, ps) +
      '<div class="topic-content" id="topic-content">' + content + pager + '</div>' +
    '</div>';
  }

  /* ------------------------------------------------------------------ *
   * 学习进度
   * ------------------------------------------------------------------ */

  function moduleProgress(m, st) {
    var mts = topics.filter(function (t) { return t.moduleId === m.id; });
    var out = { total: mts.length, learned: 0, choiceDone: 0, bigMastered: 0, bigRevealed: 0 };
    mts.forEach(function (t) {
      var ps = computeTopicStats(t.id);
      if (ps.learned) out.learned++;
      out.choiceDone += ps.choiceDone;
      out.bigMastered += ps.bigMastered;
      out.bigRevealed += ps.bigRevealed;
    });
    out.pct = out.total ? Math.round(out.learned / out.total * 100) : 0;
    return out;
  }

  function progressViewHtml() {
    var st = STORE.getState();
    var g = computeGlobalStats();
    var learnedPct = topics.length ? Math.round(g.learned / topics.length * 100) : 0;
    var choicePct = COUNTS.choice ? Math.round(g.choiceDone / COUNTS.choice * 100) : 0;
    var bigPct = COUNTS.big ? Math.round(g.bigMastered / COUNTS.big * 100) : 0;
    var coveragePct = COUNTS.questions ? Math.round(g.practiceDone / COUNTS.questions * 100) : 0;
    var choiceAcc = g.choiceDone ? Math.round(g.choiceCorrect / g.choiceDone * 100) : 0;
    var recs = topics.filter(function (t) { return !st.learned[t.id]; }).sort(function (a, b) {
      var ah = a.highFrequency && a.highFrequency.isHigh ? 1 : 0;
      var bh = b.highFrequency && b.highFrequency.isHigh ? 1 : 0;
      if (ah !== bh) return bh - ah;
      var as = (a.highFrequency && a.highFrequency.score) || 0;
      var bs = (b.highFrequency && b.highFrequency.score) || 0;
      if (as !== bs) return bs - as;
      if (!!a.isKey !== !!b.isKey) return (b.isKey ? 1 : 0) - (a.isKey ? 1 : 0);
      return a.order - b.order;
    }).slice(0, 4);
    var reviewBigs = [];
    topics.forEach(function (t) {
      t.questionIds.big.forEach(function (qid, i) {
        var rec = st.big[qid];
        if (rec && rec.status === 'review') reviewBigs.push({ q: questionMap.get(qid), topic: t, index: i });
      });
    });
    var nextList = recs.length
      ? '<ol class="next-list">' + recs.map(function (t) {
          var why = t.highFrequency && t.highFrequency.isHigh ? '高频 · 近六年 ' + t.highFrequency.years + ' 年 ' + t.highFrequency.score + ' 分' : (t.isKey ? '重难点' : '未学完');
          return '<li><a class="next-item" href="#/topic/' + t.id + '"><span class="next-num" style="--mc:' + t.moduleColor + '">' + t.id.replace('T', '') + '</span><span class="next-copy"><b>' + esc(t.title) + '</b><small>' + esc(t.moduleTitle || '') + ' · ' + esc(why) + '</small></span><span class="next-go">' + icon('arrowRight', 15) + '</span></a></li>';
        }).join('') + '</ol>'
      : '<div class="next-done">' + icon('checkCircle', 26) + '<div><b>三十个考点已全部标记学完</b><p>可以回到导图或考点清单，重点复盘标记为“还需巩固”的大题。</p></div></div>';
    var reviewNote = reviewBigs.length
      ? '<div class="review-note">' + icon('rotate', 16) + '<div><b>有 ' + reviewBigs.length + ' 道大题标记为“还需巩固”</b><p>建议先回到原题独立重做，再对照解析复盘。</p></div><a class="text-link" href="#/topic/' + reviewBigs[0].topic.id + '/big/' + (reviewBigs[0].index + 1) + '">去复盘 ' + icon('arrowRight', 13) + '</a></div>'
      : '';
    var modulesHtml = modules.map(function (m) {
      var ms = moduleProgress(m, st);
      return '<div class="mp-row" style="--mc:' + m.color + '"><div class="mp-head"><span class="mp-name"><span class="mp-icon">' + icon(m.icon || 'layers', 15) + '</span><span>' + esc(m.shortTitle) + '</span></span><span class="mp-count"><b>' + ms.learned + '</b> / ' + ms.total + '</span></div><div class="mp-bar"><i style="width:' + ms.pct + '%"></i></div><div class="mp-sub"><span>选择题 ' + ms.choiceDone + ' / ' + (ms.total * 10) + '</span><span>大题掌握 ' + ms.bigMastered + ' / ' + (ms.total * 2) + '</span></div></div>';
    }).join('');
    var masteryHtml = modules.map(function (m) {
      var mts = topics.filter(function (t) { return t.moduleId === m.id; });
      var rows = mts.map(function (t) {
        var ps = computeTopicStats(t.id);
        return '<div class="mastery-row ' + (ps.learned ? 'is-learned' : '') + '" style="--mc:' + t.moduleColor + '">' +
          '<a class="mr-topic" href="#/topic/' + t.id + '"><span class="mr-code">' + t.id + '</span><span class="mr-title">' + esc(t.title) + '</span><span class="mr-tags">' + tagsHtml(t, false) + '</span></a>' +
          '<button type="button" id="progress-learn-' + t.id + '" class="learn-toggle ' + (ps.learned ? 'is-on' : '') + '" data-action="toggle-learned-topic" data-topic-id="' + t.id + '" aria-pressed="' + (ps.learned ? 'true' : 'false') + '" aria-label="' + esc((ps.learned ? '取消已学完：' : '标记已学完：') + t.title) + '">' + icon(ps.learned ? 'checkCircle' : 'circle', 15) + '<span>' + (ps.learned ? '已学完' : '未学完') + '</span></button>' +
          '<div class="mr-choice"><div class="mr-bar"><i style="width:' + (ps.choiceDone / 10 * 100) + '%"></i></div><span>选择 ' + ps.choiceDone + '/10</span></div>' +
          '<div class="mr-big"><span>大题掌握 ' + ps.bigMastered + '/2</span>' + (ps.bigRevealed > ps.bigMastered ? '<small>已看 ' + ps.bigRevealed + '/2</small>' : '') + '</div>' +
          '<a class="mr-go" href="#/topic/' + t.id + '" aria-label="进入考点：' + esc(t.title) + '">' + icon('arrowRight', 15) + '</a>' +
        '</div>';
      }).join('');
      return '<div class="mastery-group"><div class="mastery-group-head"><span class="mg-dot" style="background:' + m.color + '"></span><span class="mg-name">' + esc(m.shortTitle) + '</span><span class="mg-count">' + mts.length + ' 个考点</span></div><div class="mastery-rows">' + rows + '</div></div>';
    }).join('');
    return '<div class="page progress-page">' +
      '<header class="page-head"><div class="page-head-copy"><div class="eyebrow">LEARNING DASHBOARD</div><h1>学习进度</h1><p>记录每一次标记、作答与自评。所有数据仅保存在本机浏览器，可随时导出备份，或导入到另一台设备继续学习。</p></div><div class="page-head-actions"><a class="btn btn-ghost" href="#/map">' + icon('map', 15) + '<span>回到思维导图</span></a></div></header>' +

      '<div class="dash-stats">' +
        '<article class="stat-card card stat-learned"><div class="stat-ring">' + ringHtml(learnedPct) + '<div class="stat-ring-center"><b>' + g.learned + '</b><span>/' + topics.length + '</span></div></div><div class="stat-copy"><div class="stat-label">' + icon('checkCircle', 14) + '已学完考点</div><div class="stat-big">' + g.learned + '<small> / ' + topics.length + '</small></div><div class="stat-sub">' + (g.learned === topics.length ? '全部考点已标记学完' : g.learned === 0 ? '还没有标记已学完的考点' : '还剩 ' + (topics.length - g.learned) + ' 个考点待完成') + '</div></div></article>' +
        '<article class="stat-card card"><div class="stat-icon stat-icon-blue">' + icon('list', 21) + '</div><div class="stat-copy"><div class="stat-label">' + icon('list', 14) + '选择题已作答</div><div class="stat-big">' + g.choiceDone + '<small> / ' + COUNTS.choice + '</small></div><div class="stat-bar"><i style="width:' + choicePct + '%"></i></div><div class="stat-sub">答对 ' + g.choiceCorrect + ' 题' + (g.choiceDone ? ' · 正确率 ' + choiceAcc + '%' : ' · 尚未作答') + '</div></div></article>' +
        '<article class="stat-card card"><div class="stat-icon stat-icon-amber">' + icon('compass', 21) + '</div><div class="stat-copy"><div class="stat-label">' + icon('compass', 14) + '综合大题已掌握</div><div class="stat-big">' + g.bigMastered + '<small> / ' + COUNTS.big + '</small></div><div class="stat-bar is-amber"><i style="width:' + bigPct + '%"></i></div><div class="stat-sub">已看解析 ' + g.bigRevealed + ' 道' + (g.bigReview ? ' · 还需巩固 ' + g.bigReview + ' 道' : ' · 暂无待巩固') + '</div></div></article>' +
        '<article class="stat-card card"><div class="stat-icon stat-icon-green">' + icon('target', 21) + '</div><div class="stat-copy"><div class="stat-label">' + icon('target', 14) + '已练习题目</div><div class="stat-big">' + g.practiceDone + '<small> / ' + COUNTS.questions + '</small></div><div class="stat-bar is-green"><i style="width:' + coveragePct + '%"></i></div><div class="stat-sub">选择题已作答 + 综合大题已看解析</div></div></article>' +
      '</div>' +

      '<div class="dash-grid">' +
        '<section class="dash-card card module-progress" aria-labelledby="mp-title"><div class="card-head"><div><div class="eyebrow">MODULE PROGRESS</div><h2 id="mp-title">模块进度</h2></div><span class="head-note">已学完 / 考点</span></div><div class="mp-list">' + modulesHtml + '</div></section>' +
        '<div class="dash-side">' +
          '<section class="dash-card card next-steps" aria-labelledby="next-title"><div class="eyebrow">RECOMMENDED</div><div class="dash-card-head-row"><h2 id="next-title">下一步学什么</h2>' + icon('sparkle', 20) + '</div><p class="next-lead">按“高频优先、重难点优先”排序；已学完的考点会自动从推荐中移除。</p>' + nextList + reviewNote + '</section>' +
          '<section class="dash-card card backup" aria-labelledby="backup-title"><div class="eyebrow">BACKUP</div><h2 id="backup-title">数据备份与迁移</h2><p class="backup-lead">学习记录保存在本机浏览器中。换设备、清理浏览器或重装系统前，建议导出 JSON 备份。</p><div class="backup-actions"><button type="button" class="btn btn-primary" data-action="export-progress">' + icon('download', 15) + '<span>导出学习记录</span></button><button type="button" class="btn btn-ghost" data-action="import-progress">' + icon('upload', 15) + '<span>导入记录</span></button><button type="button" class="btn btn-danger-ghost" data-action="reset-progress">' + icon('trash', 15) + '<span>重置全部</span></button></div><input type="file" id="import-file" accept="application/json,.json" hidden><p class="backup-note">' + icon('info', 13) + '<span>导入会用备份覆盖当前进度；重置会清空全部标记、作答与自评，且无法撤销。建议先导出备份。</span></p></section>' +
        '</div>' +
      '</div>' +

      '<section class="dash-card card mastery-card" aria-labelledby="mastery-title"><div class="card-head"><div><div class="eyebrow">MASTERY CHECKLIST</div><h2 id="mastery-title">考点掌握明细</h2></div><a class="text-link" href="#/topics">浏览全部考点 ' + icon('arrowRight', 13) + '</a></div>' + masteryHtml + '</section>' +
    '</div>';
  }

  /* ------------------------------------------------------------------ *
   * 规则说明与 404
   * ------------------------------------------------------------------ */

  function notFoundHtml() {
    return '<div class="page not-found-page"><div class="nf-card card"><div class="eyebrow">404 · NOT FOUND</div><h1>没有找到这个页面</h1><p>链接可能已经改变，或者这个考点不在当前题库中。</p><div class="nf-actions"><a class="btn btn-primary" href="#/map">' + icon('map', 15) + '<span>回到思维导图</span></a><a class="btn btn-ghost" href="#/topics">' + icon('list', 15) + '<span>浏览考点清单</span></a></div></div></div>';
  }

  function rulesHtml() {
    var hf = D.meta.highFrequencyRule || {};
    var src = D.meta.sourceStats || {};
    var lv = D.sources.linkVerification || {};
    var keyTopics = KEY_TOPICS.map(function (t) { return t.id + ' ' + t.title; }).join('、');
    var scale = (D.meta.difficultyScale || []).map(function (d) {
      return '<tr><td>' + starsHtml(d.stars, 11) + '</td><td>' + esc(d.label) + '</td><td>' + esc(d.rule) + '</td></tr>';
    }).join('');
    var groups = D.sourceGroups.map(function (g) {
      var n = src.byGroup && src.byGroup[g.key] ? src.byGroup[g.key] : { total: 0, choice: 0, big: 0 };
      return '<li><b>' + esc(g.label) + '</b>：' + n.total + ' 道（选择 ' + n.choice + ' 道 · 综合大题 ' + n.big + ' 道）<small>' + esc(g.description || '') + '</small></li>';
    }).join('');
    var omitted = (D.exam && D.exam.omitted || []).map(function (o) {
      var t = topicMap.get(o.topicId);
      return '<li><b>' + esc(o.id) + '</b> · ' + esc(o.point || o.type || '') + ' <small>（' + o.score + ' 分 · 归入 ' + (t ? t.id + ' ' + esc(t.mapTitle || t.title) : '未分类') + '，未入选题库，计入考情）</small></li>';
    }).join('');
    return '<div class="rules-grid">' +
      '<section class="rule-block"><h3>' + icon('flame', 17) + '高频考点口径</h3><p>' + esc(hf.description || '') + '</p><p class="rule-muted">统计范围：2021—2026 年湖北卷全部 ' + ((D.exam && D.exam.totalQuestions) || 92) + ' 题 / ' + ((D.exam && D.exam.totalScore) || 600) + ' 分；选择题按每题 4 分归一。2021—2022 年为 11 选择 + 5 非选择，2023 年起为 10 选择 + 5 非选择。</p><div class="rule-tags">' + HIGH_TOPICS.map(function (t) { return '<a class="rule-tag is-hf" href="#/topic/' + t.id + '" data-close-modal="1">' + icon('flame', 11) + t.id + ' ' + esc(t.mapTitle || t.title) + '</a>'; }).join('') + '</div></section>' +
      '<section class="rule-block"><h3>' + icon('target', 17) + '重难点口径</h3><p>' + esc((D.sources.keyTopicRule && D.sources.keyTopicRule.description) || '') + '</p><p class="rule-muted">每个考点的具体定位理由，写在知识梳理页的“重难点定位 / 考点定位”卡片中。</p><div class="rule-tags">' + KEY_TOPICS.map(function (t) { return '<a class="rule-tag is-key" href="#/topic/' + t.id + '" data-close-modal="1">' + icon('target', 11) + t.id + ' ' + esc(t.mapTitle || t.title) + '</a>'; }).join('') + '</div></section>' +
      '<section class="rule-block"><h3>' + icon('star', 17) + '难度星级</h3><div class="rules-table-wrap"><table class="rules-table"><thead><tr><th>星级</th><th>标签</th><th>归档难度系数（degree）</th></tr></thead><tbody>' + scale + '</tbody></table></div><p class="rule-muted">' + esc(D.sources.difficultyNote || '') + '</p></section>' +
      '<section class="rule-block"><h3>' + icon('layers', 17) + '题源结构与覆盖</h3><p>' + esc(D.sources.coverageNote || '') + '</p><ul class="rule-list">' + groups + '</ul><p class="rule-muted">湖北相关真题 = 2021—2026 年湖北卷 + 2008—2020 年湖北考生实际使用的全国卷。每道题的来源标签与“查看原卷档案”链接都可以在题目卡片上核对。</p></section>' +
      '<section class="rule-block"><h3>' + icon('play', 17) + '网课链接核验</h3><p>' + esc(lv.method || '') + '</p><p class="rule-muted">核验日期：<b>' + esc(verifiedOn()) + '</b>。共 ' + (lv.topics || 30) + ' 个考点 × 每考点 ' + (lv.perTopic || 2) + ' 条直达 = ' + (lv.directLinks || 60) + ' 条 B 站课程；另配 ' + (lv.searchFallbacks || 30) + ' 个搜索备用链接。' + esc(lv.note || '') + '</p></section>' +
      '<section class="rule-block"><h3>' + icon('chart', 17) + '2021—2026 湖北卷考情</h3><p>六套湖北卷共 ' + ((D.exam && D.exam.totalQuestions) || 92) + ' 题 / ' + ((D.exam && D.exam.totalScore) || 600) + ' 分；本应用收录 ' + ((D.exam && D.exam.includedQuestions) || 87) + ' 题，以下 ' + ((D.exam && D.exam.omitted || []).length || 5) + ' 题未入选题库，但仍计入高频统计：</p><ul class="rule-list rule-omitted">' + omitted + '</ul></section>' +
    '</div>';
  }

  /* ------------------------------------------------------------------ *
   * 渲染主流程
   * ------------------------------------------------------------------ */

  function render(opts) {
    opts = opts || {};
    var route = opts.route || parseRoute();
    var prev = ui.currentRoute;
    if (ui.mapController) {
      try { ui.mapController.destroy(); } catch (e) {}
      ui.mapController = null;
    }
    if (window.GEWU_LABS && typeof window.GEWU_LABS.stop === 'function') window.GEWU_LABS.stop();
    if (!opts.fromHash) closeLightbox();

    // 独立“真题库”频道：由 assets/js/bank.js 接管渲染与按需分片加载。
    if (route.name === 'bank') {
      ui.currentRoute = route;
      if (window.GEWU_BANK && typeof window.GEWU_BANK.render === 'function') {
        window.GEWU_BANK.render(route, opts);
      } else {
        var bankApp = doc.getElementById('app');
        if (bankApp) {
          bankApp.innerHTML = '<div class="bank-page"><div class="bank-panel bank-error"><h1 class="bank-title">真题库脚本尚未就绪</h1><p>请刷新页面重试；若问题持续，请确认 assets/js/bank.js 与 data/bank/ 目录完整。</p></div></div>';
        }
      }
      updateNav(route);
      updateNavProgress();
      updateStorageWarning();
      syncMapFilterChips();
      return;
    }
    if (window.GEWU_BANK && typeof window.GEWU_BANK.cancel === 'function') window.GEWU_BANK.cancel();
    doc.title = (D.meta.title || '高中物理 · 真题思维导图') + '｜' + (D.meta.brand || '格物');

    var scrollBefore = window.pageYOffset || window.scrollY || 0;
    var app = doc.getElementById('app');
    if (!app) return;
    var html;
    if (route.name === 'map') html = mapViewHtml();
    else if (route.name === 'topics') html = topicsViewHtml();
    else if (route.name === 'progress') html = progressViewHtml();
    else if (route.name === 'topic') html = topicViewHtml(route);
    else html = notFoundHtml();
    app.innerHTML = html;
    ui.currentRoute = route;

    var sameTopic = !!(prev && route.name === 'topic' && prev.name === 'topic' && prev.topicId === route.topicId);
    if (route.name === 'map') mountMap();
    if (route.name === 'topic' && route.tab === 'lab' && window.GEWU_LABS && typeof window.GEWU_LABS.mount === 'function') {
      window.GEWU_LABS.mount(topicMap.get(route.topicId), route);
    }
    updateNav(route);
    updateNavProgress();
    updateStorageWarning();
    syncMapFilterChips();

    if (opts.preserveScroll) {
      window.scrollTo(0, scrollBefore);
      var targetEl = null;
      if (opts.focusId) targetEl = doc.getElementById(opts.focusId);
      else if (opts.focusSelector) {
        try { targetEl = doc.querySelector(opts.focusSelector); } catch (e) { targetEl = null; }
      }
      if (targetEl) {
        try { targetEl.focus({ preventScroll: true }); } catch (e) { try { targetEl.focus(); } catch (e2) {} }
        if (opts.scrollToFocus) {
          try {
            targetEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: opts.block || 'center' });
          } catch (e) { targetEl.scrollIntoView(); }
        }
      }
    } else if (opts.fromHash && sameTopic) {
      // 切 tab 时把目标滚动到吸顶导航下方。头部与 tab 栏高度随断点/行数变化，
      // 这里读取实际高度，避免手机端多行 tab 或横屏时被吸顶条遮住。
      var isInfoTab = route.tab === 'knowledge' || route.tab === 'courses' || route.tab === 'lab';
      var target = isInfoTab ? doc.getElementById('topic-tabs') : doc.getElementById('practice-top');
      if (target) {
        var headEl = doc.querySelector('.site-header');
        var tabsEl = doc.getElementById('topic-tabs');
        var headH = headEl ? headEl.getBoundingClientRect().height : 0;
        var tabsH = tabsEl ? tabsEl.getBoundingClientRect().height : 0;
        var offset = isInfoTab ? headH + 8 : headH + tabsH + 12;
        var y = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo(0, Math.max(0, y));
      }
    } else {
      window.scrollTo(0, 0);
    }
  }

  function onHashChange() {
    var route = parseRoute();
    ui.selection = { qid: null, labels: [] };
    closeLightbox();
    if (route.name === 'topic') STORE.recordVisit(route.topicId);
    render({ route: route, fromHash: true });
  }

  /* ------------------------------------------------------------------ *
   * 交互处理
   * ------------------------------------------------------------------ */

  function updateTopicHeroLearned(tid, learned) {
    var t = topicMap.get(tid);
    if (!t) return;
    var ctrl = doc.querySelector('[data-learned-control]');
    if (ctrl) ctrl.innerHTML = learnedControlHtml(t, learned);
    var hero = doc.querySelector('.topic-hero');
    if (hero) hero.classList.toggle('is-learned', learned);
  }

  function handleSelectOption(btn) {
    var qid = btn.getAttribute('data-qid');
    var label = btn.getAttribute('data-label');
    var q = questionMap.get(qid);
    if (!q || q.role !== 'choice') return;
    if (STORE.getState().choice[qid]) return;
    if (ui.selection.qid !== qid) ui.selection = { qid: qid, labels: [] };
    var labels = ui.selection.labels;
    var multi = isMultiChoice(q);
    var i = labels.indexOf(label);
    if (i >= 0) {
      if (!multi) {
        // 单选再次点击已选项：保持选中。
      } else {
        labels.splice(i, 1);
      }
    } else if (multi) {
      labels.push(label);
    } else {
      labels.length = 0;
      labels.push(label);
    }
    var card = btn.closest('.q-card') || doc;
    $$('.option-item[data-qid]', card).forEach(function (b) {
      var on = labels.indexOf(b.getAttribute('data-label')) >= 0;
      b.classList.toggle('is-selected', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var submit = $('[data-action="submit-choice"]', card);
    if (submit) submit.disabled = labels.length === 0;
    var stateEl = $('[data-selection-state]', card);
    if (stateEl) stateEl.textContent = labels.length ? '已选 ' + labels.slice().sort().join('') : '尚未选择';
  }

  function handleTopicLearnToggle(el) {
    var tid = el.getAttribute('data-topic-id');
    var t = topicMap.get(tid);
    if (!t) return;
    var res = STORE.toggleLearned(tid);
    if (!res.ok) return;
    var toastText = res.learned ? '已标记“' + t.title + '”为已学完' : '已取消“' + t.title + '”的已学完标记';
    showToast(toastText, res.learned ? 'success' : 'info');
    var route = ui.currentRoute || parseRoute();
    if (route.name === 'topic' && route.topicId === tid) {
      updateTopicHeroLearned(tid, res.learned);
      afterStateChange();
      var nb = doc.querySelector('[data-learned-control] .learn-btn');
      if (nb) { try { nb.focus({ preventScroll: true }); } catch (e) {} }
      return;
    }
    if (route.name === 'topics') {
      var f = ui.topicsFilter;
      var still = f.status === 'all' || (f.status === 'learned') === res.learned;
      render({ preserveScroll: true, focusId: still ? 'learn-topic-' + tid : null, focusSelector: still ? null : '#topic-search' });
      return;
    }
    if (route.name === 'progress') {
      render({ preserveScroll: true, focusId: 'progress-learn-' + tid });
      return;
    }
    if (route.name === 'map') {
      if (ui.mapController) ui.mapController.refresh();
      afterStateChange();
    }
  }

  function exportProgress() {
    try {
      var json = STORE.exportJSON();
      var blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var now = new Date();
      var stamp = now.getFullYear() + pad2(now.getMonth() + 1) + pad2(now.getDate()) + '-' + pad2(now.getHours()) + pad2(now.getMinutes());
      var a = doc.createElement('a');
      a.href = url;
      a.download = 'gewu-physics-progress-' + stamp + '.json';
      a.style.display = 'none';
      doc.body.appendChild(a);
      a.click();
      doc.body.removeChild(a);
      window.setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 2000);
      showToast('学习记录已导出为 JSON 备份', 'success');
    } catch (e) {
      showToast('导出失败：当前浏览器可能限制下载，请检查权限后重试。', 'error');
    }
  }

  function summarizeProgressState(state) {
    var out = { learned: Object.keys(state.learned || {}).length, choice: 0, big: 0, bigMastered: 0 };
    Object.keys(state.choice || {}).forEach(function (k) { if (state.choice[k]) out.choice++; });
    Object.keys(state.big || {}).forEach(function (k) {
      var rec = state.big[k];
      if (rec && rec.revealed) out.big++;
      if (rec && rec.status === 'mastered') out.bigMastered++;
    });
    return out;
  }

  function importProgressFromText(text) {
    var parsed = window.GEWU_STORE.parseImport(text, D);
    if (!parsed || !parsed.ok) {
      showToast((parsed && parsed.errors && parsed.errors[0]) || '备份文件校验失败，未导入任何数据。', 'error');
      return Promise.resolve(false);
    }
    var sm = summarizeProgressState(parsed.state);
    var dropNote = parsed.dropped ? '<p class="modal-note">另有 ' + parsed.dropped + ' 条无法识别的记录会被忽略。</p>' : '';
    var html = '<p>即将用备份中的数据<strong>覆盖当前学习进度</strong>：</p>' +
      '<ul class="import-summary"><li><span>已学完考点</span><b>' + sm.learned + ' / ' + topics.length + '</b></li><li><span>选择题作答</span><b>' + sm.choice + ' / ' + COUNTS.choice + '</b></li><li><span>综合大题已看解析</span><b>' + sm.big + ' / ' + COUNTS.big + '</b></li><li><span>综合大题已掌握</span><b>' + sm.bigMastered + ' / ' + COUNTS.big + '</b></li></ul>' +
      '<p class="modal-note">备份导出时间：' + esc(fmtDateTime(parsed.exportedAt)) + '。此操作不可撤销，建议确认后再继续。</p>' + dropNote;
    return showDialog({
      eyebrow: 'IMPORT PROGRESS',
      title: '导入学习记录？',
      html: html,
      cancelValue: 'cancel',
      buttons: [{ label: '取消', value: 'cancel', kind: 'ghost' }, { label: '覆盖并导入', value: 'confirm', kind: 'primary' }]
    }).then(function (value) {
      if (value !== 'confirm') return false;
      var res = STORE.replaceFromImport(parsed.state);
      ui.selection = { qid: null, labels: [] };
      ui.storageDismissed = false;
      render({ preserveScroll: true });
      showToast(res.ok ? '已导入学习记录，当前进度已覆盖' : '记录已载入当前页面，但本机存储不可写；请及时导出备份', res.ok ? 'success' : 'error');
      return true;
    });
  }

  function resetProgress() {
    showDialog({
      eyebrow: 'RESET PROGRESS',
      title: '重置全部学习记录？',
      html: '<p>这会清除所有“已学完”标记、选择题作答与综合大题自评，且<strong>无法撤销</strong>。</p><p class="modal-note">建议先关闭此对话框，导出当前记录，再执行重置。</p>',
      cancelValue: 'cancel',
      buttons: [{ label: '取消', value: 'cancel', kind: 'ghost' }, { label: '确认重置', value: 'confirm', kind: 'danger' }]
    }).then(function (value) {
      if (value !== 'confirm') return;
      STORE.resetAll();
      ui.selection = { qid: null, labels: [] };
      ui.storageDismissed = false;
      render({ preserveScroll: false });
      showToast('已重置全部学习记录', 'info');
    });
  }

  function openRules() {
    showDialog({
      eyebrow: 'METHODOLOGY',
      title: '标注口径与题源说明',
      html: rulesHtml(),
      size: 'wide',
      cancelValue: 'ok',
      buttons: [{ label: '我知道了', value: 'ok', kind: 'primary' }]
    }).then(function (value) {
      if (value === 'topic' && ui.currentRoute && ui.currentRoute.name === 'map') {
        // 预留：规则弹窗内的考点链接使用普通 hash 导航，无需额外处理。
      }
    });
  }

  function handleClick(e) {
    var t = e.target;
    if (!t || typeof t.closest !== 'function') return;

    // 真题库交互（选答案 / 提交 / 重做 / 查看解析 / 答题卡跳转）；非 bank 动作返回 false。
    if (window.GEWU_BANK && typeof window.GEWU_BANK.handleClick === 'function' && window.GEWU_BANK.handleClick(e)) return;

    // 规则弹窗里的考点链接：点击后关闭弹窗，让 hash 正常跳转。
    var ruleLink = t.closest('.rule-tag[href]');
    if (ruleLink) {
      var overlay = ruleLink.closest('.modal-overlay');
      if (overlay) {
        var closeBtn = overlay.querySelector('[data-modal-close]');
        if (closeBtn) closeBtn.click();
      }
      return;
    }

    // 首页导图筛选 chips
    var mapChip = t.closest('[data-map-filter]');
    if (mapChip) {
      e.preventDefault();
      setMapFilter(mapChip.getAttribute('data-map-filter'));
      return;
    }

    // 考点清单筛选 pills（模块 / 学习状态 / 标签）
    var topicPill = t.closest('[data-topics-filter]');
    if (topicPill) {
      e.preventDefault();
      var pillGroup = topicPill.getAttribute('data-topics-filter');
      var pillValue = topicPill.getAttribute('data-value');
      if (pillGroup !== 'module' && pillGroup !== 'status' && pillGroup !== 'tag') return;
      ui.topicsFilter[pillGroup] = pillValue;
      render({ preserveScroll: true, focusSelector: '#filter-' + pillGroup + '-' + pillValue });
      return;
    }

    // 题目 / 解析中的配图：点击打开大图（选项按钮内的图片除外）。
    var img = t.closest('#app img');
    if (img && !t.closest('button, a, .option-item')) {
      e.preventDefault();
      openLightbox(img);
      return;
    }

    var el = t.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');
    if (action === 'select-option') {
      e.preventDefault();
      handleSelectOption(el);
    } else if (action === 'submit-choice') {
      var qid = el.getAttribute('data-qid');
      var labels = ui.selection.qid === qid ? ui.selection.labels.slice() : [];
      if (!labels.length) { showToast('请先选择答案，再提交。', 'info'); return; }
      var saved = STORE.saveChoice(qid, labels);
      if (!saved.ok) { showToast('提交失败，请重新选择后再试。', 'error'); return; }
      ui.selection = { qid: qid, labels: saved.selected.slice() };
      render({ preserveScroll: true, focusSelector: '#result-panel', scrollToFocus: true, block: 'center' });
    } else if (action === 'redo-choice') {
      var rqid = el.getAttribute('data-qid');
      STORE.clearChoice(rqid);
      ui.selection = { qid: null, labels: [] };
      render({ preserveScroll: true, focusSelector: '#question-card', scrollToFocus: true, block: 'start' });
    } else if (action === 'reveal-big') {
      var bqid = el.getAttribute('data-qid');
      var rv = STORE.revealBig(bqid);
      if (!rv.ok) return;
      render({ preserveScroll: true, focusSelector: '#answer-panel', scrollToFocus: true, block: 'start' });
    } else if (action === 'assess-big') {
      var aqid = el.getAttribute('data-qid');
      var status = el.getAttribute('data-status');
      if (status !== 'mastered' && status !== 'review') return;
      var as = STORE.setBigStatus(aqid, status);
      if (!as.ok) return;
      render({ preserveScroll: true, focusId: 'assess-' + status + '-' + aqid, scrollToFocus: false });
      showToast(status === 'mastered' ? '已记录为“已掌握”' : '已记录为“还需巩固”', status === 'mastered' ? 'success' : 'info');
    } else if (action === 'reset-big') {
      var xqid = el.getAttribute('data-qid');
      STORE.resetBig(xqid);
      render({ preserveScroll: true, focusSelector: '#question-card', scrollToFocus: true, block: 'start' });
      showToast('已重置本题，可重新独立作答', 'info');
    } else if (action === 'toggle-learned-topic') {
      handleTopicLearnToggle(el);
    } else if (action === 'print') {
      if (typeof window.print === 'function') window.print();
    } else if (action === 'open-rules') {
      openRules();
    } else if (action === 'export-progress') {
      exportProgress();
    } else if (action === 'import-progress') {
      var input = doc.getElementById('import-file');
      if (input) input.click();
      else showToast('当前页面无法导入，请先进入“学习进度”页面。', 'error');
    } else if (action === 'reset-progress') {
      resetProgress();
    } else if (action === 'clear-topic-search') {
      ui.topicsFilter.query = '';
      var searchInput = doc.getElementById('topic-search');
      if (searchInput) { searchInput.value = ''; searchInput.focus(); }
      updateTopicsResults();
    } else if (action === 'clear-topic-filters') {
      ui.topicsFilter = { query: '', module: 'all', status: 'all', tag: 'all' };
      render({ preserveScroll: true, focusSelector: '#topic-search' });
    } else if (action === 'dismiss-storage') {
      ui.storageDismissed = true;
      updateStorageWarning();
    }
  }

  function handleInput(e) {
    var t = e.target;
    if (!t || !t.id) return;
    if (t.id === 'topic-search') {
      ui.topicsFilter.query = t.value || '';
      updateTopicsResults();
    }
  }

  function handleChange(e) {
    var t = e.target;
    if (!t || t.id !== 'import-file') return;
    var file = t.files && t.files[0];
    t.value = '';
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('备份文件过大（上限 2 MB），请确认选择了正确的 JSON 备份。', 'error');
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      importProgressFromText(String(reader.result || ''));
    };
    reader.onerror = function () { showToast('读取文件失败，请重试或重新导出备份。', 'error'); };
    reader.readAsText(file, 'utf-8');
  }

  function handleKeydown(e) {
    if (e.key === 'Escape') {
      var lb = doc.getElementById('lightbox');
      if (lb && !lb.hidden) {
        e.preventDefault();
        closeLightbox();
      }
    }
  }

  /* ------------------------------------------------------------------ *
   * 初始化
   * ------------------------------------------------------------------ */

  function hydrateStaticIcons() {
    $$('[data-icon]').forEach(function (el) {
      var size = parseInt(el.getAttribute('data-icon-size'), 10) || 16;
      el.innerHTML = icon(el.getAttribute('data-icon'), size, el.getAttribute('data-icon-class') || '');
    });
  }

  function initStaticText() {
    var setText = function (sel, value) {
      $$(sel).forEach(function (el) { el.textContent = String(value == null ? '' : value); });
    };
    var title = D.meta.title || '高中物理 · 真题思维导图';
    doc.title = title + '｜' + (D.meta.brand || '格物');
    var md = doc.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', D.meta.description || '');
    hydrateStaticIcons();
    setText('[data-site-title]', title);
    setText('[data-site-subtitle]', D.meta.subtitle || '');
    setText('[data-count-modules]', COUNTS.modules);
    setText('[data-count-topics]', COUNTS.topics);
    setText('[data-count-questions]', COUNTS.questions);
    setText('[data-count-choices]', COUNTS.choice);
    setText('[data-count-bigs]', COUNTS.big);
    setText('[data-count-high]', HIGH_TOPICS.length);
    setText('[data-count-key]', KEY_TOPICS.length);
    setText('[data-count-hubei]', D.meta.sourceStats.hubeiRelated);
    setText('[data-count-other]', D.meta.sourceStats.other);
    setText('[data-verified-on]', verifiedOn());
    setText('[data-current-year]', new Date().getFullYear());
  }

  function init() {
    initStaticText();
    doc.addEventListener('click', handleClick);
    doc.addEventListener('input', handleInput);
    doc.addEventListener('change', handleChange);
    doc.addEventListener('keydown', handleKeydown);
    var lb = doc.getElementById('lightbox');
    if (lb) {
      lb.addEventListener('click', function (e) {
        e.preventDefault();
        closeLightbox();
      });
    }
    window.addEventListener('hashchange', onHashChange);
    onHashChange();
  }

  // 供真题库模块复用：轻提示、图片放大、路由解析。
  window.GEWU_APP = {
    toast: showToast,
    openLightbox: openLightbox,
    closeLightbox: closeLightbox,
    parseRoute: parseRoute
  };

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})();
