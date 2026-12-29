/* ==========================================================================
 * 格物 · 近十年高考物理真题库（前端）
 * - 经典脚本，无 fetch / ES module / 外链资源；数据通过 <script> 按需注入，支持 file:// 离线。
 * - 首屏只载入 manifest（+ 地图页的地图脚本）；试卷、核验、瑕疵、模考按需加载。
 * - 作答与判分仅保存在当前页面内存中，不写入旧版学习进度。
 * ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var win = window;
  var MANIFEST_SRC = 'data/bank/manifest.js';
  var SHARD_BASE = 'data/bank/papers/';
  var MAP_SRC = 'assets/bank/china-map.js';
  var VERIFY_SRC = 'data/bank/verification.js';
  var MOCK_SRC = 'data/bank/mocks.js';
  var FLAW_SRC = 'data/bank/flaws.js';

  var scripts = {};
  var state = {
    manifestPromise: null,
    mapPromise: null,
    shardPromises: {},
    seq: 0,
    lastRoute: null,
    manifest: null,
    paper: null,
    viewName: null
  };

  /* ------------------------------------------------------------------ *
   * 基础工具
   * ------------------------------------------------------------------ */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeUrl(u) {
    var s = String(u || '').trim();
    if (!s) return '#';
    if (/^https?:\/\//i.test(s) || /^#\//.test(s)) return s;
    return '#';
  }
  function fmt(n) {
    return String(n == null ? 0 : n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function icon(name, size) {
    if (win.GEWU_ICONS && typeof win.GEWU_ICONS.get === 'function') {
      return win.GEWU_ICONS.get(name, size || 15, '');
    }
    return '';
  }
  function prefersReducedMotion() {
    return !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function starsHtml(n) {
    var v = Math.max(0, Math.min(5, parseInt(n, 10) || 0));
    var out = '';
    for (var i = 0; i < 5; i++) out += '<span class="star' + (i < v ? ' is-on' : '') + '">' + icon('star', 11) + '</span>';
    return '<span class="stars" role="img" aria-label="难度 ' + v + ' 星（共 5 星）">' + out + '</span>';
  }
  function toast(msg, tone) {
    if (win.GEWU_APP && typeof win.GEWU_APP.toast === 'function') win.GEWU_APP.toast(msg, tone || 'info');
  }
  function kindLabel(kind) {
    return kind === 'national' ? '全国卷' : kind === 'joint' ? '联合卷' : '地方卷';
  }
  function statusLabel(status) {
    return status === 'multi-source' ? '多源核验' : status === 'partial' ? '部分核验' : '来源待核验';
  }
  function flatten(arr) { return Array.prototype.slice.call(arr); }

  /* ------------------------------------------------------------------ *
   * 按需脚本加载（无 fetch / 无 ES module）
   * ------------------------------------------------------------------ */
  function loadScript(src, getGlobal) {
    var existing = null;
    try { existing = getGlobal(); } catch (e) { existing = null; }
    if (existing) return Promise.resolve(existing);
    if (scripts[src]) return scripts[src];
    scripts[src] = new Promise(function (resolve, reject) {
      var s = doc.createElement('script');
      s.src = src;
      s.async = false;
      s.setAttribute('data-bank-script', src);
      s.onload = function () {
        var g = null;
        try { g = getGlobal(); } catch (e) { g = null; }
        if (g) { resolve(g); return; }
        try { if (s.parentNode) s.parentNode.removeChild(s); } catch (e2) {}
        delete scripts[src];
        reject(new Error('数据脚本已加载但缺少预期内容：' + src));
      };
      s.onerror = function () {
        try { if (s.parentNode) s.parentNode.removeChild(s); } catch (e2) {}
        delete scripts[src];
        reject(new Error('无法加载数据脚本：' + src));
      };
      doc.head.appendChild(s);
    });
    return scripts[src];
  }
  function getManifest() {
    if (win.GEWU_BANK_MANIFEST) return Promise.resolve(win.GEWU_BANK_MANIFEST);
    if (!state.manifestPromise) {
      state.manifestPromise = loadScript(MANIFEST_SRC, function () { return win.GEWU_BANK_MANIFEST; })
        .catch(function (err) { state.manifestPromise = null; throw err; });
    }
    return state.manifestPromise;
  }
  function getMap() {
    if (win.GEWU_CHINA_MAP) return Promise.resolve(win.GEWU_CHINA_MAP);
    if (!state.mapPromise) {
      state.mapPromise = loadScript(MAP_SRC, function () { return win.GEWU_CHINA_MAP; })
        .catch(function (err) { state.mapPromise = null; throw err; });
    }
    return state.mapPromise;
  }
  function getShard(id) {
    var cached = win.GEWU_BANK_PAPERS && win.GEWU_BANK_PAPERS[id];
    if (cached) return Promise.resolve(cached);
    if (!state.shardPromises[id]) {
      state.shardPromises[id] = loadScript(SHARD_BASE + id + '.js', function () {
        return win.GEWU_BANK_PAPERS && win.GEWU_BANK_PAPERS[id];
      }).catch(function (err) { delete state.shardPromises[id]; throw err; });
    }
    return state.shardPromises[id];
  }
  function getVerification() {
    return loadScript(VERIFY_SRC, function () { return win.GEWU_BANK_VERIFICATION; });
  }
  function getMocks() {
    return loadScript(MOCK_SRC, function () { return win.GEWU_BANK_MOCKS; });
  }
  function getFlaws() {
    return loadScript(FLAW_SRC, function () { return win.GEWU_BANK_FLAWS; });
  }

  /* ------------------------------------------------------------------ *
   * 路由与视图切换
   * ------------------------------------------------------------------ */
  function parseYear(s) {
    if (!s || !/^\d{4}$/.test(String(s))) return null;
    return parseInt(s, 10);
  }
  function routeToView(parts) {
    parts = parts || [];
    if (!parts.length) return { name: 'overview', params: {} };
    var head = parts[0], second = parts[1], third = parts[2];
    if (head === 'province' && second) return { name: 'province', params: { pid: second, year: parseYear(third) } };
    if (head === 'national') return { name: 'national', params: { year: parseYear(second) } };
    if (head === 'year') return { name: 'year', params: { year: parseYear(second) } };
    if (head === 'paper' && second && /^P\d{3}$/.test(second)) return { name: 'paper', params: { id: second } };
    if (head === 'topic' && second && /^T\d{2}$/.test(second)) return { name: 'topic', params: { tid: second } };
    if (head === 'mock') return { name: 'mock', params: {} };
    if (head === 'flaws') return { name: 'flaws', params: { tid: /^T\d{2}$/.test(second || '') ? second : null } };
    if (head === 'verify') return { name: 'verify', params: {} };
    return { name: 'notFound', params: { path: parts.join('/') } };
  }
  function loadingHtml(view) {
    var text = '正在加载真题库索引…';
    if (view && view.name === 'paper') text = '正在加载试卷 ' + (view.params.id || '') + ' …';
    else if (view && view.name === 'mock') text = '正在加载精选模考清单…';
    else if (view && view.name === 'flaws') text = '正在加载错题库…';
    else if (view && view.name === 'verify') text = '正在加载卷级核验记录…';
    return '<div class="bank-page" data-bank-view="loading"><div class="bank-panel bank-loading" role="status">' +
      '<span class="bank-loading-dot" aria-hidden="true"></span><div><b>' + esc(text) + '</b>' +
      '<span>首次进入仅加载题库索引，试卷与配图按需载入</span></div></div></div>';
  }
  function setView(app, name, html, title) {
    state.viewName = name;
    if (name !== 'paper') state.paper = null;
    app.innerHTML = html;
    doc.title = (title ? title + '｜' : '') + '近十年真题库 · 格物';
  }
  function notFoundHtml(m, msg) {
    return '<div class="bank-page" data-bank-view="notFound">' +
      '<nav class="bank-crumb" aria-label="面包屑"><a href="#/bank">真题库</a><span class="bank-crumb-sep" aria-hidden="true">/</span><span aria-current="page">未找到</span></nav>' +
      '<div class="bank-panel bank-empty bank-notfound"><h1 class="bank-title">没有找到这个页面</h1><p>' + esc(msg || '链接可能已失效，或参数有误。') + '</p>' +
      '<p><a class="btn btn-primary" href="#/bank">返回真题库总览</a></p></div></div>';
  }
  function showError(app, err) {
    state.viewName = 'error';
    state.paper = null;
    var msg = err && err.message ? err.message : String(err || '未知错误');
    app.innerHTML = '<div class="bank-page" data-bank-view="error"><div class="bank-panel bank-error" role="alert">' +
      '<h1 class="bank-title">题库数据加载失败</h1><p>' + esc(msg) + '</p>' +
      '<p class="bank-meta">请检查 data/bank 目录是否完整。如果是 file:// 离线打开，请确认整个文件夹已完整解压；重新加载不会丢失已加载的数据。</p>' +
      '<button type="button" class="btn btn-primary" data-bank-action="bank-retry">' + icon('rotate', 15) + '<span>重新加载</span></button></div></div>';
    doc.title = '加载失败｜近十年真题库 · 格物';
  }

  /* ------------------------------------------------------------------ *
   * 公共片段
   * ------------------------------------------------------------------ */
  function crumbHtml(items) {
    var out = '<nav class="bank-crumb" aria-label="面包屑">';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (i) out += '<span class="bank-crumb-sep" aria-hidden="true">/</span>';
      if (it.href) out += '<a href="' + esc(it.href) + '">' + esc(it.label) + '</a>';
      else out += '<span aria-current="page">' + esc(it.label) + '</span>';
    }
    return out + '</nav>';
  }
  function verificationChip(v) {
    v = v || { status: 'unverified' };
    var s = v.status === 'multi-source' ? 'is-ok' : v.status === 'partial' ? 'is-warn' : 'is-unverified';
    var ic = v.status === 'multi-source' ? 'checkCircle' : v.status === 'partial' ? 'alert' : 'clock';
    return '<span class="bank-verify-chip ' + s + '">' + icon(ic, 13) + '<span>' + esc(v.label || statusLabel(v.status)) + '</span></span>';
  }
  function kindBadge(kind) {
    return '<span class="bank-kind-badge is-' + esc(kind) + '">' + esc(kindLabel(kind)) + '</span>';
  }
  function topicList(m) {
    var map = {};
    (m.topics || []).forEach(function (t) { map[t.id] = t; });
    return map;
  }
  function moduleList(m) {
    var map = {};
    (m.modules || []).forEach(function (mod) { map[mod.id] = mod; });
    return map;
  }
  function topicOf(m, tid) {
    var list = m.topics || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === tid) return list[i];
    return null;
  }
  function noticeEntries(m) {
    var n = m.notices || {};
    return [
      { key: 'coverage', title: '覆盖与题源', text: n.coverage },
      { key: 'analysis', title: '答案与解析', text: [n.analysis, n.answer].filter(Boolean).join(' ') },
      { key: 'verification', title: '卷级来源核验', text: n.verification },
      { key: 'flaws', title: '命题瑕疵与错题库', text: n.flaws },
      { key: 'mock', title: '精选模考清单', text: n.mock }
    ].filter(function (x) { return !!x.text; });
  }
  function noticesHtml(m) {
    var list = noticeEntries(m);
    if (!list.length) return '';
    return '<details class="bank-panel bank-notices"><summary>' + icon('info', 16) + '<span>数据口径与局限说明</span></summary><div class="bank-notice-list">' +
      list.map(function (it) { return '<section class="bank-notice-item"><h3>' + esc(it.title) + '</h3><p>' + esc(it.text) + '</p></section>'; }).join('') +
      '</div></details>';
  }
  function paperCardHtml(p, m) {
    var tl = topicList(m);
    var chips = (p.topicIds || []).slice(0, 3).map(function (tid) {
      var t = tl[tid];
      return t ? '<span class="bank-topic-pill">' + esc(t.id) + ' ' + esc(t.mapTitle || t.title) + '</span>' : '';
    }).join('');
    var more = (p.topicIds || []).length > 3 ? '<span class="bank-topic-more">+' + ((p.topicIds || []).length - 3) + ' 考点</span>' : '';
    var flawBadge = '';
    if (p.flaws && p.flaws.total) {
      flawBadge = '<span class="bank-flaw-mini is-' + (p.flaws.confirmed ? 'confirmed' : 'suspected') + '">' + icon('alert', 12) + '<span>命题瑕疵 ' + p.flaws.total + '</span></span>';
    }
    return '<a class="bank-paper-card" href="#/bank/paper/' + esc(p.id) + '" data-paper-id="' + esc(p.id) + '" aria-label="打开 ' + esc(p.title) + '，' + p.questionCount + ' 题">' +
      '<div class="bank-paper-card-top"><span class="bank-paper-year">' + esc(p.year) + '</span>' + kindBadge(p.kind) + verificationChip(p.verification) + flawBadge + '</div>' +
      '<h3 class="bank-paper-card-title">' + esc(p.title) + '</h3>' +
      '<p class="bank-paper-card-sub">' + esc(p.regionDisplay || p.region) + (p.kind === 'joint' ? ' · 关联 ' + esc((p.provinceNames || []).join('、')) : '') + '</p>' +
      '<div class="bank-paper-card-stats"><span><b>' + p.questionCount + '</b> 题</span><span>选择 ' + p.choiceCount + '</span><span>综合/填空 ' + p.bigCount + '</span>' + (p.figureQuestionCount ? '<span>带图 ' + p.figureQuestionCount + '</span>' : '') + '</div>' +
      '<div class="bank-paper-card-topics">' + chips + more + '</div>' +
      '<span class="bank-paper-go">查看试卷与解析 <span aria-hidden="true">→</span></span>' +
      '</a>';
  }
  function paperGridHtml(papers, m) {
    if (!papers.length) return '';
    return '<div class="bank-paper-grid">' + papers.map(function (p) { return paperCardHtml(p, m); }).join('') + '</div>';
  }
  function chipLink(label, href, active, count) {
    return '<a class="bank-chip' + (active ? ' is-active' : '') + '" href="' + esc(href) + '"' + (active ? ' aria-current="true"' : '') + '>' + esc(label) + (count != null ? ' <span class="count">' + esc(count) + '</span>' : '') + '</a>';
  }
  function sortPapers(papers) {
    return papers.slice().sort(function (a, b) {
      if (b.year !== a.year) return b.year - a.year;
      var order = { national: 0, joint: 1, province: 2 };
      var ka = order[a.kind] == null ? 3 : order[a.kind], kb = order[b.kind] == null ? 3 : order[b.kind];
      if (ka !== kb) return ka - kb;
      return String(a.id).localeCompare(String(b.id));
    });
  }

  /* ------------------------------------------------------------------ *
   * 总览：地图 + 年份 + 省份 + 考点 + 入口
   * ------------------------------------------------------------------ */
  function mapSvgHtml(m, geo) {
    if (!geo || !Array.isArray(geo.provinces)) return '<div class="bank-empty">地图数据暂不可用。</div>';
    var pmap = {};
    (m.provinces || []).forEach(function (p) { pmap[p.id] = p; });
    var body = '';
    geo.provinces.forEach(function (g) {
      if (g.kind === 'inset') {
        body += '<g class="bank-map-inset" aria-hidden="true"><path d="' + esc(g.path) + '"/></g>';
        return;
      }
      var info = pmap[g.id];
      var has = !!(info && info.paperCount > 0);
      var pos = g.label || g.center || [0, 0];
      var tip = g.name + (has ? ' · ' + info.paperCount + ' 套 · ' + info.questionCount + ' 题' : ' · 待收录（点击查看说明）');
      body += '<a class="bank-map-region ' + (has ? 'is-covered' : 'is-empty') + '" href="#/bank/province/' + esc(g.id) + '" data-bank-province="' + esc(g.id) + '" aria-label="' + esc(tip) + '">' +
        '<title>' + esc(tip) + '</title><path d="' + esc(g.path) + '"/><text x="' + pos[0] + '" y="' + pos[1] + '">' + esc(g.short || g.name) + '</text></a>';
    });
    var inset = geo.inset || {};
    var ib = inset.box || [764, 462, 218, 282];
    return '<svg class="bank-map-svg" viewBox="0 0 ' + (geo.width || 1000) + ' ' + (geo.height || 760) + '" role="group" aria-label="中国地图：点击省份进入其真题试卷">' +
      '<rect class="bank-map-inset-frame" x="' + ib[0] + '" y="' + ib[1] + '" width="' + ib[2] + '" height="' + ib[3] + '" rx="10"/>' +
      '<text class="bank-map-inset-label" x="' + (ib[0] + 10) + '" y="' + (ib[1] + 19) + '">南海诸岛</text>' +
      body + '</svg>';
  }
  function overviewHtml(m, geo) {
    var cov = m.coverage || {};
    var vsum = m.verification || {};
    var flaws = m.flaws || {};
    var inBank = flaws.inBank || {};
    var external = flaws.external || {};
    var missing = (m.provinces || []).filter(function (p) { return !p.paperCount; });
    var yearsDesc = (m.yearsInfo || []).slice().sort(function (a, b) { return b.year - a.year; });
    var provs = (m.provinces || []).slice().sort(function (a, b) {
      var ha = a.paperCount > 0 ? 1 : 0, hb = b.paperCount > 0 ? 1 : 0;
      if (hb !== ha) return hb - ha;
      if (b.questionCount !== a.questionCount) return b.questionCount - a.questionCount;
      return String(a.id).localeCompare(String(b.id));
    });
    var provTiles = provs.map(function (p) {
      var has = p.paperCount > 0;
      var yr = (p.years || []).length ? (p.years.length > 1 ? p.years[0] + '–' + p.years[p.years.length - 1] : String(p.years[0])) : '';
      return '<a class="bank-province-tile' + (has ? '' : ' is-empty') + '" href="#/bank/province/' + esc(p.id) + '" data-province-id="' + esc(p.id) + '">' +
        '<span class="bank-province-name">' + esc(p.short) + '</span>' +
        '<span class="bank-province-count">' + (has ? p.paperCount + ' 套' : '待收录') + '</span>' +
        '<span class="bank-province-sub">' + (has ? p.questionCount + ' 题' + (yr ? ' · ' + yr : '') : '暂未收录') + '</span></a>';
    }).join('');
    var yearsHtml = yearsDesc.map(function (yi) {
      return '<a class="bank-year-card" href="#/bank/year/' + yi.year + '"><b>' + yi.year + '</b><span>' + yi.paperCount + ' 套 · ' + fmt(yi.questionCount) + ' 题</span></a>';
    }).join('');
    var missingHtml = missing.map(function (p) {
      return '<a class="bank-missing-chip" href="#/bank/province/' + esc(p.id) + '">' + esc(p.short) + ' <small>待收录</small></a>';
    }).join('');
    var mods = (m.modules || []).slice().sort(function (a, b) { return a.order - b.order; });
    var byMod = {};
    (m.topics || []).forEach(function (t) { (byMod[t.moduleId] = byMod[t.moduleId] || []).push(t); });
    var moduleHtml = mods.map(function (mod) {
      var ts = (byMod[mod.id] || []).sort(function (a, b) { return a.order - b.order; });
      return '<section class="bank-module-card" style="--mc:' + esc(mod.color) + ';--mt:' + esc(mod.tint) + '">' +
        '<header class="bank-module-head"><div><span class="bank-module-code">' + esc(mod.id) + '</span><h3>' + esc(mod.title) + '</h3></div><span class="bank-module-count">' + ts.length + ' 个考点</span></header>' +
        '<div class="bank-topic-links">' + ts.map(function (t) {
          return '<a class="bank-topic-link" href="#/bank/topic/' + esc(t.id) + '"><span class="bank-topic-code">' + esc(t.id) + '</span><span class="bank-topic-name">' + esc(t.mapTitle || t.title) + '</span><span class="bank-topic-count">' + t.questionCount + ' 题</span></a>';
        }).join('') + '</div></section>';
    }).join('');

    var heroStats = [
      { b: fmt(cov.paperCount || 0), label: '套试卷', sub: '2017—2026 · 全国卷 ' + (cov.nationalPaperCount || 0) + ' / 地方卷 ' + (cov.provincePaperCount || 0) + ' / 联合卷 ' + (cov.jointPaperCount || 0) },
      { b: fmt(cov.questionCount || 0), label: '道真题', sub: '选择 ' + fmt(cov.choiceCount || 0) + ' · 综合/填空/实验 ' + fmt(cov.bigCount || 0) },
      { b: String(cov.coveredProvinceCount || 0) + '/' + String(cov.totalProvinceCount || 0), label: '省级行政区', sub: '覆盖 29 个；待收录 ' + missing.length + ' 个' },
      { b: String((m.topics || []).length), label: '个考点', sub: (m.modules || []).length + ' 大模块 · 每题都有解析' },
      { b: String(vsum.verifiedPapers || 0) + '/' + String(vsum.totalPapers || cov.paperCount || 0), label: '卷级多源核验', sub: '其余 ' + (vsum.unverifiedPapers || 0) + ' 套来源待核验' },
      { b: fmt(cov.figureFileCount || 0), label: '个配图文件', sub: cov.figureQuestionCount + ' 道题带图 · 按需懒加载' }
    ].map(function (s) {
      return '<div class="bank-stat"><b>' + s.b + '</b><span>' + esc(s.label) + '</span><small>' + esc(s.sub) + '</small></div>';
    }).join('');

    return '<div class="bank-page" data-bank-view="overview">' +
      '<section class="bank-hero bank-overview-hero">' +
        '<div class="bank-hero-copy">' +
          '<span class="bank-kicker">GEWU · EXAM ARCHIVE · 2017—2026</span>' +
          '<h1>近十年高考物理真题库</h1>' +
          '<p class="bank-lead">在地图上找到你的省份，再按年份筛选试卷与题目；每道题都配参考答案与详细解析。卷级来源多源互证、命题瑕疵单独标记——把十年真题，放进一张可检索的地图里。</p>' +
          '<div class="bank-hero-actions">' +
            '<button type="button" class="btn btn-primary" data-bank-action="bank-scroll" data-target="bank-map-section">' + icon('map', 16) + '<span>地图找题</span></button>' +
            '<a class="btn btn-ghost" href="#/bank/year/2026">' + icon('clock', 15) + '<span>按年份检索</span></a>' +
            '<a class="btn btn-ghost" href="#/bank/flaws">' + icon('alert', 15) + '<span>错题库</span></a>' +
            '<a class="btn btn-ghost" href="#/bank/verify">' + icon('checkCircle', 15) + '<span>核验与来源</span></a>' +
          '</div>' +
          '<div class="bank-hero-tags"><span>' + icon('layers', 13) + ' 6 大模块 · 30 考点</span><span>' + icon('book', 13) + ' 全国卷单独入口</span><span>' + icon('compass', 13) + ' 联合卷关联多省</span><span>' + icon('checkCircle', 13) + ' 纯静态 · 离线可用</span></div>' +
        '</div>' +
        '<div class="bank-orbit" aria-hidden="true"><span class="bank-orbit-ring r1"></span><span class="bank-orbit-ring r2"></span><span class="bank-orbit-ring r3"></span><span class="bank-orbit-core">格物</span><span class="bank-orbit-tag t1">2017</span><span class="bank-orbit-tag t2">2026</span><span class="bank-orbit-tag t3">119 套</span></div>' +
      '</section>' +
      '<section class="bank-stats" aria-label="题库概览">' + heroStats + '</section>' +
      '<section class="bank-section bank-map-section" id="bank-map-section" aria-labelledby="bank-map-heading">' +
        '<div class="bank-section-head"><div><span class="bank-kicker">MAP SEARCH</span><h2 class="bank-section-title" id="bank-map-heading">按中国地图找真题</h2><p class="bank-section-desc">点击任意省份：有收录的直接进入省份页，再按年份筛选试卷与题目；暂未收录的省份会说明情况。全国卷不归入任何省份，请走右侧全国卷入口。</p></div></div>' +
        '<div class="bank-map-layout">' +
          '<div class="bank-map-panel">' +
            '<div class="bank-map-legend"><span class="bank-legend-item"><i class="bank-legend-dot is-covered"></i>已收录（' + (cov.coveredProvinceCount || 0) + ' 个）</span><span class="bank-legend-item"><i class="bank-legend-dot is-empty"></i>待收录（' + missing.length + ' 个）</span><span class="bank-legend-item"><i class="bank-legend-dot is-inset"></i>南海诸岛（插图，不参与筛选）</span></div>' +
            '<p class="bank-map-scroll-hint">' + icon('hand', 13) + ' 左右滑动地图查看完整版图；也可以使用下方的省份卡片。</p>' +
            '<div class="bank-map"><div class="bank-map-scroll">' + mapSvgHtml(m, geo) + '</div></div>' +
            '<p class="bank-footnote">地图仅用于学习检索示意：边界数据来自阿里云 DataV.GeoAtlas（获取于 2026-12-28），非自然资源部标准地图；正式出版或公开使用请以标准地图为准。' + (missing.length ? ' 待收录：' + esc(missing.map(function (p) { return p.short; }).join('、')) + '。' : '') + '</p>' +
          '</div>' +
          '<aside class="bank-map-side">' +
            '<section class="bank-panel bank-year-panel"><div class="bank-side-head"><h3>按年份检索</h3><span class="bank-meta">2017—2026</span></div><p class="bank-meta">选择年份，查看当年全部地区试卷。</p><div class="bank-year-grid">' + yearsHtml + '</div></section>' +
            '<section class="bank-panel bank-national-panel"><div class="bank-side-head"><h3>全国卷入口</h3><span class="bank-num">' + (cov.nationalPaperCount || 0) + ' 套</span></div><p class="bank-meta">全国卷独立列出、不强行归省；适用于哪些省份以当年考试安排为准。</p><div class="bank-actions-row"><a class="btn btn-primary" href="#/bank/national">进入全国卷 ' + icon('arrowRight', 14) + '</a></div></section>' +
            (missing.length ? '<section class="bank-panel"><div class="bank-side-head"><h3>待收录省份</h3><span class="bank-num">' + missing.length + ' 个</span></div><div class="bank-missing-list">' + missingHtml + '</div><p class="bank-meta">暂未找到 2017—2026 该省独立或联合卷的公开归档记录；欢迎提供线索。</p></section>' : '') +
          '</aside>' +
        '</div>' +
      '</section>' +
      '<section class="bank-section" id="bank-provinces" aria-labelledby="bank-provinces-heading">' +
        '<div class="bank-section-head"><div><span class="bank-kicker">PROVINCES</span><h2 class="bank-section-title" id="bank-provinces-heading">按省份浏览</h2><p class="bank-section-desc">34 个省级行政区全部列出，按收录题量排序；联合卷同时出现在各关联省份页。点击省份进入试卷列表。</p></div></div>' +
        '<div class="bank-province-grid">' + provTiles + '</div>' +
      '</section>' +
      '<section class="bank-section" id="bank-topics" aria-labelledby="bank-topics-heading">' +
        '<div class="bank-section-head"><div><span class="bank-kicker">30 TOPICS</span><h2 class="bank-section-title" id="bank-topics-heading">按 30 个考点速查</h2><p class="bank-section-desc">沿用旧版 30 考点体系；每道真题按归档章节/考点映射到唯一主考点，可继续使用原有的思维导图与知识梳理。</p></div><a class="btn btn-ghost bank-section-link" href="#/bank/flaws">查看考点瑕疵统计 ' + icon('arrowRight', 14) + '</a></div>' +
        '<div class="bank-module-grid">' + moduleHtml + '</div>' +
      '</section>' +
      '<section class="bank-section" aria-labelledby="bank-more-heading">' +
        '<div class="bank-section-head"><div><span class="bank-kicker">MORE</span><h2 class="bank-section-title" id="bank-more-heading">模考 · 错题库 · 核验</h2><p class="bank-section-desc">模考只提供清单；错题库是命题瑕疵库，不是个人错题本；核验只到卷级与抽检，不等同官方认证。</p></div></div>' +
        '<div class="bank-feature-grid">' +
          '<a class="bank-card bank-feature-card is-mock" href="#/bank/mock"><span class="bank-feature-ico">' + icon('book', 20) + '</span><span class="bank-feature-kicker">MOCK EXAMS</span><h3>精选优秀模考</h3><p>名校联考与地市统考清单，标明届别、省份与公开来源。共 ' + ((m.mocks && m.mocks.count) || 0) + ' 套。</p><div class="bank-feature-meta"><span class="bank-chip is-warn">仅清单级核验</span><span class="bank-chip">题目未录入</span><span class="bank-chip">不可在线作答</span></div><span class="bank-feature-go">查看模考清单 →</span></a>' +
          '<a class="bank-card bank-feature-card is-flaws" href="#/bank/flaws"><span class="bank-feature-ico">' + icon('alert', 20) + '</span><span class="bank-feature-kicker">FLAW LIBRARY</span><h3>错题库 · 命题瑕疵</h3><p>有公开证据的命题瑕疵与未证实争议。库内 ' + (inBank.total || 0) + ' 条（已确认 ' + (inBank.confirmed || 0) + ' / 疑似 ' + (inBank.suspected || 0) + '），库外线索 ' + (external.total || 0) + ' 条；按 30 考点统计。</p><div class="bank-feature-meta"><span class="bank-chip is-bad">已确认 ' + (inBank.confirmed || 0) + '</span><span class="bank-chip is-warn">疑似 ' + (inBank.suspected || 0) + '</span><span class="bank-chip">库外线索 ' + (external.total || 0) + '</span></div><span class="bank-feature-go">进入错题库 →</span></a>' +
          '<a class="bank-card bank-feature-card is-verify" href="#/bank/verify"><span class="bank-feature-ico">' + icon('checkCircle', 20) + '</span><span class="bank-feature-kicker">VERIFICATION</span><h3>卷级来源核验</h3><p>每套已核验试卷至少 2 个独立公开来源；共 ' + (vsum.verifiedPapers || 0) + ' 套已核验，' + (vsum.unverifiedPapers || 0) + ' 套来源待核验。来源均为第三方公开网页。</p><div class="bank-feature-meta"><span class="bank-chip is-ok">多源核验 ' + (vsum.verifiedPapers || 0) + '</span><span class="bank-chip">待核验 ' + (vsum.unverifiedPapers || 0) + '</span><span class="bank-chip">抽检 15/15 一致</span></div><span class="bank-feature-go">查看核验记录 →</span></a>' +
        '</div>' +
      '</section>' +
      '<section class="bank-section">' + noticesHtml(m) + '</section>' +
      '<div class="bank-page-end"><a class="btn btn-ghost" href="#/topics">' + icon('arrowLeft', 14) + '<span>回到旧版 30 考点与思维导图</span></a></div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------ *
   * 省份 / 全国卷 / 年份
   * ------------------------------------------------------------------ */
  function renderProvince(view, m, seq, app) {
    var pid = view.params.pid;
    var prov = null;
    (m.provinces || []).forEach(function (p) { if (p.id === pid) prov = p; });
    if (!prov) { setView(app, 'notFound', notFoundHtml(m, '未找到该省份。'), '未找到页面'); return; }
    var year = view.params.year;
    if (year && (m.years || []).indexOf(year) < 0) year = null;
    var all = sortPapers((m.papers || []).filter(function (p) { return (p.provinceIds || []).indexOf(pid) >= 0; }));
    var own = all.filter(function (p) { return p.kind !== 'joint'; });
    var joint = all.filter(function (p) { return p.kind === 'joint'; });
    var shownOwn = year ? own.filter(function (p) { return p.year === year; }) : own;
    var shownJoint = year ? joint.filter(function (p) { return p.year === year; }) : joint;
    var has = prov.paperCount > 0;
    var chips = chipLink('全部年份', '#/bank/province/' + pid, !year, all.length) +
      (prov.years || []).slice().sort(function (a, b) { return b - a; }).map(function (y) {
        return chipLink(String(y), '#/bank/province/' + pid + '/' + y, year === y, all.filter(function (p) { return p.year === y; }).length);
      }).join('');
    var body = '';
    if (!all.length) {
      body = '<div class="bank-empty bank-empty-rich"><b>' + esc(prov.name) + ' 暂未收录 2017—2026 年高考物理真题</b>' +
        '<p>当前题库覆盖 ' + (m.coverage.coveredProvinceCount || 0) + '/' + (m.coverage.totalProvinceCount || 0) + ' 个省级行政区。' + esc(prov.name) + '暂无独立卷或联合卷的公开归档记录，因此没有强行放入其他省份的试卷。</p>' +
        '<p>你可以先浏览 <a href="#/bank/national">全国卷</a>，或在 <a href="#/bank">中国地图</a> 上选择已收录省份。</p></div>';
    } else if (year && !shownOwn.length && !shownJoint.length) {
      body = '<div class="bank-empty bank-empty-rich"><b>' + esc(prov.short) + '在 ' + year + ' 年没有收录的试卷</b><p>该省收录年份为：' + esc((prov.years || []).join('、')) + '。请切换年份，或查看 <a href="#/bank/province/' + esc(pid) + '">全部年份</a>。</p></div>';
    } else {
      if (shownOwn.length) {
        body += '<section class="bank-result-group"><div class="bank-group-head"><h2 class="bank-group-title">本省试卷 <span class="bank-group-count">' + shownOwn.length + ' 套</span></h2><span class="bank-meta">按年份从新到旧排列</span></div>' + paperGridHtml(shownOwn, m) + '</section>';
      }
      if (shownJoint.length) {
        body += '<section class="bank-result-group"><div class="bank-group-head"><h2 class="bank-group-title">联合卷 <span class="bank-group-count">' + shownJoint.length + ' 套</span></h2><span class="bank-meta">多省共用同一套卷，同时关联 ' + esc(prov.short) + '</span></div>' + paperGridHtml(shownJoint, m) + '</section>';
      }
    }
    var title = prov.name + (year ? ' ' + year + ' 年' : '') + '高考物理真题';
    var html = '<div class="bank-page" data-bank-view="province" data-bank-pid="' + esc(pid) + '">' +
      crumbHtml([{ label: '真题库', href: '#/bank' }, { label: prov.name }].concat(year ? [{ label: year + ' 年' }] : [])) +
      '<section class="bank-hero bank-subpage-hero">' +
        '<div class="bank-hero-copy"><span class="bank-kicker">PROVINCE · ' + esc(prov.region || prov.name) + '</span><h1>' + esc(prov.name) + ' · 高考物理真题</h1>' +
          '<p class="bank-lead">' + (has ? '已收录 <b>' + prov.paperCount + ' 套</b>试卷、<b>' + prov.questionCount + ' 题</b>' + (prov.ownPaperCount ? '（本省卷 ' + prov.ownPaperCount + ' 套' : (prov.jointPaperCount ? '（联合卷 ' + prov.jointPaperCount + ' 套' : '')) + (prov.ownPaperCount && prov.jointPaperCount ? '，联合卷 ' + prov.jointPaperCount + ' 套' : '') + (prov.ownPaperCount || prov.jointPaperCount ? '）' : '') + '。先选年份，再进入试卷作答；每题均有参考答案与详细解析。' : '该省级行政区暂未收录 2017—2026 年高考物理真题。') + '</p>' +
          '<div class="bank-hero-tags">' + (has ? (prov.years || []).slice().sort(function (a, b) { return b - a; }).map(function (y) { return '<span>' + y + ' 年</span>'; }).join('') : '<span>待收录</span>') + '</div>' +
          '<div class="bank-hero-actions"><a class="btn btn-ghost" href="#/bank">' + icon('map', 15) + '<span>返回地图</span></a><a class="btn btn-ghost" href="#/bank/year/' + (year || new Date().getFullYear()) + '">按年份看全国</a></div>' +
        '</div>' +
      '</section>' +
      '<div class="bank-filter-block"><div class="bank-filter-label">年份筛选</div><div class="bank-filter-row" role="group" aria-label="按年份筛选">' + chips + '</div></div>' +
      body +
      '<div class="bank-page-end"><a class="btn btn-ghost" href="#/bank">' + icon('arrowLeft', 14) + '<span>返回真题库地图</span></a></div>' +
      '</div>';
    setView(app, 'province', html, title);
  }

  function renderNational(view, m, seq, app) {
    var year = view.params.year;
    if (year && (m.years || []).indexOf(year) < 0) year = null;
    var all = sortPapers((m.papers || []).filter(function (p) { return p.kind === 'national'; }));
    var shown = year ? all.filter(function (p) { return p.year === year; }) : all;
    var years = (m.yearsInfo || []).slice().sort(function (a, b) { return b.year - a.year; });
    var chips = chipLink('全部年份', '#/bank/national', !year, all.length) +
      years.map(function (yi) {
        var cnt = all.filter(function (p) { return p.year === yi.year; }).length;
        return cnt ? chipLink(String(yi.year), '#/bank/national/' + yi.year, year === yi.year, cnt) : '';
      }).join('');
    var title = year ? year + ' 年全国卷物理真题' : '全国卷物理真题';
    var html = '<div class="bank-page" data-bank-view="national">' +
      crumbHtml([{ label: '真题库', href: '#/bank' }, { label: '全国卷' }].concat(year ? [{ label: year + ' 年' }] : [])) +
      '<section class="bank-hero bank-subpage-hero"><div class="bank-hero-copy"><span class="bank-kicker">NATIONAL PAPERS</span><h1>全国卷 · 高考物理真题</h1>' +
        '<p class="bank-lead">全国卷单独列出，不归入任何省份；共 <b>' + all.length + ' 套</b>、<b>' + all.reduce(function (n, p) { return n + p.questionCount; }, 0) + ' 题</b>。全国卷适用于多个省份，具体以当年考试安排为准；联合卷请从 <a href="#/bank">地图</a> 进入对应省份或按年份查看。</p>' +
        '<div class="bank-hero-actions"><a class="btn btn-ghost" href="#/bank">' + icon('map', 15) + '<span>返回地图</span></a><a class="btn btn-ghost" href="#/bank/year/2026">按年份检索</a></div></div></section>' +
      '<div class="bank-filter-block"><div class="bank-filter-label">年份筛选</div><div class="bank-filter-row" role="group" aria-label="按年份筛选">' + chips + '</div></div>' +
      (shown.length ? paperGridHtml(shown, m) : '<div class="bank-empty bank-empty-rich"><b>' + year + ' 年暂未收录全国卷</b><p>请切换其他年份，或查看 <a href="#/bank/year/' + year + '">' + year + ' 年全部试卷</a>。</p></div>') +
      '<p class="bank-footnote">当前全国卷条目均来自公开归档；' + (m.coverage.verifiedPapers || 0) + ' 套已做卷级多源核验，其余标为“来源待核验”。<a href="#/bank/verify">查看核验记录 →</a></p>' +
      '<div class="bank-page-end"><a class="btn btn-ghost" href="#/bank">' + icon('arrowLeft', 14) + '<span>返回真题库地图</span></a></div></div>';
    setView(app, 'national', html, title);
  }

  function renderYear(view, m, seq, app) {
    var year = view.params.year;
    if (!year || (m.years || []).indexOf(year) < 0) { setView(app, 'notFound', notFoundHtml(m, '未找到该年份，当前收录 2017—2026 年。'), '未找到页面'); return; }
    var yi = null;
    (m.yearsInfo || []).forEach(function (x) { if (x.year === year) yi = x; });
    var all = (m.papers || []).filter(function (p) { return p.year === year; });
    var national = sortPapers(all.filter(function (p) { return p.kind === 'national'; }));
    var joint = sortPapers(all.filter(function (p) { return p.kind === 'joint'; }));
    var province = sortPapers(all.filter(function (p) { return p.kind !== 'national' && p.kind !== 'joint'; }));
    var years = (m.yearsInfo || []).slice().sort(function (a, b) { return b.year - a.year; });
    var chips = years.map(function (x) { return chipLink(String(x.year), '#/bank/year/' + x.year, year === x.year, x.paperCount); }).join('');
    var groups = '';
    if (national.length) groups += '<section class="bank-result-group"><div class="bank-group-head"><h2 class="bank-group-title">全国卷 <span class="bank-group-count">' + national.length + ' 套</span></h2><span class="bank-meta">不归入任何省份</span></div>' + paperGridHtml(national, m) + '</section>';
    if (joint.length) groups += '<section class="bank-result-group"><div class="bank-group-head"><h2 class="bank-group-title">联合卷 <span class="bank-group-count">' + joint.length + ' 套</span></h2><span class="bank-meta">多省共用，同时关联多个省份</span></div>' + paperGridHtml(joint, m) + '</section>';
    if (province.length) groups += '<section class="bank-result-group"><div class="bank-group-head"><h2 class="bank-group-title">地方卷 <span class="bank-group-count">' + province.length + ' 套</span></h2><span class="bank-meta">各省市自主命题</span></div>' + paperGridHtml(province, m) + '</section>';
    var html = '<div class="bank-page" data-bank-view="year" data-bank-year="' + year + '">' +
      crumbHtml([{ label: '真题库', href: '#/bank' }, { label: '年份检索' }, { label: year + ' 年' }]) +
      '<section class="bank-hero bank-subpage-hero"><div class="bank-hero-copy"><span class="bank-kicker">YEAR · 2017—2026</span><h1>' + year + ' 年高考物理真题</h1>' +
        '<p class="bank-lead">共 <b>' + (yi ? yi.paperCount : all.length) + ' 套</b>试卷、<b>' + (yi ? yi.questionCount : all.reduce(function (n, p) { return n + p.questionCount; }, 0)) + ' 题</b>' + (yi ? '（选择 ' + yi.choiceCount + ' · 综合/填空/实验 ' + yi.bigCount + '）' : '') + '。按全国卷、联合卷与地方卷分组；点击试卷可查看逐题解析并在线自测。</p>' +
        '<div class="bank-hero-actions"><a class="btn btn-ghost" href="#/bank">' + icon('map', 15) + '<span>返回地图</span></a><a class="btn btn-ghost" href="#/bank/national/' + year + '">只看全国卷</a></div></div></section>' +
      '<div class="bank-filter-block"><div class="bank-filter-label">切换年份</div><div class="bank-filter-row" role="group" aria-label="切换年份">' + chips + '</div></div>' +
      groups +
      '<div class="bank-page-end"><a class="btn btn-ghost" href="#/bank">' + icon('arrowLeft', 14) + '<span>返回真题库地图</span></a></div></div>';
    setView(app, 'year', html, year + ' 年高考物理真题');
  }

  /* ------------------------------------------------------------------ *
   * 考点页
   * ------------------------------------------------------------------ */
  function renderTopic(view, m, seq, app) {
    var tid = view.params.tid;
    var t = topicOf(m, tid);
    if (!t) { setView(app, 'notFound', notFoundHtml(m, '未找到该考点。'), '未找到页面'); return; }
    var mods = moduleList(m);
    var mod = mods[t.moduleId] || { color: '#0e5a86', tint: '#eef7fd', title: '' };
    var relatedPapers = sortPapers((m.papers || []).filter(function (p) { return (p.topicIds || []).indexOf(tid) >= 0; }));
    var fl = null;
    ((m.flaws && m.flaws.topics) || []).forEach(function (x) { if (x.id === tid) fl = x; });
    var rows = relatedPapers.map(function (p) {
      return '<a class="bank-topic-paper" href="#/bank/paper/' + esc(p.id) + '" data-paper-id="' + esc(p.id) + '">' +
        '<span class="bank-topic-paper-year">' + esc(p.year) + '</span><span class="bank-topic-paper-copy"><b>' + esc(p.title) + '</b><small>' + esc(p.regionDisplay || p.region) + ' · 本考点 ' + (p.topicCounts && p.topicCounts[tid] ? p.topicCounts[tid] : 1) + ' 题 · 全卷 ' + p.questionCount + ' 题</small></span>' + verificationChip(p.verification) + '<span class="bank-topic-paper-go" aria-hidden="true">→</span></a>';
    }).join('');
    var flawHtml = '';
    if (fl && (fl.total || fl.externalLeads)) {
      flawHtml = '<section class="bank-panel bank-topic-flaw"><div><span class="bank-kicker">FLAW ALERT</span><h3>本考点相关命题瑕疵</h3><p>库内瑕疵 <b>' + (fl.total || 0) + '</b> 条（已确认 ' + (fl.confirmed || 0) + ' / 疑似 ' + (fl.suspected || 0) + '），另有库外线索 <b>' + (fl.externalLeads || 0) + '</b> 条。' + (fl.externalLeads ? '库外线索不属于题库已收录题目，不参与统计。' : '') + '</p></div><a class="btn btn-ghost" href="#/bank/flaws/' + esc(tid) + '">查看本考点瑕疵与证据 ' + icon('arrowRight', 14) + '</a></section>';
    }
    var html = '<div class="bank-page" data-bank-view="topic" data-bank-topic="' + esc(tid) + '" style="--mc:' + esc(mod.color) + ';--mt:' + esc(mod.tint) + '">' +
      crumbHtml([{ label: '真题库', href: '#/bank' }, { label: '30 考点' }, { label: tid + ' ' + t.title }]) +
      '<section class="bank-hero bank-subpage-hero bank-topic-hero"><div class="bank-hero-copy"><span class="bank-kicker">TOPIC · ' + esc(mod.title || t.moduleId) + '</span><h1>' + esc(tid) + ' · ' + esc(t.title) + '</h1>' +
        '<p class="bank-lead">归档中对应考点：<b>' + esc(t.mapTitle || t.title) + '</b>（沿用旧版 30 考点映射）。本考点共 <b>' + t.questionCount + ' 题</b>，分布在 <b>' + t.paperCount + ' 套试卷</b>：选择 ' + t.choiceCount + ' 题、综合/填空/实验 ' + t.bigCount + ' 题。以下按试卷列出，进入试卷后可按原卷顺序作答。</p>' +
        '<div class="bank-hero-actions"><a class="btn btn-primary" href="#/bank/paper/' + (relatedPapers[0] ? esc(relatedPapers[0].id) : '') + '">' + icon('play', 15) + '<span>进入第一套相关试卷</span></a><a class="btn btn-ghost" href="#/bank">' + icon('map', 15) + '<span>返回地图</span></a><a class="btn btn-ghost" href="#/topic/' + esc(tid) + '/knowledge">旧版知识梳理</a></div></div></section>' +
      flawHtml +
      '<section class="bank-section"><div class="bank-section-head"><div><span class="bank-kicker">PAPERS</span><h2 class="bank-section-title">包含本考点的试卷</h2><p class="bank-section-desc">共 ' + relatedPapers.length + ' 套，按年份从新到旧排列；本考点题量按主考点映射统计。</p></div></div>' +
      (rows ? '<div class="bank-topic-paper-list">' + rows + '</div>' : '<div class="bank-empty">暂无包含本考点的试卷。</div>') + '</section>' +
      '<div class="bank-page-end"><a class="btn btn-ghost" href="#/bank">' + icon('arrowLeft', 14) + '<span>返回真题库地图</span></a></div></div>';
    setView(app, 'topic', html, tid + ' ' + t.title);
  }

  /* ------------------------------------------------------------------ *
   * 试卷页：按需加载分片 + 在线作答（内存态）
   * ------------------------------------------------------------------ */
  function renderPaper(view, m, seq, app) {
    var id = view.params.id;
    var meta = null;
    (m.papers || []).forEach(function (p) { if (p.id === id) meta = p; });
    if (!meta) { setView(app, 'notFound', notFoundHtml(m, '未找到该试卷。'), '未找到页面'); return; }
    app.innerHTML = loadingHtml({ name: 'paper', params: { id: id } });
    return getShard(id).then(function (paper) {
      if (seq !== state.seq) return;
      state.paper = {
        paperId: id,
        paper: paper,
        runtime: { selections: {}, submitted: {}, revealed: {} }
      };
      setView(app, 'paper', paperHtml(paper, m), paper.shortTitle || paper.title || id);
      updatePaperToolbar();
    });
  }
  function currentPaperRuntime() {
    return state.paper ? state.paper.runtime : { selections: {}, submitted: {}, revealed: {} };
  }
  function correctLetters(q) {
    var seen = {};
    return String(q.correctAnswer || '').toUpperCase().replace(/[^A-Z]/g, '').split('').filter(function (x) {
      if (seen[x]) return false;
      seen[x] = true;
      return true;
    }).sort();
  }
  function chosenLetters(q, selected) {
    var seen = {};
    return (selected || []).map(function (x) { return String(x).toUpperCase(); }).filter(function (x) {
      if (seen[x]) return false;
      seen[x] = true;
      return true;
    }).sort();
  }
  function judgeChoice(q, selected) {
    var correct = correctLetters(q);
    var chosen = chosenLetters(q, selected);
    if (!chosen.length) return 'wrong';
    if (chosen.join('') === correct.join('')) return 'correct';
    if (q.isMulti && chosen.every(function (l) { return correct.indexOf(l) >= 0; })) return 'partial';
    return 'wrong';
  }
  function flawShort(fl, external) {
    if (external || !fl) return '库外线索 · 未收录';
    if (fl.status === 'confirmed') return '已确认 · 权威多源/可复算（非官方勘误）';
    return '疑似 · 公开文献有讨论';
  }
  function verificationDetailHtml(paper) {
    var v = paper.verification || { status: 'unverified' };
    var s = v.status || 'unverified';
    var sample = v.sampleCheck || {};
    var sampleHtml = '';
    if (sample.checked && Array.isArray(sample.items) && sample.items.length) {
      var ok = sample.items.filter(function (it) { return it.consistent; }).length;
      sampleHtml = '<div class="bank-verify-sample"><b>答案抽检：' + ok + ' / ' + sample.items.length + ' 题与外部来源一致</b><ul>' + sample.items.map(function (it) {
        return '<li>归档题号 ' + esc(it.archiveNo || '') + ' ↔ 外部题号 ' + esc(it.externalNo || '') + '：归档 ' + esc(it.archiveAnswer || '') + ' / 外部 ' + esc(it.externalAnswer || '') + ' <span class="bank-verify-ok">' + (it.consistent ? '一致' : '不一致') + '</span>' + (it.mappingNote ? '（' + esc(it.mappingNote) + '）' : '') + (it.sourceUrl ? ' <a href="' + esc(safeUrl(it.sourceUrl)) + '" target="_blank" rel="noopener noreferrer">来源</a>' : '') + '</li>';
      }).join('') + '</ul></div>';
    }
    var sources = v.sources || [];
    var srcHtml = '';
    if (sources.length) {
      srcHtml = '<details class="bank-verify-sources"><summary>' + icon('book', 14) + '<span>查看 ' + sources.length + ' 个公开来源与核验证据</span></summary><ol>' + sources.map(function (src) {
        return '<li><a href="' + esc(safeUrl(src.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(src.title || src.site || src.url) + '</a>' +
          '<div class="bank-meta">' + esc([src.site, src.type, src.method, src.accessedAt].filter(Boolean).join(' · ')) + '</div>' +
          (src.evidence ? '<p>' + esc(src.evidence) + '</p>' : '') + '</li>';
      }).join('') + '</ol></details>';
    }
    var domains = (v.externalDomains || []).join('、');
    var sub = s === 'multi-source' ? (v.sourceCount || sources.length) + ' 个公开来源 · ' + (v.externalDomainCount || domains.split('、').filter(Boolean).length) + ' 个独立域名' + (domains ? '（' + domains + '）' : '') :
      s === 'partial' ? '部分核验：来源或答案可用性存在不确定' : '尚未完成多源核验：题目仅来自公开归档';
    return '<section class="bank-verify-panel is-' + esc(s) + '" aria-label="卷级来源核验">' +
      '<div class="bank-verify-head">' + verificationChip(v) + '<span class="bank-verify-sub">' + esc(sub) + '</span></div>' +
      (v.note ? '<p class="bank-verify-note">' + esc(v.note) + '</p>' : '') + sampleHtml + srcHtml +
      '<p class="bank-footnote">卷级核验 ≠ 逐题三源核对；来源均为第三方公开网页，未取得考试院官方原件。' + (s === 'unverified' ? '本卷建议结合原卷档案复核。' : '') + ' <a href="#/bank/verify">查看全部核验记录 →</a></p></section>';
  }
  function qFlagHtml(q) {
    if (!q.flaw) return '';
    var short = flawShort(q.flaw, false);
    return '<div class="bank-q-flag is-' + esc(q.flaw.status) + '" role="note">' + icon('alert', 16) + '<div><b>' + esc(short) + '</b>：' + esc(q.flaw.title || '') + ' <a href="#/bank/flaws/' + esc(q.topicId || '') + '">查看证据与说明 →</a></div></div>';
  }
  function optionsHtml(q, selected, submitted) {
    var ans = correctLetters(q);
    var chosen = chosenLetters(q, selected);
    var opts = (q.options || []).map(function (opt) {
      var label = opt.label;
      var isSel = chosen.indexOf(label) >= 0;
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
      return '<button type="button" class="' + cls + '" data-bank-action="bank-select" data-qid="' + esc(q.id) + '" data-label="' + esc(label) + '" aria-pressed="' + (isSel ? 'true' : 'false') + '"' + (submitted ? ' disabled' : '') + '><span class="option-letter">' + esc(label) + '</span><span class="option-content rich-content">' + opt.html + '</span></button>';
    }).join('');
    return '<div class="q-options' + (q.optionImages ? ' is-image-options' : '') + '" role="group" aria-label="选项">' + opts + '</div>' +
      '<div class="q-hint">' + icon('info', 13) + '<span>' + (q.isMulti ? '多选题：选出所有正确选项后提交；自测中漏选标为“漏选”，只有全部选对才判正确。' : '单选题：选出唯一正确选项后提交，提交后立即显示答案与解析。') + '</span></div>';
  }
  function analysisCardHtml(q) {
    var meta = q.analysisSupplemented ? '编者补写解析' : '公开归档解析';
    return '<div class="analysis-card"><div class="analysis-head"><span class="section-label">' + icon('lightbulb', 15) + '<span>详细解析</span></span><span class="analysis-meta">' + esc(meta) + '</span></div><div class="rich-content analysis-body">' + (q.analysisHtml || '<p>暂无解析。</p>') + '</div></div>';
  }
  function resultHtml(q, status, chosen) {
    var tone = status === 'correct' ? 'is-correct' : status === 'partial' ? 'is-partial' : 'is-wrong';
    var resultTitle = status === 'correct' ? '回答正确' : status === 'partial' ? '部分正确 · 多选漏选' : '回答有误';
    var resultIcon = status === 'correct' ? 'checkCircle' : status === 'partial' ? 'alert' : 'x';
    var detail = status === 'correct' ? '所选答案与正确答案完全一致。' : status === 'partial' ? '所选选项均正确，但还有正确选项没有选出；本次自测标为“漏选”，不计为答对。' : '所选答案与正确答案不一致，请对照解析订正。';
    return '<div class="result-panel ' + tone + '" tabindex="-1" role="status"><div class="result-main"><span class="result-icon">' + icon(resultIcon, 22) + '</span><div><div class="result-title">' + resultTitle + '</div><div class="result-desc">' + detail + '</div></div></div>' +
      '<div class="result-answers"><div class="result-answer"><span>你的答案</span><b class="ans-chip">' + esc(chosen.join('') || '—') + '</b></div><div class="result-answer"><span>标准答案</span><b class="ans-chip is-correct">' + esc(correctLetters(q).join('') || '—') + '</b></div><span class="result-type">' + esc(q.type || '') + '</span></div></div>';
  }
  function questionCardHtml(q, idx, paper, m) {
    var rt = currentPaperRuntime();
    var tl = topicList(m), ml = moduleList(m);
    var t = tl[q.topicId] || null;
    var mod = t ? ml[t.moduleId] : null;
    var color = mod ? mod.color : '#0e5a86';
    var tint = mod ? mod.tint : '#eef7fd';
    var submitted = !!(q.isChoice && rt.submitted[q.id]);
    var selected = rt.selections[q.id] || [];
    var revealed = !!(rt.revealed[q.id]);
    var status = submitted ? judgeChoice(q, selected) : null;
    var chosen = chosenLetters(q, selected);
    var isChoice = !!q.isChoice;
    var head = '<div class="q-head"><div class="q-head-tags"><span class="q-index">' + (isChoice ? '选择题' : '综合大题') + ' ' + pad2(idx + 1) + '</span><span class="q-type">' + esc(q.type || (isChoice ? '选择题' : '综合题')) + '</span>' + (q.score ? '<span class="q-score">' + esc(String(q.score)) + ' 分</span>' : '') + '<span class="q-diff">' + starsHtml(q.stars) + '<span>' + esc(q.difficulty || '') + '</span></span></div><span class="q-id" title="归档题号">归档 ' + esc(String(q.number)) + '</span></div>';
    var metaRow = '<div class="q-source-row bank-q-meta"><a class="bank-topic-tag" href="#/bank/topic/' + esc(q.topicId) + '" style="--mc:' + esc(color) + '">' + esc(q.topicId) + ' · ' + esc(t ? (t.mapTitle || t.title) : '考点') + '</a>' +
      (q.secondaryTopicId ? '<span class="bank-topic-tag is-soft">副考点 ' + esc(q.secondaryTopicId) + '</span>' : '') +
      (q.flaw ? '<a class="bank-flaw-badge is-' + esc(q.flaw.status) + '" href="#/bank/flaws/' + esc(q.topicId) + '">' + icon('alert', 12) + '<span>' + esc(flawShort(q.flaw, false)) + '</span></a>' : '') +
      '<span class="bank-q-source-text">' + esc(paper.shortTitle || paper.title) + '</span></div>';
    var start = '<article class="q-card card bank-q" id="bq-' + idx + '" data-bank-qid="' + esc(q.id) + '" data-bank-index="' + idx + '" tabindex="-1" style="--mc:' + esc(color) + ';--mt:' + esc(tint) + '">' +
      head + metaRow + qFlagHtml(q) + '<div class="q-stem rich-content">' + q.stemHtml + '</div>';
    var end = '</article>';
    if (isChoice) {
      var actions, result = '', analysis;
      if (submitted) {
        actions = '<div class="q-actions"><span class="selection-state" data-bank-selection-state="' + esc(q.id) + '">已提交，本题自测结果：' + (status === 'correct' ? '正确' : status === 'partial' ? '漏选' : '有误') + '</span><div class="q-action-buttons"><button type="button" class="btn btn-ghost" data-bank-action="bank-redo" data-qid="' + esc(q.id) + '">' + icon('rotate', 15) + '<span>重做本题</span></button></div></div>';
        result = resultHtml(q, status, chosen);
        analysis = analysisCardHtml(q);
      } else {
        actions = '<div class="q-actions"><span class="selection-state" data-bank-selection-state="' + esc(q.id) + '" aria-live="polite">' + (chosen.length ? '已选 ' + esc(chosen.join('')) : '尚未选择') + '</span><div class="q-action-buttons"><button type="button" class="btn btn-primary" data-bank-action="bank-submit" data-qid="' + esc(q.id) + '"' + (chosen.length ? '' : ' disabled') + '>' + icon('check', 16) + '<span>提交答案</span></button></div></div>';
        analysis = '<div class="analysis-locked">' + icon('eye', 15) + '<span>提交答案后，将显示正确答案与详细解析。</span></div>';
      }
      return start + optionsHtml(q, selected, submitted) + actions + result + analysis + end;
    }
    // 综合 / 填空 / 实验题：先独立作答，再查看参考答案与解析
    if (!revealed) {
      return start + '<div class="big-answer-hint">' + icon('compass', 15) + '<span>' + (q.type === '实验题' ? '实验题：先写出必要步骤、读数与结论，再核对参考答案与解析。' : '综合题：写出必要的文字说明、方程式和重要演算步骤，再对照参考答案与详细解析。') + '</span></div>' +
        '<div class="big-actions"><button type="button" class="btn btn-primary btn-lg" data-bank-action="bank-reveal" data-qid="' + esc(q.id) + '">' + icon('eye', 18) + '<span>查看参考答案与解析</span></button><span class="big-tip">' + icon('lightbulb', 14) + '建议先限时独立完成，再核对答案。</span></div>' + end;
    }
    var answerHtml = q.answerHtml ? '<div class="rich-content answer-content">' + q.answerHtml + '</div>' : '<p class="bank-meta">本题未单列参考答案，请结合题干与详细解析。</p>';
    return start +
      '<div class="answer-panel" id="bq-answer-' + idx + '" tabindex="-1"><div class="answer-panel-head"><span class="section-label">' + icon('book', 15) + '<span>参考答案</span></span><span class="answer-tag">' + esc(q.type || '综合题') + (q.score ? ' · ' + esc(String(q.score)) + ' 分' : '') + '</span></div>' + answerHtml + '</div>' +
      analysisCardHtml(q) +
      '<div class="big-footer"><span class="big-footer-note">' + icon('info', 13) + (q.answerFromBlanks ? '参考答案取自题干填空（原归档未单列答案）。' : '参考答案与解析沿用公开归档。') + ' 可收起答案重新独立作答。</span><button type="button" class="btn btn-ghost" data-bank-action="bank-redo" data-qid="' + esc(q.id) + '">' + icon('rotate', 15) + '<span>重做本题</span></button></div>' + end;
  }
  function paperToolbarHtml(paper) {
    var qs = paper.questions || [];
    var btns = qs.map(function (q, i) {
      return '<button type="button" class="bank-jump-btn' + (q.isChoice ? '' : ' is-big') + '" data-bank-action="bank-jump" data-target="bq-' + i + '" data-index="' + i + '" aria-label="跳到第 ' + (i + 1) + ' 题">' + (i + 1) + '</button>';
    }).join('');
    return '<div class="bank-paper-toolbar" aria-label="答题卡"><div class="bank-paper-toolbar-top"><div class="bank-progress-info"><b>本卷答题卡</b><span data-bank-progress aria-live="polite">已作答 0 道选择题 · 已查看 0 道大题</span></div><button type="button" class="bank-reset-btn" data-bank-action="bank-reset-paper">' + icon('rotate', 14) + '<span>重做本卷</span></button></div><div class="bank-qnav" role="group" aria-label="题号跳转">' + btns + '</div></div>';
  }
  function paperHtml(paper, m) {
    var crumbs = [{ label: '真题库', href: '#/bank' }, { label: paper.year + ' 年真题', href: '#/bank/year/' + paper.year }];
    if (paper.kind === 'national') crumbs.push({ label: '全国卷', href: '#/bank/national' });
    else if (paper.kind === 'joint') crumbs.push({ label: '联合卷' });
    else if ((paper.provinceIds || []).length) {
      var pid = paper.provinceIds[0];
      var pv = null;
      (m.provinces || []).forEach(function (p) { if (p.id === pid) pv = p; });
      crumbs.push({ label: pv ? pv.name : (paper.provinceNames || [])[0] || '地方卷', href: '#/bank/province/' + pid });
    }
    crumbs.push({ label: paper.shortTitle || paper.title });
    var tags = '<span>' + esc(paper.year) + ' 年</span><span>' + esc(kindLabel(paper.kind)) + '</span><span>' + esc(paper.regionDisplay || paper.region) + '</span>' +
      (paper.kind === 'joint' && (paper.provinceNames || []).length ? '<span>关联 ' + esc(paper.provinceNames.join('、')) + '</span>' : '') +
      '<span>选择 ' + paper.choiceCount + ' 题</span><span>综合/填空/实验 ' + paper.bigCount + ' 题</span>' + (paper.figureQuestionCount ? '<span>带图 ' + paper.figureQuestionCount + ' 题</span>' : '');
    var flawAlert = '';
    if (paper.flaws && paper.flaws.total) {
      var fc = paper.flaws.confirmed || 0, fs = paper.flaws.suspected || 0;
      flawAlert = '<a class="bank-alert is-warn" href="#/bank/flaws"><span class="bank-alert-ico">' + icon('alert', 17) + '</span><div><b>本卷有 ' + paper.flaws.total + ' 条命题瑕疵记录</b><span>已确认 ' + fc + ' 条、疑似 ' + fs + ' 条。题目保留原貌并单独标记；点击查看证据与口径 →</span></div></a>';
    }
    var archived = '<span class="bank-archived">归档文件：<code>' + esc(paper.archivePath || '') + '</code></span>';
    var notices = noticesHtml(m);
    var html = '<div class="bank-page" data-bank-view="paper" data-bank-paper="' + esc(paper.id) + '">' +
      crumbHtml(crumbs) +
      '<section class="bank-hero bank-subpage-hero bank-paper-hero"><div class="bank-hero-copy"><span class="bank-kicker">PAPER · ' + esc(paper.year) + ' · ' + esc(kindLabel(paper.kind)) + '</span><h1>' + esc(paper.title) + '</h1>' +
        '<p class="bank-lead">共 <b>' + paper.questionCount + ' 题</b>：选择 ' + paper.choiceCount + ' 题（可在线自测）、综合/填空/实验 ' + paper.bigCount + ' 题（先独立作答再核对）。每题均附参考答案与详细解析；题号为归档题号，不是官方卷面题号。</p>' +
        '<div class="bank-hero-tags">' + tags + '</div>' +
        '<div class="bank-hero-actions"><button type="button" class="btn btn-primary" data-bank-action="bank-scroll" data-target="bank-paper-body">' + icon('play', 15) + '<span>开始答题</span></button>' +
          '<a class="btn btn-ghost" href="#/bank/year/' + paper.year + '">' + icon('clock', 15) + '<span>同年其他试卷</span></a>' +
          '<a class="btn btn-ghost" href="' + esc(safeUrl(paper.archiveUrl)) + '" target="_blank" rel="noopener noreferrer">' + icon('external', 14) + '<span>原卷归档</span></a></div>' +
        '<div class="bank-paper-hero-meta">' + archived + '</div></div></section>' +
      flawAlert + verificationDetailHtml(paper) +
      '<div class="bank-inline-note">' + icon('info', 15) + '<div><b>作答说明：</b>作答与判分仅保存在当前页面的内存中，不保存、不上传，也不计入旧版学习进度，刷新即重置。多选题只有全部选对才判正确，漏选自测标为“漏选”；实际评分细则以当年考试说明为准。填空/实验与综合题不自动判分，请核对参考答案自评。</div></div>' +
      paperToolbarHtml(paper) +
      '<div class="bank-q-list" id="bank-paper-body">' + (paper.questions || []).map(function (q, i) { return questionCardHtml(q, i, paper, m); }).join('\n') + '</div>' +
      '<p class="bank-footnote bank-paper-footnote">题号说明：本卷题号为<b>归档题号/本卷题号</b>，不等于官方卷面题号；例如 2024 年全国新课标卷归档第 13 题对应官方第 26 题。答案与解析沿用公开归档，个别题目有“编者补写解析”或“答案取自题干”标注。</p>' +
      notices +
      '<div class="bank-page-end"><a class="btn btn-ghost" href="#/bank">' + icon('arrowLeft', 14) + '<span>返回真题库地图</span></a><a class="btn btn-ghost" href="#/bank/year/' + paper.year + '">' + icon('clock', 14) + '<span>' + paper.year + ' 年全部试卷</span></a></div>' +
      '</div>';
    return html;
  }
  function updatePaperToolbar() {
    if (!state.paper) return;
    var paper = state.paper.paper;
    var rt = state.paper.runtime;
    var qs = paper.questions || [];
    var choices = qs.filter(function (q) { return q.isChoice; });
    var bigs = qs.filter(function (q) { return !q.isChoice; });
    var doneC = 0, correctC = 0, partialC = 0;
    choices.forEach(function (q) {
      if (rt.submitted[q.id]) {
        doneC++;
        var st = judgeChoice(q, rt.selections[q.id] || []);
        if (st === 'correct') correctC++;
        else if (st === 'partial') partialC++;
      }
    });
    var revealedB = bigs.filter(function (q) { return !!rt.revealed[q.id]; }).length;
    var el = doc.querySelector('[data-bank-progress]');
    if (el) el.textContent = '已作答 ' + doneC + ' / ' + choices.length + ' 道选择题' + (doneC ? '（答对 ' + correctC + (partialC ? '、漏选 ' + partialC : '') + '）' : '') + ' · 已查看 ' + revealedB + ' / ' + bigs.length + ' 道大题';
    var btns = doc.querySelectorAll('.bank-jump-btn');
    Array.prototype.forEach.call(btns, function (btn) {
      var idx = parseInt(btn.getAttribute('data-index'), 10);
      var q = qs[idx];
      if (!q) return;
      var cls = 'bank-jump-btn' + (q.isChoice ? '' : ' is-big');
      var title = '第 ' + (idx + 1) + ' 题';
      if (q.isChoice) {
        if (rt.submitted[q.id]) {
          var st = judgeChoice(q, rt.selections[q.id] || []);
          cls += st === 'correct' ? ' is-correct' : st === 'partial' ? ' is-partial' : ' is-wrong';
          title += st === 'correct' ? ' · 正确' : st === 'partial' ? ' · 漏选' : ' · 有误';
        } else if ((rt.selections[q.id] || []).length) {
          cls += ' is-selected';
          title += ' · 已选择';
        }
      } else if (rt.revealed[q.id]) {
        cls += ' is-revealed';
        title += ' · 已查看答案';
      }
      btn.className = cls;
      btn.title = title;
    });
  }
  function replaceCard(idx) {
    if (!state.paper || !state.manifest) return;
    var paper = state.paper.paper;
    var q = paper.questions[idx];
    var old = doc.getElementById('bq-' + idx);
    if (!old || !q) return;
    old.outerHTML = questionCardHtml(q, idx, paper, state.manifest);
    updatePaperToolbar();
  }
  function findQuestion(qid) {
    if (!state.paper) return null;
    var qs = state.paper.paper.questions || [];
    for (var i = 0; i < qs.length; i++) if (qs[i].id === qid) return qs[i];
    return null;
  }
  function questionIndex(qid) {
    if (!state.paper) return -1;
    var qs = state.paper.paper.questions || [];
    for (var i = 0; i < qs.length; i++) if (qs[i].id === qid) return i;
    return -1;
  }
  function scrollToEl(el, focus, block) {
    if (!el) return;
    if (focus) {
      try { el.focus({ preventScroll: true }); } catch (e) {}
    }
    try { el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: block || 'center' }); } catch (e2) { try { el.scrollIntoView(); } catch (e3) {} }
  }

  /* ------------------------------------------------------------------ *
   * 模考清单页
   * ------------------------------------------------------------------ */
  function renderMock(view, m, seq, app) {
    return getMocks().then(function (data) {
      if (seq !== state.seq) return;
      var meta = data.meta || {};
      var exams = data.exams || [];
      var legend = meta.statusLegend || {};
      var cards = exams.map(function (ex) {
        var status = ex.verificationStatus || 'unverified';
        var badge = status === 'index-verified' ? 'is-ok' : status === 'partial' ? 'is-warn' : 'is-bad';
        var label = status === 'index-verified' ? '清单级核验' : status === 'partial' ? '部分核验' : '待核验';
        var sources = (ex.sourceLinks || []).map(function (src) {
          return '<li><a href="' + esc(safeUrl(src.url)) + '" target="_blank" rel="noopener noreferrer">' + icon('external', 12) + '<span>' + esc(src.site || src.domain || '来源') + ' · ' + esc(src.title || src.url) + '</span></a>' +
            '<div class="bank-mock-source-meta">' + esc(src.type || '') + (src.accessNote ? ' · ' + esc(src.accessNote) : '') + '</div></li>';
        }).join('');
        var region = (ex.regions || []).join('、');
        return '<article class="bank-mock-card bank-card" data-mock-id="' + esc(ex.id) + '" style="--mc:' + (status === 'partial' ? '#b07a16' : '#0e5a86') + '">' +
          '<div class="bank-mock-top"><span class="bank-kind-badge is-province">' + esc(ex.province || '') + '</span><span class="bank-paper-year">' + esc(ex.year) + (ex.month ? '.' + pad2(ex.month) : '') + '</span><span class="bank-chip ' + badge + '">' + esc(label) + '</span><span class="bank-chip">' + esc(ex.cohort || '') + '</span><span class="bank-chip is-ok">来源标注有答案</span></div>' +
          '<h3>' + esc(ex.title || '') + '</h3>' +
          '<p class="bank-mock-region">' + esc(region) + (ex.schools && ex.schools.length ? ' · ' + esc(ex.schools.join('、')) : '') + '</p>' +
          (ex.notes ? '<p class="bank-mock-notes">' + esc(ex.notes) + '</p>' : '') +
          '<details class="bank-mock-sources" open><summary>' + icon('book', 14) + '<span>公开来源索引 ' + (ex.sourceLinks || []).length + ' 条</span></summary><ul>' + sources + '</ul></details>' +
          '<p class="bank-mock-foot">' + icon('info', 13) + '仅清单级核验；题目未录入，不能在线作答。</p>' +
          '</article>';
      }).join('');
      var html = '<div class="bank-page" data-bank-view="mock">' +
        crumbHtml([{ label: '真题库', href: '#/bank' }, { label: '精选模考' }]) +
        '<section class="bank-hero bank-subpage-hero"><div class="bank-hero-copy"><span class="bank-kicker">MOCK EXAMS · LIST ONLY</span><h1>精选优秀模考与联考</h1>' +
          '<p class="bank-lead">共 <b>' + exams.length + ' 套</b>，覆盖 ' + esc(String(meta.scope || '').replace(/[。；;.\s]+$/, '')) + '。这里只整理<b>公开来源索引与清单级核验</b>：<b>题目未录入题库，不能在线作答</b>。' + esc(meta.disclaimer || '') + '</p>' +
          '<div class="bank-hero-actions"><a class="btn btn-ghost" href="#/bank">' + icon('map', 15) + '<span>返回真题库地图</span></a><a class="btn btn-ghost" href="#/bank/verify">' + icon('checkCircle', 15) + '<span>查看真题核验记录</span></a></div></div></section>' +
        '<a class="bank-alert is-warn" href="#/bank/mock"><span class="bank-alert-ico">' + icon('alert', 17) + '</span><div><b>请注意：清单已核验 ≠ 题目已入库</b><span>以下 12 套模考仅提供名称、届别与公开来源；本项目未导入任何模考题目，也不提供在线作答。部分来源可能需登录或已失效。</span></div></a>' +
        '<div class="bank-mock-grid">' + cards + '</div>' +
        '<section class="bank-panel bank-notices bank-mock-method"><h2 class="bank-title">模考核验口径</h2><div class="bank-notice-list">' +
          Object.keys(legend).map(function (k) { return '<section class="bank-notice-item"><h3>' + esc(k === 'index-verified' ? '清单级核验（index-verified）' : k === 'partial' ? '部分核验（partial）' : '待核验（unverified）') + '</h3><p>' + esc(legend[k]) + '</p></section>'; }).join('') +
          '<section class="bank-notice-item"><h3>范围说明</h3><p>' + esc(meta.scope || '') + ' ' + esc(meta.regionNote || '') + '</p></section>' +
        '</div></section>' +
        '<div class="bank-page-end"><a class="btn btn-ghost" href="#/bank">' + icon('arrowLeft', 14) + '<span>返回真题库地图</span></a></div></div>';
      setView(app, 'mock', html, '精选优秀模考清单');
    });
  }

  /* ------------------------------------------------------------------ *
   * 错题库（命题瑕疵库）
   * ------------------------------------------------------------------ */
  function flawEvidenceHtml(it) {
    var ev = it.evidence || [];
    var srcNote = it.source && it.source.note ? '<p class="bank-meta"><b>记录关联：</b>' + esc(it.source.note) + '</p>' : '';
    if (!ev.length) return srcNote;
    return '<details class="bank-flaw-evidence" open><summary>' + icon('book', 14) + '<span>公开证据 ' + ev.length + ' 条</span></summary><ol>' + ev.map(function (e) {
      return '<li><a href="' + esc(safeUrl(e.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(e.title || e.site || e.url) + '</a>' +
        '<div class="bank-meta">' + esc([e.site, e.accessedAt].filter(Boolean).join(' · ')) + '</div>' +
        (e.quote ? '<blockquote>' + esc(e.quote) + '</blockquote>' : '') +
        (e.accessNote ? '<p class="bank-meta">' + esc(e.accessNote) + '</p>' : '') + '</li>';
    }).join('') + '</ol>' + srcNote + '</details>';
  }
  function flawItemHtml(it, m, external) {
    var status = it.status || 'suspected';
    var short = flawShort(it, external);
    var paper = null;
    if (!external && it.paperKey) (m.papers || []).forEach(function (p) { if (p.file === it.paperKey) paper = p; });
    var topics = (it.topicHint || []).map(function (tid) {
      var t = topicOf(m, tid);
      return t ? '<a class="bank-topic-pill" href="#/bank/topic/' + esc(tid) + '">' + esc(tid) + ' ' + esc(t.mapTitle || t.title) + '</a>' : '<span class="bank-topic-pill">' + esc(tid) + '</span>';
    }).join('');
    var s = external ? 'is-external' : status === 'confirmed' ? 'is-confirmed' : 'is-suspected';
    var paperLine = '<span>' + esc(it.paperLabel || '') + '</span>';
    var link = '';
    if (external) link = '<span class="bank-chip">库外线索 · 未收录</span>';
    else if (paper) link = '<a class="bank-flaw-paper-link" href="#/bank/paper/' + esc(paper.id) + '">前往试卷核对原题 →</a>';
    else link = '<span class="bank-chip">库内题目</span>';
    return '<article class="bank-flaw-card ' + s + '" data-flaw-id="' + esc(it.id) + '" data-flaw-status="' + esc(status) + '" data-flaw-external="' + (external ? '1' : '0') + '">' +
      '<div class="bank-flaw-head"><div class="bank-flaw-badges"><span class="bank-flaw-badge is-' + esc(status) + '">' + (status === 'confirmed' ? icon('alert', 13) + '<span>已确认</span>' : icon('alert', 13) + '<span>疑似 / 待核实</span>') + '</span>' + (external ? '<span class="bank-chip">库外线索 · 未收录</span>' : '<span class="bank-chip is-ok">库内已收录题目</span>') + '<span class="bank-chip">' + esc(it.issueType || '') + '</span>' + (it.issueSubtype ? '<span class="bank-meta">' + esc(it.issueSubtype) + '</span>' : '') + '</div><span class="bank-flaw-year">' + esc(it.year || '') + '</span></div>' +
      '<h3 class="bank-flaw-title">' + esc(it.title || '') + '</h3>' +
      '<p class="bank-flaw-paper">' + paperLine + '</p>' +
      (it.summary ? '<p class="bank-flaw-summary">' + esc(it.summary) + '</p>' : '') +
      (it.claim ? '<div class="bank-flaw-claim"><b>核查要点 / 争议焦点</b><p>' + esc(it.claim) + '</p></div>' : '') +
      '<div class="bank-flaw-statusline"><b>状态口径：</b>' + esc(it.statusLabel || short) + '</div>' +
      '<div class="bank-flaw-topics"><span class="bank-meta">关联考点</span>' + topics + '</div>' +
      flawEvidenceHtml(it) +
      '<div class="bank-flaw-foot">' + link + (external ? '<span class="bank-meta">不属于已收录题库题目，不计入考点统计与错题库统计。</span>' : '') + '</div>' +
      '</article>';
  }
  function renderFlaws(view, m, seq, app) {
    return getFlaws().then(function (data) {
      if (seq !== state.seq) return;
      var tid = view.params.tid;
      var topicRow = null;
      if (tid) {
        ((m.flaws && m.flaws.topics) || []).forEach(function (x) { if (x.id === tid) topicRow = x; });
        if (!topicRow) { setView(app, 'notFound', notFoundHtml(m, '未找到该考点。'), '未找到页面'); return; }
      }
      var items = (data.items || []).slice();
      var external = (data.externalItems || []).slice();
      if (tid) {
        items = items.filter(function (it) { return (topicRow.itemIds || []).indexOf(it.id) >= 0; });
        external = external.filter(function (it) { return (topicRow.externalLeadIds || []).indexOf(it.id) >= 0; });
      }
      var stats = data.stats || {};
      var meta = data.meta || {};
      var pending = (m.flaws && m.flaws.pendingMaterials) || {};
      var topics = ((m.flaws && m.flaws.topics) || []).slice();
      var ranked = topics.filter(function (x) { return x.total > 0 || x.externalLeads > 0; }).sort(function (a, b) {
        if (b.total !== a.total) return b.total - a.total;
        if ((b.confirmed || 0) !== (a.confirmed || 0)) return (b.confirmed || 0) - (a.confirmed || 0);
        if ((b.suspected || 0) !== (a.suspected || 0)) return (b.suspected || 0) - (a.suspected || 0);
        if ((b.externalLeads || 0) !== (a.externalLeads || 0)) return (b.externalLeads || 0) - (a.externalLeads || 0);
        return a.order - b.order;
      });
      var maxTotal = 1;
      ranked.forEach(function (x) { if (x.total > maxTotal) maxTotal = x.total; });
      var rankHtml = ranked.map(function (x, i) {
        var pct = x.total ? Math.max(8, Math.round((x.total || 0) / maxTotal * 100)) : 0;
        var module = moduleList(m)[x.moduleId];
        return '<a class="bank-flaw-rank-row' + (tid === x.id ? ' is-active' : '') + '" href="#/bank/flaws/' + esc(x.id) + '" style="--mc:' + esc(module ? module.color : '#0e5a86') + '">' +
          '<span class="bank-flaw-rank-no">' + pad2(i + 1) + '</span>' +
          '<span class="bank-flaw-rank-name"><b>' + esc(x.id) + ' · ' + esc(x.title) + '</b><span class="bank-meta">已确认 ' + (x.confirmed || 0) + ' · 疑似 ' + (x.suspected || 0) + ' · 库外线索 ' + (x.externalLeads || 0) + '</span></span>' +
          '<span class="bank-flaw-rank-bar"><i style="width:' + pct + '%"></i></span>' +
          '<span class="bank-flaw-rank-count">' + (x.total || 0) + '<small>' + (!x.total && x.externalLeads ? '库外线索 ' + x.externalLeads : '条库内') + '</small></span></a>';
      }).join('');
      var allRows = topics.slice().sort(function (a, b) { return a.order - b.order; }).map(function (x) {
        return '<tr' + (tid === x.id ? ' class="is-active"' : '') + '><td>' + esc(x.id) + '</td><td><a href="#/bank/flaws/' + esc(x.id) + '">' + esc(x.title) + '</a></td><td>' + (x.confirmed || 0) + '</td><td>' + (x.suspected || 0) + '</td><td>' + (x.total || 0) + '</td><td>' + (x.externalLeads || 0) + '</td></tr>';
      }).join('');
      var inBankItems = items.filter(function (it) { return it.status === 'confirmed'; }).concat(items.filter(function (it) { return it.status !== 'confirmed'; }));
      var statsCards = [
        { n: stats.recordsConfirmed || 0, label: '库内 · 已确认', cls: 'is-confirmed', sub: '权威多源 / 可独立复算；非官方勘误' },
        { n: stats.recordsSuspected || 0, label: '库内 · 疑似 / 待核实', cls: 'is-suspected', sub: '有公开文献讨论或表述歧义' },
        { n: stats.externalLeads || 0, label: '库外线索 · 未收录', cls: 'is-external', sub: '仅供后续扩充，不参与统计' },
        { n: pending.answerFromBlanks || 0, label: '答案取自题干（材料待补）', cls: 'is-pending', sub: '非命题瑕疵，不计入错题库' },
        { n: pending.analysisSupplemented || 0, label: '编者补写解析（材料待补）', cls: 'is-pending', sub: '非命题瑕疵，不计入错题库' }
      ].map(function (x) {
        return '<div class="bank-stat bank-flaw-stat ' + x.cls + '"><b>' + x.n + '</b><span>' + esc(x.label) + '</span><small>' + esc(x.sub) + '</small></div>';
      }).join('');
      var filterBar = '<div class="bank-filter-row" role="group" aria-label="错题库视图"><a class="bank-chip' + (!tid ? ' is-active' : '') + '" href="#/bank/flaws">全部考点 <span class="count">' + (data.items || []).length + '</span></a>' +
        ranked.map(function (x) { return chipLink(x.id + ' ' + (x.title.length > 10 ? x.title.slice(0, 10) + '…' : x.title), '#/bank/flaws/' + x.id, tid === x.id, x.total || x.externalLeads); }).join('') + '</div>';
      var html = '<div class="bank-page" data-bank-view="flaws" data-bank-topic-filter="' + esc(tid || '') + '">' +
        crumbHtml([{ label: '真题库', href: '#/bank' }, { label: '错题库（命题瑕疵）' }].concat(tid ? [{ label: tid }] : [])) +
        '<section class="bank-hero bank-subpage-hero"><div class="bank-hero-copy"><span class="bank-kicker">FLAW LIBRARY · 命题瑕疵库</span><h1>错题库 · 命题瑕疵与争议</h1>' +
          '<p class="bank-lead">这里的“错题库”不是个人错题本，而是<b>命题瑕疵库</b>：收录有公开证据的命题瑕疵与未证实争议，并按 30 考点统计“问题较多的考点”。<b>已确认</b> = 权威多源 / 可独立复算，<b>不是考试院官方勘误</b>；本项目 2017—2026 未检索到官方勘误。只列有公开证据的题目，没有证据的题目不标记。</p>' +
          '<div class="bank-hero-actions"><a class="btn btn-ghost" href="#/bank">' + icon('map', 15) + '<span>返回真题库地图</span></a><a class="btn btn-ghost" href="#/bank/mock">' + icon('book', 15) + '<span>精选模考清单</span></a></div></div></section>' +
        '<div class="bank-stats bank-flaw-stats">' + statsCards + '</div>' +
        (tid ? '<div class="bank-filter-block"><div class="bank-filter-label">当前筛选：' + esc(tid) + ' · ' + esc(topicRow.title) + '</div>' + filterBar + '</div>' : '<div class="bank-filter-block"><div class="bank-filter-label">按考点筛选</div>' + filterBar + '</div>') +
        (tid && !items.length && !external.length ? '<div class="bank-empty bank-empty-rich"><b>' + esc(tid) + ' 没有已记录的有公开证据的命题瑕疵</b><p>这不代表该考点题目"绝对无误"，只表示目前没有检索到有公开文献/多源证据的瑕疵记录。可 <a href="#/bank/flaws">查看全部错题库</a> 或 <a href="#/bank/topic/' + esc(tid) + '">进入该考点题目</a>。</p></div>' : '') +
        '<section class="bank-section" id="bank-flaw-inbank"><div class="bank-section-head"><div><span class="bank-kicker">IN BANK</span><h2 class="bank-section-title">库内命题瑕疵 <span class="bank-group-count">' + inBankItems.length + ' 条</span></h2><p class="bank-section-desc">均为题库已收录题目，原题保留并标记；点击可进入原卷核对。' + (tid ? '当前仅显示 ' + esc(tid) + ' 相关记录。' : '按“已确认 → 疑似”排序。') + '</p></div></div>' +
          (inBankItems.length ? '<div class="bank-flaw-list">' + inBankItems.map(function (it) { return flawItemHtml(it, m, false); }).join('') + '</div>' : '<div class="bank-empty">暂无符合条件的库内瑕疵记录。</div>') + '</section>' +
        '<section class="bank-section" id="bank-flaw-external"><div class="bank-section-head"><div><span class="bank-kicker">EXTERNAL LEADS</span><h2 class="bank-section-title">库外线索 <span class="bank-group-count">' + external.length + ' 条</span></h2><p class="bank-section-desc">题库未收录这些试卷/题目，因此仅作线索展示，不计入题目、考点与错题库统计，也不参与任何推荐。“库外线索 · 未收录”为灰色独立状态。</p></div></div>' +
          (external.length ? '<div class="bank-flaw-list">' + external.map(function (it) { return flawItemHtml(it, m, true); }).join('') + '</div>' : '<div class="bank-empty">暂无符合条件的库外线索。</div>') + '</section>' +
        '<section class="bank-section" id="bank-flaw-topics"><div class="bank-section-head"><div><span class="bank-kicker">BY TOPIC</span><h2 class="bank-section-title">按 30 考点统计：哪些考点有命题瑕疵记录</h2><p class="bank-section-desc">按主考点（主映射）统计库内瑕疵；库外线索按其线索考点单列，不计入库内合计。共 ' + topics.filter(function (x) { return x.total > 0; }).length + ' 个考点有库内瑕疵记录、' + topics.filter(function (x) { return x.externalLeads > 0; }).length + ' 个考点有库外线索。' + (tid ? '点击其他考点可筛选。' : '点击行可筛选该考点。') + '</p></div></div>' +
          '<div class="bank-flaw-rank-list">' + (rankHtml || '<div class="bank-empty">暂无有记录的考点。</div>') + '</div>' +
          '<details class="bank-panel bank-flaw-table-wrap"><summary>' + icon('list', 15) + '<span>查看全部 30 个考点的完整计数表</span></summary><div class="bank-table-scroll"><table class="bank-flaw-table"><thead><tr><th>考点</th><th>考点名称</th><th>已确认</th><th>疑似</th><th>库内合计</th><th>库外线索</th></tr></thead><tbody>' + allRows + '</tbody></table></div></details>' +
          '<p class="bank-footnote">统计口径：一条瑕疵记录对应一道题；若同一题涉及多个考点，按题库主考点计入 1 次，其余为关联考点，不重复计数。库外线索不参与统计。因此“错得多的考点”只表示目前有公开证据的命题瑕疵记录数，不等于该考点题目错误率或考生得分率。</p>' +
        '</section>' +
        '<section class="bank-panel bank-notices bank-flaw-method"><h2 class="bank-title">错题库口径与审计</h2><div class="bank-notice-list">' +
          '<section class="bank-notice-item"><h3>状态图例</h3><p><b>已确认：</b>' + esc(meta.confirmedNote || '') + '</p><p><b>疑似 / 待核实：</b>' + esc(meta.suspectedNote || '') + '</p><p><b>库外线索：</b>' + esc(meta.externalNote || '') + '</p></section>' +
          '<section class="bank-notice-item"><h3>为什么不是“个人错题本”</h3><p>' + esc(meta.disclaimer || '') + '</p></section>' +
          '<section class="bank-notice-item"><h3>程序审计与材料待补</h3><p>' + esc((data.audit && data.audit.note) || '') + ' 共审计 ' + esc(String((m.coverage && m.coverage.questionCount) || 0)) + ' 道题；未发现答案与解析结论相反的硬伤。</p><p>' + esc(meta.pendingMaterialsNote || '') + '</p></section>' +
          (meta.editorReview ? '<section class="bank-notice-item"><h3>编者复核</h3><p>' + esc(meta.editorReview) + '</p></section>' : '') +
          '<section class="bank-notice-item"><h3>检索与证据范围</h3><p>' + esc(data.scopeNote || '') + '</p></section>' +
        '</div></section>' +
        '<div class="bank-page-end"><a class="btn btn-ghost" href="#/bank">' + icon('arrowLeft', 14) + '<span>返回真题库地图</span></a></div></div>';
      setView(app, 'flaws', html, tid ? '错题库 · ' + tid : '错题库 · 命题瑕疵与争议');
    });
  }

  /* ------------------------------------------------------------------ *
   * 卷级核验页
   * ------------------------------------------------------------------ */
  function renderVerify(view, m, seq, app) {
    return getVerification().then(function (data) {
      if (seq !== state.seq) return;
      var sum = data.summary || {};
      var verified = data.papers || [];
      var verifiedIds = {};
      verified.forEach(function (p) { verifiedIds[p.paperId] = true; });
      var unverified = (m.papers || []).filter(function (p) { return !verifiedIds[p.id]; });
      var stats = [
        { n: sum.verifiedPapers || verified.length, label: '已多源核验', cls: 'is-ok', sub: '每套 2–4 个独立公开来源' },
        { n: sum.unverifiedPapers || unverified.length, label: '来源待核验', cls: 'is-unverified', sub: '仅来自公开归档，未做卷级互证' },
        { n: (sum.sources && sum.sources.total) || 0, label: '公开来源', cls: '', sub: '共 ' + ((sum.sources && sum.sources.uniqueDomains) || 0) + ' 个独立域名' },
        { n: ((sum.sampleChecks && sum.sampleChecks.consistent) || 0) + '/' + ((sum.sampleChecks && sum.sampleChecks.questions) || 0), label: '抽检答案一致', cls: 'is-ok', sub: '覆盖 ' + ((sum.sampleChecks && sum.sampleChecks.papers) || 0) + ' 套试卷' },
        { n: sum.officialSourceAvailable ? '有' : '0', label: '考试院官方原件', cls: 'is-warn', sub: '全部核验来源均为第三方公开网页' }
      ].map(function (x) { return '<div class="bank-stat ' + x.cls + '"><b>' + esc(String(x.n)) + '</b><span>' + esc(x.label) + '</span><small>' + esc(x.sub) + '</small></div>'; }).join('');
      var entries = verified.map(function (p) {
        var sample = p.sampleCheck || {};
        var sampleTag = sample.checked ? '<span class="bank-chip is-ok">答案抽检 ' + (sample.items || []).length + ' 题一致</span>' : '<span class="bank-chip">未抽检答案</span>';
        var sampleHtml = sample.checked && (sample.items || []).length ? '<div class="bank-verify-sample"><b>答案抽检记录</b><ul>' + sample.items.map(function (it) {
          return '<li>归档题号 ' + esc(it.archiveNo || '') + ' ↔ 外部题号 ' + esc(it.externalNo || '') + '：' + esc(it.archiveAnswer || '') + ' / ' + esc(it.externalAnswer || '') + ' ' + (it.consistent ? '<span class="bank-verify-ok">一致</span>' : '<span class="bank-verify-bad">不一致</span>') + (it.mappingNote ? '（' + esc(it.mappingNote) + '）' : '') + (it.sourceUrl ? ' <a href="' + esc(safeUrl(it.sourceUrl)) + '" target="_blank" rel="noopener noreferrer">来源</a>' : '') + '</li>';
        }).join('') + '</ul></div>' : '';
        var srcHtml = (p.sources || []).map(function (src) {
          return '<li><a href="' + esc(safeUrl(src.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(src.title || src.site || src.url) + '</a><div class="bank-meta">' + esc([src.site, src.type, src.method, src.accessedAt].filter(Boolean).join(' · ')) + '</div>' + (src.evidence ? '<p>' + esc(src.evidence) + '</p>' : '') + '</li>';
        }).join('');
        return '<details class="bank-verify-entry" data-verify-paper="' + esc(p.paperId) + '"><summary><span class="bank-verify-entry-main"><span class="bank-verify-entry-year">' + esc(p.year) + '</span><b>' + esc(p.title || p.region) + '</b><span class="bank-meta">' + esc(p.region || '') + '</span></span><span class="bank-verify-entry-side">' + verificationChip({ status: p.status, label: p.label }) + '<span class="bank-chip">' + (p.sourceCount || (p.sources || []).length) + ' 来源 · ' + (p.externalDomainCount || 0) + ' 域名</span>' + sampleTag + '</span></summary>' +
          '<div class="bank-verify-entry-body"><p class="bank-verify-note">' + esc(p.note || '') + '</p>' + sampleHtml +
          '<ol class="bank-verify-source-list">' + srcHtml + '</ol>' +
          '<div class="bank-verify-entry-links"><a class="btn btn-primary" href="#/bank/paper/' + esc(p.paperId) + '">进入试卷 ' + esc(p.paperId) + ' →</a><a class="btn btn-ghost" href="' + esc(safeUrl(p.archiveUrl || p.archive)) + '" target="_blank" rel="noopener noreferrer">' + icon('external', 13) + '<span>原卷归档</span></a></div></div></details>';
      }).join('');
      var unverifiedRows = unverified.map(function (p) {
        return '<a class="bank-unverified-row" href="#/bank/paper/' + esc(p.id) + '"><span class="bank-unverified-year">' + esc(p.year) + '</span><span class="bank-unverified-title">' + esc(p.title) + '</span>' + kindBadge(p.kind) + '<span class="bank-meta">' + esc(p.regionDisplay || p.region) + '</span></a>';
      }).join('');
      var methodText = sum.note || (m.notices && m.notices.verification) || '';
      var html = '<div class="bank-page" data-bank-view="verify">' +
        crumbHtml([{ label: '真题库', href: '#/bank' }, { label: '卷级来源核验' }]) +
        '<section class="bank-hero bank-subpage-hero"><div class="bank-hero-copy"><span class="bank-kicker">VERIFICATION · 卷级多源互证</span><h1>卷级来源核验</h1>' +
          '<p class="bank-lead">共 <b>' + (sum.totalPapers || (m.papers || []).length) + ' 套</b>试卷：<b>' + (sum.verifiedPapers || verified.length) + ' 套</b>完成卷级多源核验，<b>' + (sum.unverifiedPapers || unverified.length) + ' 套</b>标为“来源待核验”。核验只到<b>卷级来源互证与少量抽检</b>，不是逐题三源核对；所有来源均为第三方公开网页，<b>未取得考试院官方原卷/答案</b>，“多源核验”不等于官方认证。</p>' +
          '<div class="bank-hero-actions"><a class="btn btn-ghost" href="#/bank">' + icon('map', 15) + '<span>返回真题库地图</span></a><a class="btn btn-ghost" href="#/bank/flaws">' + icon('alert', 15) + '<span>查看错题库</span></a></div></div></section>' +
        '<div class="bank-stats">' + stats + '</div>' +
        '<a class="bank-alert is-warn" href="#/bank/verify"><span class="bank-alert-ico">' + icon('alert', 17) + '</span><div><b>核验边界</b><span>' + esc(methodText) + '</span></div></a>' +
        '<section class="bank-section"><div class="bank-section-head"><div><span class="bank-kicker">VERIFIED · ' + verified.length + ' PAPERS</span><h2 class="bank-section-title">已完成卷级多源核验的试卷</h2><p class="bank-section-desc">点击展开可查看每个公开来源的标题、类型、核查证据、抽检记录与说明。来源均为第三方公开页面，部分仅检索索引级证据（页面可能被反爬、需登录或为图片版）。</p></div></div>' +
          '<div class="bank-verify-entries">' + entries + '</div></section>' +
        '<section class="bank-section"><div class="bank-section-head"><div><span class="bank-kicker">UNVERIFIED · ' + unverified.length + ' PAPERS</span><h2 class="bank-section-title">待核验试卷清单</h2><p class="bank-section-desc">以下 ' + unverified.length + ' 套试卷尚未完成卷级多源互证，题目来自公开归档。它们仍可正常浏览与作答，但请在引用时结合原卷档案复核。</p></div></div>' +
          '<details class="bank-panel bank-unverified-wrap"><summary>' + icon('list', 15) + '<span>展开 ' + unverified.length + ' 套待核验试卷</span></summary><div class="bank-unverified-list">' + unverifiedRows + '</div></details></section>' +
        '<section class="bank-panel bank-notices bank-verify-method"><h2 class="bank-title">核验口径说明</h2><div class="bank-notice-list">' +
          '<section class="bank-notice-item"><h3>多源核验（multi-source）</h3><p>同一套卷至少有 2 个独立公开域名来源可确认年份、卷别与题目/答案信息；本项目已核验的 ' + verified.length + ' 套均达到 2–4 个公开来源。部分页面为图片版或受反爬限制，仅作索引/标题/摘要级证据，不保证逐题与归档完全一致。</p></section>' +
          '<section class="bank-notice-item"><h3>答案抽检</h3><p>在 ' + ((sum.sampleChecks && sum.sampleChecks.papers) || 0) + ' 套试卷上抽检 ' + ((sum.sampleChecks && sum.sampleChecks.questions) || 0) + ' 题答案，' + ((sum.sampleChecks && sum.sampleChecks.consistent) || 0) + ' 题与归档一致。抽检不代表逐题核对；如 2025 湖北卷第 5 题出现第三方页面标注 C / 自身解析 B / 归档 B 的笔误提示，已在试卷核验说明中保留。</p></section>' +
          '<section class="bank-notice-item"><h3>来源与独立性</h3><p>共 ' + ((sum.sources && sum.sources.total) || 0) + ' 条来源、' + ((sum.sources && sum.sources.uniqueDomains) || 0) + ' 个独立域名（' + esc(((sum.sources && sum.sources.domains) || []).join('、')) + '）。来源包括教育门户、媒体、资源站、教研期刊等第三方页面；未取得考试院官方原卷或标准答案，也未将任何外部页面内容复制进题库作为题目。</p></section>' +
          '<section class="bank-notice-item"><h3>为什么有 ' + unverified.length + ' 套待核验</h3><p>2017—2026 年地方卷数量多、部分省份卷源分散且公开网页质量参差；本项目优先对全国卷、湖北卷与部分关注度高的试卷完成多源核验，其余保留“来源待核验”标记并开放原卷归档链接，便于逐卷复核。后续可继续补充。</p></section>' +
        '</div></section>' +
        '<div class="bank-page-end"><a class="btn btn-ghost" href="#/bank">' + icon('arrowLeft', 14) + '<span>返回真题库地图</span></a></div></div>';
      setView(app, 'verify', html, '卷级来源核验');
    });
  }

  /* ------------------------------------------------------------------ *
   * 入口：render / handleClick / cancel
   * ------------------------------------------------------------------ */
  function render(route, opts) {
    opts = opts || {};
    var seq = ++state.seq;
    state.lastRoute = route || { name: 'bank', bank: [] };
    state.paper = null;
    state.viewName = 'loading';
    var app = doc.getElementById('app');
    if (!app) return;
    var parts = (route && route.bank) || [];
    var view = routeToView(parts);
    app.innerHTML = loadingHtml(view);
    doc.title = '近十年真题库｜格物';
    try { win.scrollTo(0, 0); } catch (e) {}
    getManifest().then(function (manifest) {
      if (seq !== state.seq) return null;
      state.manifest = manifest;
      if (view.name === 'overview') {
        return getMap().then(function (geo) {
          if (seq !== state.seq) return;
          setView(app, 'overview', overviewHtml(manifest, geo), '近十年高考物理真题库');
        });
      }
      if (view.name === 'province') return renderProvince(view, manifest, seq, app);
      if (view.name === 'national') return renderNational(view, manifest, seq, app);
      if (view.name === 'year') return renderYear(view, manifest, seq, app);
      if (view.name === 'topic') return renderTopic(view, manifest, seq, app);
      if (view.name === 'paper') return renderPaper(view, manifest, seq, app);
      if (view.name === 'mock') return renderMock(view, manifest, seq, app);
      if (view.name === 'flaws') return renderFlaws(view, manifest, seq, app);
      if (view.name === 'verify') return renderVerify(view, manifest, seq, app);
      setView(app, 'notFound', notFoundHtml(manifest, '未找到该页面。'), '未找到页面');
    }).catch(function (err) {
      if (seq !== state.seq) return;
      showError(app, err);
    });
  }
  function cancel() {
    state.seq++;
    state.paper = null;
    state.viewName = null;
  }
  function handleClick(e) {
    var t = e.target;
    if (!t || typeof t.closest !== 'function') return false;
    var el = t.closest('[data-bank-action]');
    if (!el) return false;
    var action = el.getAttribute('data-bank-action');
    if (!action) return false;
    if (action === 'bank-retry') {
      e.preventDefault();
      render(state.lastRoute || { name: 'bank', bank: [] }, {});
      return true;
    }
    if (action === 'bank-scroll') {
      e.preventDefault();
      var target = doc.getElementById(el.getAttribute('data-target') || '');
      if (target) scrollToEl(target, false, 'start');
      return true;
    }
    if (action === 'bank-select') {
      e.preventDefault();
      if (el.disabled || el.getAttribute('aria-disabled') === 'true') return true;
      if (!state.paper) return true;
      var qid = el.getAttribute('data-qid');
      var label = el.getAttribute('data-label');
      var q = findQuestion(qid);
      if (!q || !q.isChoice) return true;
      var rt = state.paper.runtime;
      if (rt.submitted[qid]) return true;
      var cur = (rt.selections[qid] || []).slice();
      if (q.isMulti) {
        var at = cur.indexOf(label);
        if (at >= 0) cur.splice(at, 1); else cur.push(label);
      } else {
        cur = [label];
      }
      cur.sort();
      rt.selections[qid] = cur;
      var card = el.closest('.q-card');
      if (card) {
        var btns = card.querySelectorAll('.option-item');
        Array.prototype.forEach.call(btns, function (b) {
          var on = cur.indexOf(b.getAttribute('data-label')) >= 0;
          b.classList.toggle('is-selected', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        var selState = card.querySelector('[data-bank-selection-state]');
        if (selState) selState.textContent = cur.length ? '已选 ' + cur.join('') : '尚未选择';
        var submit = card.querySelector('[data-bank-action="bank-submit"]');
        if (submit) submit.disabled = cur.length === 0;
      }
      return true;
    }
    if (action === 'bank-submit') {
      e.preventDefault();
      if (!state.paper) return true;
      var sqid = el.getAttribute('data-qid');
      var sq = findQuestion(sqid);
      if (!sq || !sq.isChoice) return true;
      var rt2 = state.paper.runtime;
      var sel = (rt2.selections[sqid] || []).slice();
      if (!sel.length) { toast('请先选择答案，再提交。', 'info'); return true; }
      rt2.submitted[sqid] = true;
      var si = questionIndex(sqid);
      replaceCard(si);
      var resultEl = doc.querySelector('#bq-' + si + ' .result-panel');
      if (resultEl) scrollToEl(resultEl, true, 'center');
      return true;
    }
    if (action === 'bank-redo') {
      e.preventDefault();
      if (!state.paper) return true;
      var rqid = el.getAttribute('data-qid');
      var rq = findQuestion(rqid);
      if (!rq) return true;
      var rt3 = state.paper.runtime;
      delete rt3.selections[rqid];
      delete rt3.submitted[rqid];
      delete rt3.revealed[rqid];
      var ri = questionIndex(rqid);
      replaceCard(ri);
      var cardEl = doc.getElementById('bq-' + ri);
      if (cardEl) scrollToEl(cardEl, true, 'start');
      return true;
    }
    if (action === 'bank-reveal') {
      e.preventDefault();
      if (!state.paper) return true;
      var vqid = el.getAttribute('data-qid');
      var vq = findQuestion(vqid);
      if (!vq) return true;
      state.paper.runtime.revealed[vqid] = true;
      var vi = questionIndex(vqid);
      replaceCard(vi);
      var ansEl = doc.getElementById('bq-answer-' + vi);
      if (ansEl) scrollToEl(ansEl, true, 'start');
      else { var c2 = doc.getElementById('bq-' + vi); if (c2) scrollToEl(c2, true, 'start'); }
      return true;
    }
    if (action === 'bank-reset-paper') {
      e.preventDefault();
      if (!state.paper || !state.manifest) return true;
      state.paper.runtime = { selections: {}, submitted: {}, revealed: {} };
      var body = doc.getElementById('bank-paper-body');
      if (body) {
        body.innerHTML = (state.paper.paper.questions || []).map(function (q, i) { return questionCardHtml(q, i, state.paper.paper, state.manifest); }).join('\n');
      }
      updatePaperToolbar();
      toast('已重置本卷作答，可重新开始自测。', 'info');
      var first = doc.getElementById('bq-0');
      if (first) scrollToEl(first, true, 'start');
      return true;
    }
    if (action === 'bank-jump') {
      e.preventDefault();
      var jt = doc.getElementById(el.getAttribute('data-target') || '');
      if (jt) scrollToEl(jt, true, 'start');
      return true;
    }
    return false;
  }

  win.GEWU_BANK = { render: render, handleClick: handleClick, cancel: cancel, version: '1.0.0' };
})();
