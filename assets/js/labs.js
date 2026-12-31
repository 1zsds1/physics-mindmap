/* 格物 · 30 考点专属实验（独立增强层）
 * 读取 data/labs.js 提供的 window.GEWU_LABS_SOURCE，在考点页“专属实验”标签内
 * 挂载交互仿真与实验讲义。纯前端、零外部依赖、无网络请求、不写入学习进度。
 * 加载顺序：data/labs.js 在 data/bundle.js 之后；本文件在 bank.js 之后、app.js 之前。
 */
(function () {
  'use strict';

  var SOURCE = Array.isArray(window.GEWU_LABS_SOURCE) ? window.GEWU_LABS_SOURCE.slice() : [];
  var TYPE_DESC = {
    '教材实验': '对应教材中的分组或演示实验：控制变量、读取数据、作图处理、分析误差。',
    '模型探究': '把教材模型转化为可调参数的探究实验：改变条件，观察物理量之间的关系与临界现象。',
    '虚拟仿真': '用可视化仿真呈现真实课堂中不易完成的微观或高速过程：调节参数，观察轨迹、场与能量变化。'
  };
  var TYPE_KEY = {
    '教材实验': 'textbook',
    '模型探究': 'model',
    '虚拟仿真': 'virtual'
  };

  var active = null;       // { topicId, root, bench, lab, session }
  var sessionSeq = 0;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function ico(name, size) {
    try {
      if (window.GEWU_ICONS && typeof window.GEWU_ICONS.get === 'function') return window.GEWU_ICONS.get(name, size || 15, '');
    } catch (e) {}
    return '';
  }

  function fmt(n, digits) {
    var d = typeof digits === 'number' ? digits : 2;
    var v = Number(n);
    if (!isFinite(v)) return '—';
    var s = v.toFixed(d);
    if (/^-0(?:\.0+)?$/.test(s)) s = s.slice(1);
    return s;
  }

  function clamp(n, min, max) {
    var v = Number(n);
    if (!isFinite(v)) return min;
    return Math.min(max, Math.max(min, v));
  }

  function prefersReducedMotion() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  function typeKey(type) { return TYPE_KEY[type] || 'textbook'; }

  function getLab(topicId) {
    for (var i = 0; i < SOURCE.length; i++) {
      if (SOURCE[i] && SOURCE[i].topicId === topicId) return SOURCE[i];
    }
    return null;
  }

  function all() { return SOURCE.slice(); }

  function paragraphs(text) {
    return String(text || '').split(/\n{2,}/).map(function (p) { return p.trim(); }).filter(Boolean).map(function (p) {
      return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }

  function docCard(eyebrow, title, body, cls) {
    return '<section class="lab-doc card' + (cls ? ' ' + cls : '') + '">' +
      '<div class="eyebrow">' + esc(eyebrow) + '</div>' +
      '<h3 class="lab-doc-title">' + esc(title) + '</h3>' + body +
    '</section>';
  }

  function listHtml(items, cls) {
    return '<ul class="' + (cls || 'lab-list') + '">' + (items || []).map(function (x) {
      return '<li>' + esc(x) + '</li>';
    }).join('') + '</ul>';
  }

  /* ------------------------------------------------------------------ *
   * 考点页“专属实验”标签 HTML（讲义 + 实验台外壳）
   * ------------------------------------------------------------------ */

  function labTabHtml(t) {
    if (!t || !t.id) return '';
    var lab = getLab(t.id);
    if (!lab) {
      return '<div class="lab-page"><div class="empty-state card lab-missing"><div class="eyebrow">DEDICATED LAB</div><h3>本考点的专属实验暂未加载</h3><p>请确认 data/labs.js 与 assets/js/labs.js 完整，然后刷新页面重试。</p></div></div>';
    }
    var idx = 0;
    for (var i = 0; i < SOURCE.length; i++) { if (SOURCE[i] && SOURCE[i].topicId === t.id) { idx = i + 1; break; } }
    var tk = typeKey(lab.type);
    var steps = (lab.steps || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    var equip = (lab.equipment || []).map(function (s) { return '<span class="lab-equip-item">' + esc(s) + '</span>'; }).join('');
    var thinking = (lab.thinking || []).map(function (item, i) {
      return '<details class="lab-think"' + (i === 0 ? ' open' : '') + '><summary>问题 ' + (i + 1) + '：' + esc(item.q) + '</summary><p>' + esc(item.a) + '</p></details>';
    }).join('');
    var notes = (lab.notes || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var errors = (lab.errors || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    return '<div class="lab-page" data-lab-page="' + esc(t.id) + '">' +
      '<section class="lab-hero card is-' + tk + '">' +
        '<div class="lab-hero-glow" aria-hidden="true"></div>' +
        '<div class="lab-hero-main">' +
          '<div class="eyebrow">DEDICATED LAB · 专属实验</div>' +
          '<div class="lab-title-row"><h2 class="lab-title">' + esc(lab.title) + '</h2><span class="lab-type-badge">' + ico('flask', 13) + '<span>' + esc(lab.type) + '</span></span></div>' +
          '<p class="lab-tagline">' + esc(lab.tagline) + '</p>' +
          '<div class="lab-hero-chips">' +
            '<span class="lab-chip">' + ico('target', 13) + '<span>对应考点 <b>' + esc(t.id) + '</b> · ' + esc(t.mapTitle || t.title) + '</span></span>' +
            '<span class="lab-chip">' + ico('layers', 13) + '<span>第 ' + idx + ' / ' + SOURCE.length + ' 个专属实验</span></span>' +
            '<span class="lab-chip">' + ico('hand', 13) + '<span>交互仿真 + 实验讲义</span></span>' +
          '</div>' +
        '</div>' +
        '<div class="lab-hero-side">' +
          '<div class="lab-hero-mark" aria-hidden="true">' + ico('flask', 34) + '</div>' +
          '<span class="lab-type-desc">' + esc(TYPE_DESC[lab.type] || '') + '</span>' +
        '</div>' +
      '</section>' +

      '<section class="lab-bench-card card" aria-labelledby="lab-bench-title-' + esc(t.id) + '">' +
        '<div class="lab-sec-head">' +
          '<div><div class="eyebrow">INTERACTIVE BENCH</div><h3 class="lab-sec-title" id="lab-bench-title-' + esc(t.id) + '">动手做一做</h3></div>' +
          '<span class="lab-sec-hint">' + ico('info', 13) + '<span>拖动滑块 / 切换选项，读数与图示实时更新</span></span>' +
        '</div>' +
        '<p class="lab-bench-lead">先观察初始状态，再逐项改变控制量，比较输出与图示的变化；点击“记录当前数据”保存当前读数，改变条件后再记录一组，最后比较规律。</p>' +
        '<div class="lab-experience" id="lab-experience-' + esc(t.id) + '" data-lab-experience>' +
          '<div class="lab-bench-toolbar"><span class="lab-bench-status">' + ico('flask', 13) + '<span>实验仿真台</span></span><button type="button" class="lab-btn lab-btn-ghost lab-reset-btn" data-lab-reset>' + ico('rotate', 14) + '<span>重置参数</span></button></div>' +
          '<div class="lab-bench" id="lab-bench-' + esc(t.id) + '" data-lab-bench></div>' +
          '<p class="lab-sim-note">' + ico('info', 13) + '<span>本实验台为教学仿真：参数范围、读数与图示用于理解规律，不代表真实测量数据；记录仅保留在当前页面，切换标签或重置后清空。</span></p>' +
        '</div>' +
      '</section>' +

      '<section class="lab-handout" aria-labelledby="lab-handout-title-' + esc(t.id) + '">' +
        '<div class="lab-handout-head">' +
          '<div><div class="eyebrow">LAB HANDOUT</div><h3 class="lab-sec-title" id="lab-handout-title-' + esc(t.id) + '">实验讲义</h3></div>' +
          '<span class="lab-handout-meta">' + ico('book', 13) + '<span>边操作 · 边记录 · 边思考</span></span>' +
        '</div>' +
        '<div class="lab-handout-grid">' +
          '<div class="lab-handout-main">' +
            docCard('PURPOSE', '实验目的', '<p>' + esc(lab.aim) + '</p>', 'lab-doc-aim') +
            docCard('PRINCIPLE', '实验原理', paragraphs(lab.principle), 'lab-doc-principle') +
            docCard('APPARATUS', '实验器材', '<div class="lab-equip-list">' + equip + '</div>', 'lab-doc-equip') +
            docCard('PROCEDURE', '实验步骤', '<ol class="lab-steps">' + steps + '</ol>', 'lab-doc-steps') +
          '</div>' +
          '<aside class="lab-handout-side">' +
            docCard('DATA', '数据记录与处理', paragraphs(lab.dataProcessing) + '<p class="lab-doc-tip">' + ico('info', 13) + '<span>在实验台上点击“记录当前数据”采集至少 3 组不同状态的数据，再按上述方法处理。</span></p>', 'lab-doc-data') +
            docCard('CONCLUSION', '实验结论', '<p>' + esc(lab.conclusion) + '</p>', 'lab-doc-conclusion') +
            docCard('ERRORS & NOTES', '误差来源与注意事项', '<div class="lab-subhead">误差来源 / 易错点</div><ul class="lab-list is-warn">' + errors + '</ul><div class="lab-subhead">注意事项</div><ul class="lab-list is-note">' + notes + '</ul>', 'lab-doc-errors') +
            docCard('THINKING', '思考与迁移', '<div class="lab-thinking">' + (thinking || '<p>暂无</p>') + '</div>', 'lab-doc-thinking') +
          '</aside>' +
        '</div>' +
      '</section>' +

      '<div class="lab-foot-links">' +
        '<a class="lab-foot-link" href="#/topic/' + esc(t.id) + '/knowledge">' + ico('book', 16) + '<span><small>知识梳理</small><b>回到知识地图，串起实验原理</b></span>' + ico('arrowRight', 15) + '</a>' +
        '<a class="lab-foot-link" href="#/topic/' + esc(t.id) + '/choice">' + ico('list', 16) + '<span><small>选择题</small><b>用题目检验实验理解</b></span>' + ico('arrowRight', 15) + '</a>' +
      '</div>' +
    '</div>';
  }

  /* ------------------------------------------------------------------ *
   * 实验台生命周期：创建 API、清理动画、重挂载
   * ------------------------------------------------------------------ */

  function createSession() {
    var session = {
      id: ++sessionSeq,
      disposed: false,
      rafIds: [],
      intervalIds: [],
      timeoutIds: [],
      cleanups: [],
      api: null
    };

    function remove(arr, item) {
      var i = arr.indexOf(item);
      if (i >= 0) arr.splice(i, 1);
    }

    var api = {
      fmt: fmt,
      clamp: clamp,
      esc: esc,
      prefersReducedMotion: prefersReducedMotion,
      onCleanup: function (fn) {
        if (typeof fn === 'function' && !session.disposed) session.cleanups.push(fn);
      },
      raf: function (fn) {
        if (typeof fn !== 'function' || session.disposed) return 0;
        var id = 0;
        function tick(ms) {
          if (session.disposed) return;
          var result;
          try { result = fn(ms); } catch (err) { disposeSession(session); if (window.console) console.error(err); return; }
          if (result === false || session.disposed) { remove(session.rafIds, id); return; }
          id = window.requestAnimationFrame(tick);
          session.rafIds.push(id);
        }
        id = window.requestAnimationFrame(tick);
        session.rafIds.push(id);
        return id;
      },
      interval: function (fn, ms) {
        if (typeof fn !== 'function' || session.disposed) return 0;
        var id = window.setInterval(function () {
          if (session.disposed) return;
          try { fn(); } catch (err) { disposeSession(session); if (window.console) console.error(err); }
        }, Math.max(16, Number(ms) || 100));
        session.intervalIds.push(id);
        return id;
      },
      timeout: function (fn, ms) {
        if (typeof fn !== 'function' || session.disposed) return 0;
        var id = window.setTimeout(function () {
          remove(session.timeoutIds, id);
          if (session.disposed) return;
          try { fn(); } catch (err) { disposeSession(session); if (window.console) console.error(err); }
        }, Math.max(0, Number(ms) || 0));
        session.timeoutIds.push(id);
        return id;
      }
    };
    session.api = api;
    return session;
  }

  function disposeSession(session) {
    if (!session || session.disposed) return;
    session.disposed = true;
    session.rafIds.forEach(function (id) { try { window.cancelAnimationFrame(id); } catch (e) {} });
    session.intervalIds.forEach(function (id) { try { window.clearInterval(id); } catch (e) {} });
    session.timeoutIds.forEach(function (id) { try { window.clearTimeout(id); } catch (e) {} });
    session.cleanups.forEach(function (fn) { try { fn(); } catch (e) {} });
    session.rafIds = [];
    session.intervalIds = [];
    session.timeoutIds = [];
    session.cleanups = [];
  }

  function disposeActive() {
    if (!active) return;
    disposeSession(active.session);
    active.session = null;
  }

  function startLab(sessionHost) {
    if (!sessionHost || !active) return;
    disposeSession(active.session);
    active.bench.innerHTML = '';
    var session = createSession();
    active.session = session;
    try {
      active.lab.mount(active.bench, session.api);
    } catch (err) {
      if (window.console) console.error('专属实验挂载失败：' + active.lab.topicId, err);
      active.bench.innerHTML = '<p class="lab-error">' + esc('实验台加载失败，请点击“重置参数”或刷新页面重试。') + '</p>';
    }
  }

  function mount(t, route) {
    stop();
    if (!t || !t.id) return false;
    var lab = getLab(t.id);
    var root = document.getElementById('lab-experience-' + t.id);
    var bench = document.getElementById('lab-bench-' + t.id);
    if (!lab || !root || !bench) return false;
    active = { topicId: t.id, root: root, bench: bench, lab: lab, session: null };
    var resetBtn = root.querySelector('[data-lab-reset]');
    if (resetBtn) resetBtn.addEventListener('click', function () { startLab(root); });
    startLab(root);
    return true;
  }

  function stop() {
    if (active) {
      disposeSession(active.session);
      active = null;
    }
  }

  window.GEWU_LABS = {
    version: '1.0.0',
    labTabHtml: labTabHtml,
    mount: mount,
    stop: stop,
    getLab: getLab,
    all: all
  };
})();
