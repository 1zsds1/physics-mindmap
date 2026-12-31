/* 格物 · 个性化设置与试卷打开方式（独立增强层）
 * 纯前端、无外部依赖、无 fetch；设置保存在本机 localStorage 的独立 key，
 * 不写入旧版学习进度（gewu-physics:progress:v1），也不上传。
 * 加载顺序：prefs.js 在 bank.js 之前；bank.js 的试卷卡片与试卷页会调用本文件暴露的 API。
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'gewu-physics:prefs:v1';
  var DEFAULTS = {
    version: 2,
    width: 100,
    scale: 'standard',
    hideFooter: false,
    hideNotices: false,
    hidePaperAux: false,
    paperOpen: 'ask',
    hasChosen: false
  };
  var WIDTH_BASE = 1320;
  var WIDTH_MIN = 50;
  var WIDTH_MAX = 200;
  var LEGACY_WIDTHS = { narrow: 79, standard: 100, wide: 121, full: 200 };
  function normalizeWidth(v) {
    if (typeof v === 'string') {
      var s = v.trim();
      if (Object.prototype.hasOwnProperty.call(LEGACY_WIDTHS, s)) return LEGACY_WIDTHS[s];
      if (!s) return null;
      v = Number(s);
    }
    if (typeof v !== 'number' || !isFinite(v)) return null;
    v = Math.round(v);
    if (v < WIDTH_MIN) v = WIDTH_MIN;
    if (v > WIDTH_MAX) v = WIDTH_MAX;
    return v;
  }
  function widthPx(pct) {
    return Math.round(WIDTH_BASE * pct / 100);
  }
  var SCALES = {
    small: { label: '小', v: 0.9 },
    standard: { label: '标准', v: 1 },
    large: { label: '大', v: 1.15 },
    xlarge: { label: '特大', v: 1.3 }
  };
  var PAPER_MODES = ['ask', 'online', 'download'];

  var state = load();
  var ui = { panelOpen: false, choiceOpen: false, lastFocus: null, choice: { id: '', title: '', trigger: null }, lockY: null, lockHash: '' };
  var panelTimer = 0, choiceTimer = 0, savedTimer = 0, moTimer = 0;
  var settingsBtn, backdrop, panel, choiceOverlay, choiceCard, choicePaper, choiceLead, choiceFoot, savedEl;

  var ICON_X = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ICON_ONLINE = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2.2"/><path d="M8 21h8M12 17v4"/><path d="M7.5 12.5l2.5-2.5 2 2 4-4"/></svg>';
  var ICON_DOWNLOAD = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>';

  function clone(o) {
    var out = {};
    Object.keys(o).forEach(function (k) { out[k] = o[k]; });
    return out;
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function hasClass(el, name) { return !!(el && el.classList && el.classList.contains(name)); }

  /* ---------- 01 读取 / 校验 / 保存 ---------- */
  function load() {
    var s = clone(DEFAULTS);
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && typeof o === 'object') {
          var w = normalizeWidth(o.width);
          if (w != null) s.width = w;
          if (SCALES[o.scale]) s.scale = o.scale;
          s.hideFooter = !!o.hideFooter;
          s.hideNotices = !!o.hideNotices;
          s.hidePaperAux = !!o.hidePaperAux;
          if (PAPER_MODES.indexOf(o.paperOpen) !== -1) s.paperOpen = o.paperOpen;
          s.hasChosen = !!o.hasChosen || s.paperOpen !== 'ask';
        }
      }
    } catch (err) { /* file:// 或隐私模式下 localStorage 不可用时退回内存态 */ }
    return s;
  }
  function save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 2,
        width: state.width,
        scale: state.scale,
        hideFooter: !!state.hideFooter,
        hideNotices: !!state.hideNotices,
        hidePaperAux: !!state.hidePaperAux,
        paperOpen: state.paperOpen,
        hasChosen: !!state.hasChosen
      }));
    } catch (err) { /* 忽略写入失败，保留当前会话内存设置 */ }
  }
  function isCustomized() {
    return state.width !== DEFAULTS.width || state.scale !== DEFAULTS.scale ||
      state.hideFooter !== DEFAULTS.hideFooter || state.hideNotices !== DEFAULTS.hideNotices ||
      state.hidePaperAux !== DEFAULTS.hidePaperAux || state.paperOpen !== DEFAULTS.paperOpen ||
      state.hasChosen !== DEFAULTS.hasChosen;
  }

  /* ---------- 02 应用设置到页面 ---------- */
  function apply() {
    var root = document.documentElement;
    var normalizedWidth = normalizeWidth(state.width);
    var safeWidth = normalizedWidth == null ? DEFAULTS.width : normalizedWidth;
    var safeScale = SCALES[state.scale] ? state.scale : DEFAULTS.scale;
    var zoom = SCALES[safeScale].v;
    var target = widthPx(safeWidth);

    root.setAttribute('data-gw-width', String(safeWidth));
    root.setAttribute('data-gw-width-pct', String(safeWidth));
    root.setAttribute('data-gw-scale', safeScale);
    root.setAttribute('data-gw-hide-footer', state.hideFooter ? '1' : '0');
    root.setAttribute('data-gw-hide-notices', state.hideNotices ? '1' : '0');
    root.setAttribute('data-gw-hide-paper-aux', state.hidePaperAux ? '1' : '0');
    root.setAttribute('data-gw-customized', isCustomized() ? '1' : '0');

    root.style.setProperty('--gw-zoom', String(zoom));
    root.style.setProperty('--gw-shell-max', target + 'px');
    /* #app 以 zoom 缩放显示；内容容器设置 目标宽度 / zoom 的布局宽度，渲染后仍是目标宽度。
     * 页面可用宽度不足时，容器自身的 width:100% 会把 max-width 封顶到可用宽度，不产生横向滚动。 */
    root.style.setProperty('--gw-content-max-css', (target / zoom).toFixed(3) + 'px');
    refreshCardHints();
    refreshPaperModes();
  }

  /* ---------- 03 卡片文案与试卷页默认方式提示 ---------- */
  function cardGoHtml() {
    if (state.paperOpen === 'download') return '下载 Word 文档 <span aria-hidden="true">↓</span>';
    if (state.paperOpen === 'online') return '线上答题 <span aria-hidden="true">→</span>';
    return '线上答题 / 下载文档 <span aria-hidden="true">→</span>';
  }
  function paperOpenLabel() {
    if (state.paperOpen === 'download') return '下载 Word 文档';
    if (state.paperOpen === 'online') return '线上答题';
    return state.hasChosen ? '每次询问' : '每次询问（首次选择后记住）';
  }
  function paperOpenNote() {
    if (state.paperOpen === 'download') return '点试卷卡片直接下载；仍可进入试卷页开始答题';
    if (state.paperOpen === 'online') return '点试卷卡片直接进入作答页';
    return state.hasChosen ? '每次点试卷都会弹出两选一' : '首次点试卷会弹出两选一并记住';
  }
  function paperModeHtml() {
    return '<span class="gw-mode-dot" aria-hidden="true"></span>' +
      '<span>打开试卷默认：<b>' + paperOpenLabel() + '</b></span>' +
      '<span class="gw-mode-note">' + paperOpenNote() + '</span>' +
      '<button type="button" class="gw-mode-change" data-gw-open-prefs>更改</button>';
  }
  function refreshCardHints() {
    var cards = $all('.bank-paper-card');
    cards.forEach(function (card) {
      var mode = state.paperOpen;
      if (card.getAttribute('data-gw-default') === mode) return;
      card.setAttribute('data-gw-default', mode);
      var go = $('.bank-paper-go', card);
      if (go) go.innerHTML = cardGoHtml();
      var titleEl = $('.bank-paper-card-title', card);
      var title = titleEl ? titleEl.textContent.trim() : '';
      var qEl = $('.bank-paper-card-stats b', card);
      var qn = qEl ? qEl.textContent.trim() : '';
      var suffix = qn ? '（' + qn + ' 题）' : '';
      var label;
      if (mode === 'download') label = '下载 ' + title + ' 的 Word 文档' + suffix;
      else if (mode === 'online') label = '打开 ' + title + ' 在线答题' + suffix;
      else label = '打开 ' + title + suffix + '：选择线上答题或下载 Word 文档';
      // 保留卷级难度信息，避免偏好增强覆盖掉卡片原生的可访问名称。
      var diffBadge = $('.bank-diff-badge', card);
      var diffVal = diffBadge ? diffBadge.getAttribute('data-paper-difficulty') : '';
      var diffLabelEl = diffBadge ? $('.bank-diff-badge-text b', diffBadge) : null;
      var diffLabel = diffLabelEl ? diffLabelEl.textContent.trim() : '';
      if (diffVal && diffLabel) label += '，卷级难度 ' + diffVal + ' 星（' + diffLabel + '）';
      card.setAttribute('aria-label', label);
    });
  }
  function refreshPaperModes() {
    var hosts = $all('[data-gw-paper-mode]');
    var key = state.paperOpen + '|' + (state.hasChosen ? '1' : '0');
    hosts.forEach(function (host) {
      if (host.getAttribute('data-gw-mode') === key) return;
      host.innerHTML = paperModeHtml();
      host.setAttribute('data-gw-mode', key);
    });
  }
  function scheduleRefresh() {
    if (moTimer) return;
    moTimer = window.setTimeout(function () {
      moTimer = 0;
      refreshCardHints();
      refreshPaperModes();
    }, 0);
  }

  /* ---------- 04 提示与下载 ---------- */
  function notify(text, tone) {
    try {
      if (window.GEWU_APP && typeof window.GEWU_APP.toast === 'function') {
        window.GEWU_APP.toast(text, tone || 'info');
        return;
      }
    } catch (err) { /* 忽略 */ }
    try { console.info('[格物] ' + text); } catch (err2) {}
  }
  function safeFilePart(text) {
    var s = String(text == null ? '' : text);
    s = s.replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim();
    s = s.replace(/^\.+|\.+$/g, '');
    if (s.length > 56) s = s.slice(0, 56).trim();
    return s || '试卷';
  }
  function downloadDoc(id, title) {
    id = String(id == null ? '' : id).trim();
    if (!/^P\d{3}$/.test(id)) {
      notify('未找到该试卷的 Word 文档', 'error');
      return false;
    }
    var name = '格物真题-' + id + '-' + safeFilePart(title || id) + '.docx';
    var a = document.createElement('a');
    a.href = 'assets/bank/docs/' + id + '.docx';
    a.download = name;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    window.setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 1200);
    notify('已开始下载 Word 文档 · ' + name, 'info');
    return true;
  }

  /* ---------- 05 设置状态与界面同步 ---------- */
  function markSaved() {
    if (!savedEl) return;
    savedEl.classList.add('is-show');
    if (savedTimer) window.clearTimeout(savedTimer);
    savedTimer = window.setTimeout(function () { savedEl.classList.remove('is-show'); }, 1600);
  }
  function commit() {
    save();
    apply();
    syncUI();
    markSaved();
  }
  function setPref(key, value) {
    if (key === 'paperOpen') { setPaperOpen(value); return; }
    if (key === 'width') {
      var pct = normalizeWidth(value);
      if (pct == null) return;
      state.width = pct;
    }
    else if (key === 'scale') { if (!SCALES[value]) return; state.scale = value; }
    else if (key === 'hideFooter' || key === 'hideNotices' || key === 'hidePaperAux') { state[key] = !!value; }
    else return;
    commit();
  }
  function setPaperOpen(value) {
    if (PAPER_MODES.indexOf(value) === -1) return;
    state.paperOpen = value;
    state.hasChosen = true; /* 用户明确选定过打开方式（包括选择“每次询问”） */
    commit();
  }
  function resetPrefs() {
    state = clone(DEFAULTS);
    save();
    apply();
    syncUI();
    markSaved();
    notify('已恢复默认设置', 'success');
  }
  function syncUI() {
    $all('[data-gw-set]').forEach(function (btn) {
      var group = btn.getAttribute('data-gw-set');
      var active = state[group] === btn.getAttribute('data-gw-value');
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    $all('[data-gw-toggle]').forEach(function (inp) {
      var on = !!state[inp.getAttribute('data-gw-toggle')];
      inp.checked = on;
      var row = inp.closest('.gw-toggle-row');
      if (row) row.classList.toggle('is-on', on);
    });
    $all('.gw-radio-row').forEach(function (row) {
      var inp = $('input[name="gwPaperOpen"]', row);
      var on = !!inp && inp.value === state.paperOpen;
      if (inp) inp.checked = on;
      row.classList.toggle('is-active', on);
    });
    var widthText = state.width + '% · ' + widthPx(state.width) + 'px';
    $all('[data-gw-current="width"], [data-gw-width-value]').forEach(function (el) { el.textContent = widthText; });
    var wr = $('[data-gw-width-range]');
    if (wr) {
      var fill = ((state.width - WIDTH_MIN) / (WIDTH_MAX - WIDTH_MIN) * 100).toFixed(2) + '%';
      wr.value = String(state.width);
      wr.setAttribute('aria-valuetext', state.width + '%，' + widthPx(state.width) + 'px');
      wr.style.setProperty('--gw-width-fill', fill);
    }
    var sc = $('[data-gw-current="scale"]');
    if (sc) sc.textContent = SCALES[state.scale].label + ' · ' + Math.round(SCALES[state.scale].v * 100) + '%';
  }

  /* ---------- 06 注入设置抽屉与首次选择弹窗 DOM ---------- */
  function injectUI() {
    settingsBtn = document.getElementById('gwSettingsBtn');
    var root = document.createElement('div');
    root.id = 'gwLayerRoot';
    root.innerHTML =
      '<div class="gw-backdrop" id="gwPrefsBackdrop" hidden></div>' +
      '<aside class="gw-panel" id="gwPrefsPanel" role="dialog" aria-modal="true" aria-labelledby="gwPrefsTitle" aria-describedby="gwPrefsSub" tabindex="-1" hidden>' +
        '<div class="gw-panel-head">' +
          '<div class="gw-panel-head-row">' +
            '<div>' +
              '<span class="gw-panel-kicker">PERSONALIZE · 个性化</span>' +
              '<h2 class="gw-panel-title" id="gwPrefsTitle">个性化设置</h2>' +
              '<p class="gw-panel-sub" id="gwPrefsSub">只作用于本机当前浏览器，不会上传，也不影响旧版学习进度。</p>' +
            '</div>' +
            '<button type="button" class="gw-icon-btn" data-gw-close-prefs aria-label="关闭设置">' + ICON_X + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="gw-panel-body">' +
          '<section class="gw-section" aria-labelledby="gwSecScale">' +
            '<div class="gw-section-head"><h3 class="gw-section-title" id="gwSecScale"><span class="gw-section-no">01</span>字号与缩放</h3><span class="gw-section-current" data-gw-current="scale"></span></div>' +
            '<p class="gw-sec-desc">放大或缩小正文、题目与解析；顶部导航和页脚保持原尺寸，避免挤压导航。</p>' +
            '<div class="gw-seg" role="group" aria-label="字号与缩放">' +
              '<button type="button" class="gw-seg-btn" data-gw-set="scale" data-gw-value="small" aria-pressed="false"><span>小</span><span class="gw-seg-sub">90%</span></button>' +
              '<button type="button" class="gw-seg-btn" data-gw-set="scale" data-gw-value="standard" aria-pressed="false"><span>标准</span><span class="gw-seg-sub">100%</span></button>' +
              '<button type="button" class="gw-seg-btn" data-gw-set="scale" data-gw-value="large" aria-pressed="false"><span>大</span><span class="gw-seg-sub">115%</span></button>' +
              '<button type="button" class="gw-seg-btn" data-gw-set="scale" data-gw-value="xlarge" aria-pressed="false"><span>特大</span><span class="gw-seg-sub">130%</span></button>' +
            '</div>' +
          '</section>' +
          '<section class="gw-section" aria-labelledby="gwSecWidth">' +
            '<div class="gw-section-head"><h3 class="gw-section-title" id="gwSecWidth"><span class="gw-section-no">02</span>阅读区宽度</h3><span class="gw-section-current" data-gw-current="width"></span></div>' +
            '<p class="gw-sec-desc">以标准 1320px 为 100%，拖动滑块在 50%–200% 间连续调节；页头、页脚与正文同步宽度。</p>' +
            '<div class="gw-width-control">' +
              '<div class="gw-width-head"><span class="gw-width-edge">50%</span><output class="gw-width-value" data-gw-width-value for="gwWidthRange"></output><span class="gw-width-edge">200%</span></div>' +
              '<input type="range" id="gwWidthRange" class="gw-range" data-gw-width-range min="50" max="200" step="1" value="100" aria-label="阅读区宽度百分比（以 1320px 为 100%）" aria-valuetext="100%，1320px" aria-describedby="gwWidthHint" autocomplete="off">' +
              '<div class="gw-width-scale" aria-hidden="true"><span>50%</span><span>标准 100%</span><span>200%</span></div>' +
            '</div>' +
            '<p class="gw-width-note" id="gwWidthHint">50% = 660px，100% = 1320px，200% = 2640px；超过页面可用宽度时自动封顶，不产生横向滚动。</p>' +
          '</section>' +
          '<section class="gw-section" aria-labelledby="gwSecHide">' +
            '<div class="gw-section-head"><h3 class="gw-section-title" id="gwSecHide"><span class="gw-section-no">03</span>隐藏不必要的内容</h3></div>' +
            '<p class="gw-sec-desc">默认全部显示，按需开启；题目、答案与解析不会被隐藏。</p>' +
            '<div class="gw-toggle-list">' +
              '<label class="gw-toggle-row"><input class="gw-switch-input" type="checkbox" data-gw-toggle="hideFooter"><span class="gw-switch-track" aria-hidden="true"><span class="gw-switch-thumb"></span></span><span class="gw-toggle-copy"><span class="gw-toggle-title">隐藏页脚</span><span class="gw-toggle-desc">收起页面底部的品牌说明、题源统计与注记。</span></span></label>' +
              '<label class="gw-toggle-row"><input class="gw-switch-input" type="checkbox" data-gw-toggle="hideNotices"><span class="gw-switch-track" aria-hidden="true"><span class="gw-switch-thumb"></span></span><span class="gw-toggle-copy"><span class="gw-toggle-title">隐藏提示条与说明</span><span class="gw-toggle-desc">收起存储提醒、作答说明、数据口径说明与题号说明。</span></span></label>' +
              '<label class="gw-toggle-row"><input class="gw-switch-input" type="checkbox" data-gw-toggle="hidePaperAux"><span class="gw-switch-track" aria-hidden="true"><span class="gw-switch-thumb"></span></span><span class="gw-toggle-copy"><span class="gw-toggle-title">隐藏试卷内辅助区块</span><span class="gw-toggle-desc">收起答题卡与题号跳转、卷级核验、归档信息、作答提示与页尾导航；保留命题瑕疵警示。</span></span></label>' +
            '</div>' +
          '</section>' +
          '<section class="gw-section" aria-labelledby="gwSecOpen">' +
            '<div class="gw-section-head"><h3 class="gw-section-title" id="gwSecOpen"><span class="gw-section-no">04</span>打开试卷的默认方式</h3></div>' +
            '<p class="gw-sec-desc">首次点试卷卡片时会弹出两选一；选择结果会自动记为默认。之后可随时在这里更改，或恢复为每次询问。</p>' +
            '<div class="gw-radio-list" role="radiogroup" aria-label="打开试卷的默认方式">' +
              '<label class="gw-radio-row"><input class="gw-radio-input" type="radio" name="gwPaperOpen" value="ask"><span class="gw-radio-dot" aria-hidden="true"></span><span class="gw-radio-copy"><span class="gw-radio-title">每次询问</span><span class="gw-radio-desc">每次点击试卷卡片都弹出“线上答题 / 下载 Word 文档”两选一；本次选择不改变默认。</span></span></label>' +
              '<label class="gw-radio-row"><input class="gw-radio-input" type="radio" name="gwPaperOpen" value="online"><span class="gw-radio-dot" aria-hidden="true"></span><span class="gw-radio-copy"><span class="gw-radio-title">直接线上答题</span><span class="gw-radio-desc">点击试卷卡片直接进入试卷页，可在线自测并查看答案与解析。</span></span></label>' +
              '<label class="gw-radio-row"><input class="gw-radio-input" type="radio" name="gwPaperOpen" value="download"><span class="gw-radio-dot" aria-hidden="true"></span><span class="gw-radio-copy"><span class="gw-radio-title">直接下载 Word 文档</span><span class="gw-radio-desc">点击试卷卡片直接下载 .docx（含题目、答案、解析、公式与配图）；试卷页仍保留“开始答题”。</span></span></label>' +
            '</div>' +
          '</section>' +
        '</div>' +
        '<div class="gw-panel-foot">' +
          '<div class="gw-panel-foot-note"><span class="gw-saved" data-gw-saved aria-live="polite">已保存 ✓</span><span> · 改动即时生效</span></div>' +
          '<div class="gw-panel-foot-actions"><button type="button" class="gw-btn gw-btn-quiet" data-gw-reset>恢复默认</button><button type="button" class="gw-btn gw-btn-primary" data-gw-close-prefs>完成</button></div>' +
        '</div>' +
      '</aside>' +
      '<div class="gw-choice-overlay" id="gwChoiceOverlay" hidden>' +
        '<div class="gw-choice-card" role="dialog" aria-modal="true" aria-labelledby="gwChoiceTitle" aria-describedby="gwChoiceLead" tabindex="-1">' +
          '<div class="gw-choice-head">' +
            '<div><span class="gw-choice-kicker">OPEN PAPER · 打开试卷</span><h2 class="gw-choice-title" id="gwChoiceTitle">选择打开方式</h2></div>' +
            '<button type="button" class="gw-icon-btn" data-gw-choice-cancel aria-label="取消">' + ICON_X + '</button>' +
          '</div>' +
          '<p class="gw-choice-paper"><span class="gw-choice-paper-label">试卷</span><b data-gw-choice-paper></b></p>' +
          '<p class="gw-choice-lead" id="gwChoiceLead" data-gw-choice-lead></p>' +
          '<div class="gw-choice-options">' +
            '<button type="button" class="gw-pick gw-pick-online" data-gw-pick="online"><span class="gw-pick-ico" aria-hidden="true">' + ICON_ONLINE + '</span><span class="gw-pick-copy"><span class="gw-pick-title">线上答题</span><span class="gw-pick-desc">进入试卷页，逐题作答、自测判分，并查看参考答案与详细解析。</span></span><span class="gw-pick-arrow" aria-hidden="true">→</span></button>' +
            '<button type="button" class="gw-pick gw-pick-download" data-gw-pick="download"><span class="gw-pick-ico" aria-hidden="true">' + ICON_DOWNLOAD + '</span><span class="gw-pick-copy"><span class="gw-pick-title">下载 Word 文档</span><span class="gw-pick-desc">下载 .docx 文件：含题目、答案与解析，公式为 Word 原生公式，配图已内嵌，可离线打印或编辑。</span></span><span class="gw-pick-arrow" aria-hidden="true">↓</span></button>' +
          '</div>' +
          '<p class="gw-choice-foot" data-gw-choice-foot></p>' +
        '</div>' +
      '</div>';
    while (root.firstChild) document.body.appendChild(root.firstChild);
    if (root.parentNode) root.parentNode.removeChild(root);

    backdrop = document.getElementById('gwPrefsBackdrop');
    panel = document.getElementById('gwPrefsPanel');
    choiceOverlay = document.getElementById('gwChoiceOverlay');
    choiceCard = $('.gw-choice-card', choiceOverlay);
    choicePaper = $('[data-gw-choice-paper]', choiceOverlay);
    choiceLead = $('[data-gw-choice-lead]', choiceOverlay);
    choiceFoot = $('[data-gw-choice-foot]', choiceOverlay);
    savedEl = $('[data-gw-saved]', panel);
  }

  /* ---------- 07 抽屉与弹窗的打开 / 关闭 / 焦点管理 ---------- */
  function focusables(root) {
    var list = root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
    return Array.prototype.filter.call(list, function (el) {
      return !el.hidden && el.offsetParent !== null;
    });
  }
  function trapTab(e, root) {
    if (e.key !== 'Tab') return;
    var f = focusables(root);
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1], active = document.activeElement;
    if (e.shiftKey) {
      if (active === first || !root.contains(active)) { e.preventDefault(); last.focus(); }
    } else if (active === last) {
      e.preventDefault(); first.focus();
    }
  }
  /* 真实移动浏览器里 position:fixed 与 html/body overflow:hidden 锁滚动并不可靠：
   * 页面一滚动，fixed 抽屉会跟着整块位移（页脚卡在屏幕中间、下方是空白）。
   * 打开抽屉/两选一时把 body 固定在原滚动位置并让文档回到顶部，再用 visualViewport
   * 把浮层的 top/height 钉在可见视口；关闭后按原位置恢复滚动。 */
  function viewportBox() {
    var vv = window.visualViewport;
    if (vv && isFinite(vv.height) && vv.height > 0) {
      return { top: Math.max(0, vv.offsetTop || 0), height: vv.height };
    }
    return { top: 0, height: window.innerHeight || document.documentElement.clientHeight || 0 };
  }
  function syncFloatingLayers() {
    var box = viewportBox();
    var top = Math.round(box.top) + 'px';
    var height = Math.round(box.height) + 'px';
    if (ui.panelOpen) {
      if (panel) { panel.style.top = top; panel.style.height = height; panel.style.bottom = 'auto'; }
      if (backdrop) { backdrop.style.top = top; backdrop.style.height = height; backdrop.style.bottom = 'auto'; }
    }
    if (ui.choiceOpen && choiceOverlay) {
      choiceOverlay.style.top = top;
      choiceOverlay.style.height = height;
      choiceOverlay.style.bottom = 'auto';
    }
  }
  function lockPage() {
    if (ui.lockY != null) return;
    ui.lockY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    ui.lockHash = location.hash || '';
    document.body.style.top = (-ui.lockY) + 'px';
    document.body.classList.add('gw-scroll-lock');
    document.documentElement.classList.add('gw-overlay-open');
    try { window.scrollTo(0, 0); } catch (err) {}
  }
  function unlockPage() {
    if (ui.lockY == null) return;
    var y = ui.lockY;
    var oldHash = ui.lockHash;
    ui.lockY = null;
    ui.lockHash = '';
    document.body.classList.remove('gw-scroll-lock');
    document.body.style.top = '';
    document.documentElement.classList.remove('gw-overlay-open');
    if ((location.hash || '') === oldHash && y > 0) {
      try { window.scrollTo(0, y); } catch (err) {}
    }
  }
  function openPanel(trigger) {
    if (ui.panelOpen) return;
    ui.lastFocus = trigger || document.activeElement;
    if (ui.choiceOpen) closeChoice(false);
    if (panelTimer) { window.clearTimeout(panelTimer); panelTimer = 0; }
    ui.panelOpen = true;
    lockPage();
    backdrop.hidden = false;
    panel.hidden = false;
    syncFloatingLayers();
    void panel.offsetWidth;
    backdrop.classList.add('is-open');
    panel.classList.add('is-open');
    settingsBtn.setAttribute('aria-expanded', 'true');
    syncUI();
    var panelBody = $('.gw-panel-body', panel);
    if (panelBody) panelBody.scrollTop = 0;
    try { panel.focus({ preventScroll: true }); } catch (err) { panel.focus(); }
    syncFloatingLayers();
  }
  function closePanel(restoreFocus) {
    if (!ui.panelOpen) return;
    ui.panelOpen = false;
    panel.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    settingsBtn.setAttribute('aria-expanded', 'false');
    if (!ui.choiceOpen) unlockPage();
    if (panelTimer) window.clearTimeout(panelTimer);
    panelTimer = window.setTimeout(function () {
      panelTimer = 0;
      if (!ui.panelOpen) { panel.hidden = true; backdrop.hidden = true; }
    }, 390);
    if (restoreFocus) {
      var el = ui.lastFocus;
      if (el && el.isConnected && typeof el.focus === 'function') { try { el.focus({ preventScroll: true }); } catch (err) {} }
      else if (settingsBtn) { try { settingsBtn.focus({ preventScroll: true }); } catch (err2) {} }
    }
  }
  function openChoice(opts) {
    opts = opts || {};
    ui.choice = { id: String(opts.id || ''), title: String(opts.title || ''), trigger: opts.trigger || document.activeElement };
    var first = !state.hasChosen;
    choicePaper.textContent = ui.choice.title || ('试卷 ' + ui.choice.id);
    choiceLead.textContent = first
      ? '这是你第一次打开试卷，请选择打开方式。首次选择会自动记为默认，之后点击试卷卡片将直接执行默认方式。'
      : '请选择本次打开试卷的方式。';
    choiceFoot.innerHTML = first
      ? '<b>首次选择会记为默认</b>，可在左上角“设置”中随时更改或恢复为“每次询问”。'
      : '<b>当前为“每次询问”模式：</b>本次选择只对当前试卷生效，不会改变默认方式。';
    if (choiceTimer) { window.clearTimeout(choiceTimer); choiceTimer = 0; }
    ui.choiceOpen = true;
    lockPage();
    choiceOverlay.hidden = false;
    syncFloatingLayers();
    void choiceOverlay.offsetWidth;
    choiceOverlay.classList.add('is-open');
    window.setTimeout(function () {
      if (!ui.choiceOpen) return;
      var pick = $('.gw-pick', choiceOverlay);
      if (pick) { try { pick.focus({ preventScroll: true }); } catch (err) { pick.focus(); } }
    }, 70);
  }
  function closeChoice(restoreFocus) {
    if (!ui.choiceOpen) return;
    ui.choiceOpen = false;
    choiceOverlay.classList.remove('is-open');
    if (choiceTimer) window.clearTimeout(choiceTimer);
    choiceTimer = window.setTimeout(function () {
      choiceTimer = 0;
      if (!ui.choiceOpen) choiceOverlay.hidden = true;
    }, 300);
    if (!ui.panelOpen) unlockPage();
    if (restoreFocus) {
      var el = ui.choice.trigger;
      if (el && el.isConnected && typeof el.focus === 'function') { try { el.focus({ preventScroll: true }); } catch (err) {} }
      else if (settingsBtn) { try { settingsBtn.focus({ preventScroll: true }); } catch (err2) {} }
    }
  }
  function pickChoice(mode) {
    if (!ui.choiceOpen || (mode !== 'online' && mode !== 'download')) return;
    var c = ui.choice;
    var remember = state.paperOpen === 'ask' && !state.hasChosen;
    closeChoice(false);
    if (remember) {
      state.paperOpen = mode;
      state.hasChosen = true;
      save();
      apply();
      syncUI();
    }
    if (mode === 'download') {
      downloadDoc(c.id, c.title);
      if (c.trigger && c.trigger.isConnected) {
        window.setTimeout(function () { try { c.trigger.focus({ preventScroll: true }); } catch (err) {} }, 60);
      }
    } else {
      location.hash = '#/bank/paper/' + encodeURIComponent(c.id);
    }
  }

  /* ---------- 08 事件绑定 ---------- */
  function onDocClick(e) {
    var t = e.target;
    if (!t || !t.closest) return;

    if (t.closest('#gwSettingsBtn')) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      if (ui.panelOpen) closePanel(true); else openPanel(t.closest('#gwSettingsBtn'));
      return;
    }

    var card = t.closest('.bank-paper-card');
    if (card) {
      if (e.defaultPrevented) return;
      if (e.button != null && e.button !== 0) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; /* 保留新标签页/新窗口打开 */
      if (ui.panelOpen || ui.choiceOpen) { e.preventDefault(); return; }
      var mode = state.paperOpen;
      if (mode === 'online') return; /* 走原锚点跳转 */
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      var id = card.getAttribute('data-paper-id') || '';
      var titleEl = $('.bank-paper-card-title', card);
      var title = titleEl ? titleEl.textContent.trim() : '';
      if (mode === 'download') {
        downloadDoc(id, title);
      } else {
        openChoice({ id: id, title: title, trigger: card });
      }
      return;
    }

    var openBtn = t.closest('[data-gw-open-prefs]');
    if (openBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      openPanel(openBtn);
      return;
    }

    var dlBtn = t.closest('[data-gw-download-doc]');
    if (dlBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      downloadDoc(dlBtn.getAttribute('data-gw-download-doc'), dlBtn.getAttribute('data-gw-doc-title') || '');
      return;
    }

    if (t.closest('[data-gw-close-prefs]')) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      closePanel(true);
      return;
    }
    if (t.closest('[data-gw-reset]')) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      resetPrefs();
      return;
    }
    if (t.closest('[data-gw-choice-cancel]')) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      closeChoice(true);
      return;
    }
    var pick = t.closest('[data-gw-pick]');
    if (pick) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      pickChoice(pick.getAttribute('data-gw-pick'));
      return;
    }
    if (t.id === 'gwChoiceOverlay') {
      e.preventDefault();
      closeChoice(true);
      return;
    }
    if (t.id === 'gwPrefsBackdrop') {
      e.preventDefault();
      closePanel(true);
      return;
    }
  }
  function onDocKeydown(e) {
    if (e.key === 'Escape') {
      if (ui.choiceOpen) { e.preventDefault(); e.stopPropagation(); closeChoice(true); return; }
      if (ui.panelOpen) { e.preventDefault(); e.stopPropagation(); closePanel(true); return; }
      return;
    }
    if (e.key === 'Tab') {
      if (ui.choiceOpen) trapTab(e, choiceCard);
      else if (ui.panelOpen) trapTab(e, panel);
    }
  }
  function bindUI() {
    document.addEventListener('click', onDocClick, true);
    document.addEventListener('keydown', onDocKeydown, true);

    panel.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-gw-set]') : null;
      if (!btn || !panel.contains(btn)) return;
      setPref(btn.getAttribute('data-gw-set'), btn.getAttribute('data-gw-value'));
    });
    panel.addEventListener('input', function (e) {
      var t = e.target;
      if (t && t.matches && t.matches('[data-gw-width-range]')) setPref('width', t.value);
    });
    panel.addEventListener('change', function (e) {
      var t = e.target;
      if (!t) return;
      if (t.matches && t.matches('[data-gw-toggle]')) {
        setPref(t.getAttribute('data-gw-toggle'), !!t.checked);
      } else if (t.name === 'gwPaperOpen') {
        setPaperOpen(t.value);
      } else if (t.matches && t.matches('[data-gw-width-range]')) {
        setPref('width', t.value);
      }
    });

    window.addEventListener('storage', function (e) {
      if (e.key !== STORAGE_KEY) return;
      state = load();
      apply();
      syncUI();
    });
    window.addEventListener('hashchange', function () {
      if (ui.panelOpen) closePanel(false);
      if (ui.choiceOpen) closeChoice(false);
      scheduleRefresh();
    });
    function onViewportChange() {
      if (ui.panelOpen || ui.choiceOpen) syncFloatingLayers();
    }
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('orientationchange', function () { window.setTimeout(onViewportChange, 160); });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', onViewportChange);
      window.visualViewport.addEventListener('scroll', onViewportChange);
    }

    var appEl = document.getElementById('app');
    if (appEl && window.MutationObserver) {
      new MutationObserver(scheduleRefresh).observe(appEl, { childList: true, subtree: true });
    }
  }

  /* ---------- 09 初始化 ---------- */
  function init() {
    injectUI();
    if (!settingsBtn || !panel || !backdrop || !choiceOverlay) return;
    bindUI();
    apply();
    syncUI();
  }

  window.GEWU_PREFS = {
    version: '1.1.0',
    STORAGE_KEY: STORAGE_KEY,
    get: function () { return clone(state); },
    set: setPref,
    widthPx: widthPx,
    widthRange: { min: WIDTH_MIN, max: WIDTH_MAX, base: WIDTH_BASE },
    reset: resetPrefs,
    open: openPanel,
    close: closePanel,
    apply: apply,
    cardGoHtml: cardGoHtml,
    paperModeHtml: paperModeHtml,
    downloadDoc: downloadDoc,
    openChoice: openChoice,
    pick: pickChoice,
    refresh: scheduleRefresh
  };

  init();
})();
