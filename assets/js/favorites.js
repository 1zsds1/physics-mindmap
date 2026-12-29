/* 格物 · 真题库收藏夹（经典脚本，无外链、无 fetch；收藏只保存在本机 localStorage） */
(function () {
  'use strict';
  var STORAGE_KEY = 'gewu-physics:favorites:v1';
  var LIMIT = 20;
  var doc = document;
  var win = window;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(name, size) {
    try {
      if (win.GEWU_ICONS && typeof win.GEWU_ICONS.get === 'function') return win.GEWU_ICONS.get(name, size || 14, '');
    } catch (e) {}
    return '';
  }
  function now() { return Date.now(); }
  function uid() {
    return 'f-' + now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }
  function defaultFolder() { return { id: 'f-default', name: '默认收藏夹', createdAt: now() }; }
  function cleanName(raw) { return String(raw == null ? '' : raw).replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function nameLen(s) { return Array.prototype.slice.call(String(s)).length; }
  function clone(o) { try { return JSON.parse(JSON.stringify(o)); } catch (e) { return o; } }
  function closest(el, sel) {
    while (el && el.nodeType === 1) {
      if (el.matches ? el.matches(sel) : (el.msMatchesSelector && el.msMatchesSelector(sel))) return el;
      el = el.parentElement;
    }
    return null;
  }
  function toast(msg, tone) {
    try {
      if (win.GEWU_APP && typeof win.GEWU_APP.toast === 'function') { win.GEWU_APP.toast(msg, tone || 'success'); return; }
    } catch (e) {}
    try { if (typeof win.console !== 'undefined') win.console.log('[favorites] ' + msg); } catch (e2) {}
  }

  function normalize(raw) {
    var out = { version: 1, folders: [], items: {} };
    if (!raw || typeof raw !== 'object') raw = {};
    var seenFolders = {};
    var seenNames = {};
    var folders = Array.isArray(raw.folders) ? raw.folders : [];
    folders.forEach(function (f) {
      if (!f || typeof f !== 'object') return;
      var id = String(f.id || '').trim();
      var name = cleanName(f.name).slice(0, LIMIT);
      if (!id || seenFolders[id] || !name) return;
      var key = name.toLowerCase();
      if (seenNames[key]) return;
      seenFolders[id] = true; seenNames[key] = true;
      out.folders.push({ id: id, name: name, createdAt: Number(f.createdAt) || now() });
    });
    if (!out.folders.length) out.folders.push(defaultFolder());
    var items = raw.items && typeof raw.items === 'object' ? raw.items : {};
    Object.keys(items).forEach(function (qid) {
      var it = items[qid];
      if (!it || typeof it !== 'object') return;
      var ids = Array.isArray(it.folderIds) ? it.folderIds : [];
      var valid = [];
      ids.forEach(function (id) { if (seenFolders[id] && valid.indexOf(id) < 0) valid.push(id); });
      if (!valid.length) return;
      out.items[qid] = {
        qid: String(it.qid || qid),
        paperId: String(it.paperId || ''),
        title: String(it.title || ''),
        shortTitle: String(it.shortTitle || ''),
        year: it.year != null ? it.year : '',
        index: it.index != null && isFinite(Number(it.index)) ? Number(it.index) : null,
        number: it.number != null ? it.number : '',
        type: String(it.type || ''),
        isChoice: !!it.isChoice,
        topicId: String(it.topicId || ''),
        topicTitle: String(it.topicTitle || ''),
        stem: String(it.stem || ''),
        createdAt: Number(it.createdAt) || now(),
        updatedAt: Number(it.updatedAt) || Number(it.createdAt) || now(),
        folderIds: valid
      };
    });
    return out;
  }
  function load() {
    var raw = null;
    try { raw = JSON.parse(win.localStorage.getItem(STORAGE_KEY) || 'null'); } catch (e) { raw = null; }
    return normalize(raw);
  }
  function save() {
    try { win.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); return true; } catch (e) { return false; }
  }

  var state = load();
  var contexts = {};
  var ui = { modal: null, lastFocus: null, confirmDelete: null, closeTimer: 0, confirmTimer: 0, focusSel: '' };

  function folderById(id) {
    for (var i = 0; i < state.folders.length; i++) if (state.folders[i].id === id) return state.folders[i];
    return null;
  }
  function countInFolder(id) {
    var n = 0;
    Object.keys(state.items).forEach(function (qid) { if (state.items[qid].folderIds.indexOf(id) >= 0) n++; });
    return n;
  }
  function summary() { return { folders: state.folders.length, items: Object.keys(state.items).length }; }
  function sortedItems() {
    return Object.keys(state.items).map(function (qid) { return state.items[qid]; }).sort(function (a, b) {
      return (b.updatedAt || 0) - (a.updatedAt || 0) || String(a.qid).localeCompare(String(b.qid));
    });
  }
  function validateName(raw, exceptId) {
    var name = cleanName(raw);
    if (!name) return { name: name, error: '请输入收藏夹名称。' };
    if (nameLen(name) > LIMIT) return { name: name, error: '收藏夹名称最多 ' + LIMIT + ' 个字。' };
    var low = name.toLowerCase();
    for (var i = 0; i < state.folders.length; i++) {
      var f = state.folders[i];
      if (f.id !== exceptId && f.name.toLowerCase() === low) return { name: name, error: '已有同名收藏夹「' + f.name + '」，请换一个名称。' };
    }
    return { name: name, error: '' };
  }

  function makeExcerpt(html) {
    var text = '';
    try {
      var tpl = doc.createElement('template');
      tpl.innerHTML = String(html || '');
      // 收藏摘要只保留可读文字：公式整体记为“［公式］”。KaTeX 的 MathML/HTML 双份结构里含
      // 不可见占位（mphantom/color:transparent），直接取 textContent 会得到错乱的上下标字符。
      var maths = tpl.content.querySelectorAll('.katex, .katex-display');
      Array.prototype.forEach.call(maths, function (n) {
        if (n.parentNode) n.parentNode.replaceChild(doc.createTextNode('［公式］'), n);
      });
      var junk = tpl.content.querySelectorAll('.katex-mathml, math, annotation, script, style, .visually-hidden, .sr-only');
      Array.prototype.forEach.call(junk, function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
      var imgs = tpl.content.querySelectorAll('img');
      Array.prototype.forEach.call(imgs, function (im) {
        if (im.parentNode) im.parentNode.replaceChild(doc.createTextNode('［图］'), im);
      });
      text = tpl.content.textContent || '';
    } catch (e) { text = String(html || '').replace(/<[^>]+>/g, ' '); }
    text = text.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim().replace(/^[:：]\s*/, '');
    if (!text) text = '（本题题干以公式或图片为主，请点开原卷查看完整内容）';
    var chars = Array.prototype.slice.call(text);
    if (chars.length > 150) text = chars.slice(0, 150).join('') + '…';
    return text;
  }
  function ctxFromItem(it) {
    return { qid: it.qid, paperId: it.paperId, title: it.title || it.shortTitle || '', shortTitle: it.shortTitle || it.title || '', year: it.year, index: it.index, number: it.number, type: it.type, isChoice: it.isChoice, topicId: it.topicId, topicTitle: it.topicTitle, stemHtml: '' };
  }
  function itemContext(qid) {
    if (contexts[qid]) return contexts[qid];
    if (state.items[qid]) return ctxFromItem(state.items[qid]);
    return null;
  }

  function buttonHtml(ctx) {
    if (!ctx || !ctx.qid) return '';
    contexts[ctx.qid] = ctx;
    var on = !!state.items[ctx.qid];
    var qn = ctx.index != null ? Number(ctx.index) + 1 : '';
    var what = (ctx.title || ctx.shortTitle || '') + (qn ? ' 第 ' + qn + ' 题' : '');
    var aria = on ? ('已收藏，点击调整收藏夹：' + what) : ('收藏本题：' + what);
    return '<button type="button" class="fav-toggle' + (on ? ' is-on' : '') + '" data-fav-toggle="1" data-fav-qid="' + esc(ctx.qid) + '" aria-haspopup="dialog" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(aria) + '" title="' + esc(on ? '已收藏 · 点击调整收藏夹' : '收藏到收藏夹') + '">' + icon('star', 14) + '<span class="fav-toggle-label">' + (on ? '已收藏' : '收藏') + '</span></button>';
  }
  function refreshButtons(root) {
    var scope = root || doc;
    var btns = scope.querySelectorAll ? scope.querySelectorAll('[data-fav-toggle]') : [];
    Array.prototype.forEach.call(btns, function (b) {
      var qid = b.getAttribute('data-fav-qid');
      var on = !!state.items[qid];
      var ctx = itemContext(qid);
      var qn = ctx && ctx.index != null ? Number(ctx.index) + 1 : '';
      var what = ctx ? ((ctx.title || ctx.shortTitle || '') + (qn ? ' 第 ' + qn + ' 题' : '')) : '';
      if (on) b.classList.add('is-on'); else b.classList.remove('is-on');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', on ? ('已收藏，点击调整收藏夹：' + what) : ('收藏本题：' + what));
      b.setAttribute('title', on ? '已收藏 · 点击调整收藏夹' : '收藏到收藏夹');
      var lbl = b.querySelector('.fav-toggle-label');
      if (lbl) lbl.textContent = on ? '已收藏' : '收藏';
    });
  }
  function refresh() {
    state = load();
    refreshButtons();
    syncPage();
  }
  function syncPage() {
    if (doc.querySelector('[data-bank-view="favorites"]') && win.GEWU_BANK && typeof win.GEWU_BANK.refresh === 'function') {
      try { win.GEWU_BANK.refresh(); } catch (e) {}
    }
  }
  function onChangePage() {
    state = load();
    refreshButtons();
    syncPage();
  }

  /* ============================== 页面 ============================== */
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
  function itemCardHtml(it) {
    var qn = it.index != null ? Number(it.index) + 1 : null;
    var folders = it.folderIds.map(function (id) { var f = folderById(id); return f ? '<span class="fav-folder-chip">' + esc(f.name) + '</span>' : ''; }).join('');
    var backHref = '#/bank/paper/' + encodeURIComponent(it.paperId) + (it.index != null ? '/q/' + encodeURIComponent(String(it.index)) : '');
    var topic = it.topicId ? (it.topicId + (it.topicTitle ? ' · ' + it.topicTitle : '')) : '';
    return '<article class="fav-item-card" data-fav-item="' + esc(it.qid) + '">' +
      '<div class="fav-item-top"><span class="fav-item-paper">' + icon('book', 14) + '<span>' + esc(it.title || it.shortTitle || '未知试卷') + (qn != null ? ' · 第 ' + qn + ' 题' : '') + '</span></span><span class="fav-item-type">' + esc(it.type || (it.isChoice ? '选择题' : '综合题')) + '</span></div>' +
      '<div class="fav-item-meta">' + (it.year ? '<span class="fav-item-year">' + esc(it.year) + '</span>' : '') + (topic ? '<span class="fav-item-topic">' + icon('layers', 12) + '<span>' + esc(topic) + '</span></span>' : '') + '</div>' +
      '<p class="fav-item-stem">' + esc(it.stem || '（点开原卷查看完整题干）') + '</p>' +
      '<div class="fav-item-folders"><span class="fav-item-folders-label">' + icon('folder', 13) + '<span>所属收藏夹</span></span>' + folders + '</div>' +
      '<div class="fav-item-foot">' +
        '<a class="btn btn-primary fav-back-link" href="' + backHref + '" data-fav-back="' + esc(it.qid) + '">' + icon('arrowRight', 14) + '<span>回到原卷' + (qn != null ? '第 ' + qn + ' 题' : '') + '</span></a>' +
        '<button type="button" class="btn btn-ghost fav-edit-btn" data-fav-edit="' + esc(it.qid) + '" aria-haspopup="dialog">' + icon('folder', 14) + '<span>调整收藏夹</span></button>' +
        '<button type="button" class="btn btn-ghost fav-remove-btn" data-fav-remove="' + esc(it.qid) + '">' + icon('x', 14) + '<span>取消收藏</span></button>' +
      '</div></article>';
  }
  function emptyAllHtml() {
    return '<section class="bank-panel fav-empty" data-fav-empty="all"><span class="fav-empty-ico">' + icon('star', 30) + '</span><h2>还没有收藏题目</h2>' +
      '<p>在任意试卷里，点击题卡右上角的<b>「收藏」</b>按钮，勾选一个或多个收藏夹，再点“完成”即可。一道题可以同时放进多个收藏夹；收藏夹里的每道题都能一键跳回原卷对应题。</p>' +
      '<div class="fav-empty-actions"><a class="btn btn-primary" href="#/bank">' + icon('map', 15) + '<span>去真题库找题</span></a><a class="btn btn-ghost" href="#/bank/year/2026">' + icon('clock', 15) + '<span>按年份浏览试卷</span></a><button type="button" class="btn btn-ghost" data-fav-manage-folders>' + icon('folder', 15) + '<span>管理收藏夹</span></button></div>' +
      '<p class="fav-local-note">' + icon('info', 13) + '<span>收藏只保存在本机当前浏览器，不上传、不写入旧版学习进度；清除浏览器数据会一并清除。</span></p></section>';
  }
  function emptyFolderHtml(folder) {
    return '<section class="bank-panel fav-empty" data-fav-empty="folder"><span class="fav-empty-ico">' + icon('folder', 28) + '</span><h2>「' + esc(folder.name) + '」里还没有题目</h2>' +
      '<p>在试卷题卡上点「收藏」时勾选这个收藏夹，或把已有题目“调整收藏夹”移到这里。</p>' +
      '<div class="fav-empty-actions"><a class="btn btn-primary" href="#/bank/favorites">' + icon('arrowLeft', 14) + '<span>查看全部收藏</span></a><a class="btn btn-ghost" href="#/bank">' + icon('map', 15) + '<span>去真题库找题</span></a></div></section>';
  }
  function pageHtml(m, folderId) {
    var all = sortedItems();
    var total = all.length;
    var active = folderId ? folderById(folderId) : null;
    var missingFolder = !!(folderId && !active);
    var items = active ? all.filter(function (it) { return it.folderIds.indexOf(active.id) >= 0; }) : all;
    var tabs = '<div class="fav-tabs" role="group" aria-label="按收藏夹筛选">' +
      '<a class="fav-tab' + (!active ? ' is-active' : '') + '" href="#/bank/favorites" data-fav-folder-tab="all"' + (!active ? ' aria-current="page"' : '') + '>' + icon('layers', 14) + '<span>全部</span><span class="fav-tab-count">' + total + '</span></a>' +
      state.folders.map(function (f) {
        var n = countInFolder(f.id);
        var on = active && active.id === f.id;
        return '<a class="fav-tab' + (on ? ' is-active' : '') + '" href="#/bank/favorites/' + encodeURIComponent(f.id) + '" data-fav-folder-tab="' + esc(f.id) + '"' + (on ? ' aria-current="page"' : '') + '>' + icon('folder', 14) + '<span>' + esc(f.name) + '</span><span class="fav-tab-count">' + n + '</span></a>';
      }).join('') + '</div>';
    var folderName = active ? active.name : '全部收藏';
    var listHtml;
    if (!total) listHtml = emptyAllHtml();
    else if (active && !items.length) listHtml = emptyFolderHtml(active);
    else listHtml = '<div class="fav-grid">' + items.map(itemCardHtml).join('') + '</div>';
    var html = '<div class="bank-page fav-page" data-bank-view="favorites" data-fav-active-folder="' + esc(active ? active.id : '') + '">' +
      crumbHtml([{ label: '真题库', href: '#/bank' }, { label: '我的收藏夹' }].concat(active ? [{ label: active.name }] : [])) +
      '<section class="bank-hero bank-subpage-hero fav-hero"><div class="bank-hero-copy"><span class="bank-kicker">MY FAVORITES · 我的收藏夹</span><h1>我的收藏夹</h1>' +
        '<p class="bank-lead">共 <b>' + state.folders.length + ' 个收藏夹</b>、已收藏 <b>' + total + ' 道题</b>。一道题可以同时放进多个收藏夹；在试卷题卡上点「收藏」随时调整。收藏只保存在本机当前浏览器，不上传、不写入旧版学习进度。</p>' +
        '<div class="bank-hero-actions"><a class="btn btn-ghost" href="#/bank">' + icon('map', 15) + '<span>返回真题库地图</span></a><button type="button" class="btn btn-primary" data-fav-new-folder>' + icon('plus', 15) + '<span>新建收藏夹</span></button><button type="button" class="btn btn-ghost" data-fav-manage-folders>' + icon('folder', 15) + '<span>管理收藏夹</span></button></div>' +
      '</div></section>' +
      (missingFolder ? '<div class="bank-alert is-warn" role="note"><span class="bank-alert-ico">' + icon('alert', 17) + '</span><div><b>没有找到这个收藏夹</b><span>它可能已被删除或重命名；下面显示全部收藏。</span></div></div>' : '') +
      '<section class="bank-section fav-section"><div class="bank-section-head"><div><span class="bank-kicker">' + (active ? 'FOLDER · ' + esc(active.id) : 'ALL SAVED · 全部收藏') + '</span><h2 class="bank-section-title">' + esc(active ? '收藏夹：' + folderName : '全部收藏') + ' <span class="bank-group-count">' + items.length + ' 题</span></h2><p class="bank-section-desc">' + (active ? '当前只显示「' + esc(folderName) + '」里的题目；可切换上方收藏夹查看其他题目，或点“调整收藏夹”把题目移入多个夹。' : '下方按最近收藏顺序排列；点“调整收藏夹”可把同一道题同时放进多个收藏夹。') + '</p></div></div>' +
        tabs + listHtml + '</section>' +
      '<div class="bank-page-end"><a class="btn btn-ghost" href="#/bank">' + icon('arrowLeft', 14) + '<span>返回真题库地图</span></a><button type="button" class="btn btn-ghost" data-fav-manage-folders>' + icon('folder', 14) + '<span>管理收藏夹</span></button></div>' +
      '</div>';
    return { html: html, title: active ? ('收藏夹 · ' + active.name) : '我的收藏夹' };
  }
  function hydrate() { refreshButtons(); }

  /* ============================== 弹窗 ============================== */
  function ensureRoot() {
    var root = doc.getElementById('favOverlay');
    if (root) return root;
    root = doc.createElement('div');
    root.id = 'favOverlay';
    root.className = 'fav-overlay';
    root.hidden = true;
    root.innerHTML = '<div class="fav-modal" role="dialog" aria-modal="true" aria-labelledby="favModalTitle" tabindex="-1"><div id="favModalContent"></div></div>';
    doc.body.appendChild(root);
    return root;
  }
  function modalOpen() { return !!(ui.modal && doc.getElementById('favOverlay') && !doc.getElementById('favOverlay').hidden); }
  function paintModal(open) {
    var root = ensureRoot();
    if (!ui.modal) return;
    var content = root.querySelector('#favModalContent');
    content.innerHTML = ui.modal.type === 'picker' ? pickerHtml() : managerHtml();
    if (ui.closeTimer) { clearTimeout(ui.closeTimer); ui.closeTimer = 0; }
    var wasHidden = root.hidden;
    root.hidden = false;
    if (wasHidden) {
      /* 强制一次 reflow，让过渡生效 */
      try { void root.offsetWidth; } catch (e) {}
    }
    root.classList.add('is-open');
    doc.documentElement.classList.add('fav-overlay-open');
    if (open !== false) {
      setTimeout(function () {
        if (!ui.modal) return;
        var sel = ui.focusSel;
        var target = sel ? root.querySelector(sel) : null;
        if (!target) target = root.querySelector('[data-fav-folder-check], [data-fav-pick-new-input], [data-fav-mgr-new-input], .fav-modal-close');
        if (!target) target = root.querySelector('.fav-modal');
        if (target) { try { target.focus({ preventScroll: true }); } catch (e) { try { target.focus(); } catch (e2) {} } }
      }, 40);
    }
  }
  function openModal(modal, focusSel) {
    ui.lastFocus = doc.activeElement;
    ui.focusSel = focusSel || '';
    ui.modal = modal;
    ui.confirmDelete = null;
    if (ui.confirmTimer) { clearTimeout(ui.confirmTimer); ui.confirmTimer = 0; }
    paintModal(true);
  }
  function closeModal() {
    if (!ui.modal && !modalOpen()) return;
    var root = doc.getElementById('favOverlay');
    ui.modal = null; ui.confirmDelete = null; ui.focusSel = '';
    if (ui.confirmTimer) { clearTimeout(ui.confirmTimer); ui.confirmTimer = 0; }
    doc.documentElement.classList.remove('fav-overlay-open');
    if (root) {
      root.classList.remove('is-open');
      if (ui.closeTimer) clearTimeout(ui.closeTimer);
      ui.closeTimer = setTimeout(function () { if (!ui.modal && root) root.hidden = true; ui.closeTimer = 0; }, 200);
    }
    var back = ui.lastFocus;
    ui.lastFocus = null;
    if (back && back.isConnected && typeof back.focus === 'function') {
      setTimeout(function () { try { back.focus({ preventScroll: true }); } catch (e) { try { back.focus(); } catch (e2) {} } }, 20);
    }
  }
  function pickerHtml() {
    var md = ui.modal;
    var ctx = md.ctx || itemContext(md.qid) || {};
    var existing = state.items[md.qid] || null;
    var qn = ctx.index != null ? Number(ctx.index) + 1 : null;
    var title = ctx.title || ctx.shortTitle || '（未知试卷）';
    var checks = state.folders.map(function (f) {
      var on = !!md.checked[f.id];
      var n = countInFolder(f.id);
      return '<label class="fav-check' + (on ? ' is-checked' : '') + '"><input type="checkbox" data-fav-folder-check value="' + esc(f.id) + '"' + (on ? ' checked' : '') + '><span class="fav-check-name">' + esc(f.name) + '</span><span class="fav-check-count">' + n + ' 题</span></label>';
    }).join('');
    return '<div class="fav-modal-head"><div><span class="fav-kicker">SAVE TO FOLDERS · 收藏题目</span><h2 class="fav-modal-title" id="favModalTitle">收藏到收藏夹</h2></div><button type="button" class="fav-modal-close" data-fav-close aria-label="关闭收藏弹窗">' + icon('x', 18) + '</button></div>' +
      '<div class="fav-modal-body">' +
        '<div class="fav-paper-line"><span class="fav-paper-tag">' + icon('book', 14) + '<span>题目</span></span><b>' + esc(title) + '</b>' + (qn != null ? '<span class="fav-paper-q">第 ' + qn + ' 题</span>' : '') + '</div>' +
        '<p class="fav-modal-lead">' + (existing ? '勾选一个或多个收藏夹；同一道题可以同时放进多个夹。修改后点“完成”保存。' : '勾选一个或多个收藏夹；同一道题可以同时放进多个夹。点“完成”保存收藏。') + '</p>' +
        '<div class="fav-pick-list" role="group" aria-label="选择收藏夹">' + checks + '</div>' +
        '<div class="fav-new-row"><input type="text" class="fav-input" data-fav-pick-new-input maxlength="' + LIMIT + '" placeholder="新建收藏夹名称（最多 ' + LIMIT + ' 字）" autocomplete="off" aria-label="新收藏夹名称"><button type="button" class="fav-new-btn" data-fav-pick-new-btn>' + icon('plus', 14) + '<span>新建并勾选</span></button></div>' +
        '<div class="fav-error" data-fav-pick-error role="alert">' + esc(md.error || '') + '</div>' +
        '<p class="fav-pick-note">' + (existing ? '不勾选任何收藏夹并点“完成”，将取消本题收藏。' : '至少勾选一个收藏夹并点“完成”才会收藏本题。') + '收藏只保存在本机浏览器，不会上传。</p>' +
      '</div>' +
      '<div class="fav-modal-foot"><button type="button" class="btn btn-ghost" data-fav-pick-cancel>取消</button><span class="fav-foot-spacer"></span>' + (existing ? '<button type="button" class="btn btn-ghost fav-remove-link" data-fav-pick-remove>取消本题收藏</button>' : '') + '<button type="button" class="btn btn-primary" data-fav-pick-done>完成</button></div>';
  }
  function managerHtml() {
    var md = ui.modal;
    var rows = state.folders.map(function (f) {
      var n = countInFolder(f.id);
      var confirm = ui.confirmDelete === f.id;
      var onlyOne = state.folders.length <= 1;
      return '<div class="fav-mgr-row' + (confirm ? ' is-confirming' : '') + '" data-fav-mgr-row="' + esc(f.id) + '">' +
        '<div class="fav-mgr-main"><input type="text" class="fav-input fav-mgr-input" data-fav-mgr-rename-input="' + esc(f.id) + '" value="' + esc(f.name) + '" maxlength="' + LIMIT + '" aria-label="重命名收藏夹 ' + esc(f.name) + '" autocomplete="off"><span class="fav-mgr-count">' + n + ' 题</span></div>' +
        '<div class="fav-mgr-actions"><button type="button" class="fav-mgr-save" data-fav-mgr-rename="' + esc(f.id) + '">保存名称</button><button type="button" class="fav-mgr-del' + (confirm ? ' is-confirm' : '') + '" data-fav-mgr-delete="' + esc(f.id) + '"' + (onlyOne ? ' disabled title="至少保留一个收藏夹"' : '') + '>' + (confirm ? '再点一次确认删除' : '删除') + '</button></div>' +
        (confirm ? '<p class="fav-mgr-warn">删除「' + esc(f.name) + '」后，夹内题目如果不在其他收藏夹中，也会一并取消收藏。</p>' : '') +
        '</div>';
    }).join('');
    return '<div class="fav-modal-head"><div><span class="fav-kicker">MANAGE FOLDERS · 管理收藏夹</span><h2 class="fav-modal-title" id="favModalTitle">管理收藏夹</h2></div><button type="button" class="fav-modal-close" data-fav-close aria-label="关闭管理收藏夹弹窗">' + icon('x', 18) + '</button></div>' +
      '<div class="fav-modal-body">' +
        '<p class="fav-modal-lead">共 ' + state.folders.length + ' 个收藏夹。可以重命名、删除，或新建更多收藏夹；一道题可以同时属于多个夹。' + (state.folders.length <= 1 ? '至少保留一个收藏夹。' : '') + '</p>' +
        '<div class="fav-mgr-list">' + rows + '</div>' +
        '<div class="fav-mgr-new"><span class="fav-kicker">NEW FOLDER · 新建收藏夹</span><div class="fav-new-row"><input type="text" class="fav-input" data-fav-mgr-new-input maxlength="' + LIMIT + '" placeholder="新收藏夹名称（最多 ' + LIMIT + ' 字）" autocomplete="off" aria-label="新收藏夹名称"><button type="button" class="fav-new-btn" data-fav-mgr-new-btn>' + icon('plus', 14) + '<span>新建收藏夹</span></button></div></div>' +
        '<div class="fav-error" data-fav-mgr-error role="alert">' + esc(md.error || '') + '</div>' +
      '</div>' +
      '<div class="fav-modal-foot"><button type="button" class="btn btn-primary" data-fav-mgr-close>完成</button></div>';
  }

  /* ============================== 业务操作 ============================== */
  function openPicker(qid) {
    var ctx = itemContext(qid);
    if (!ctx) return;
    var checked = {};
    if (state.items[qid]) state.items[qid].folderIds.forEach(function (id) { checked[id] = true; });
    openModal({ type: 'picker', qid: qid, ctx: ctx, checked: checked, error: '' }, '[data-fav-folder-check]:checked, [data-fav-folder-check]');
  }
  function openManager(opts) {
    opts = opts || {};
    openModal({ type: 'manager', error: '' }, opts.focusNew ? '[data-fav-mgr-new-input]' : '.fav-modal-close');
  }
  function createFolder(raw) {
    var v = validateName(raw, null);
    if (v.error) return { ok: false, error: v.error };
    var folder = { id: uid(), name: v.name, createdAt: now() };
    state.folders.push(folder);
    save();
    contextRefresh();
    return { ok: true, folder: folder };
  }
  function renameFolder(id, raw) {
    var f = folderById(id);
    if (!f) return { ok: false, error: '该收藏夹已不存在。' };
    var v = validateName(raw, id);
    if (v.error) return { ok: false, error: v.error };
    if (v.name === f.name) return { ok: true, unchanged: true, folder: f };
    f.name = v.name;
    save();
    contextRefresh();
    return { ok: true, unchanged: false, folder: f };
  }
  function deleteFolder(id) {
    if (state.folders.length <= 1) return { ok: false, error: '至少保留一个收藏夹。' };
    var idx = -1;
    for (var i = 0; i < state.folders.length; i++) if (state.folders[i].id === id) { idx = i; break; }
    if (idx < 0) return { ok: false, error: '该收藏夹已不存在。' };
    var name = state.folders[idx].name;
    state.folders.splice(idx, 1);
    var removedItems = 0;
    Object.keys(state.items).forEach(function (qid) {
      var it = state.items[qid];
      it.folderIds = it.folderIds.filter(function (fid) { return fid !== id; });
      if (!it.folderIds.length) { delete state.items[qid]; removedItems++; }
    });
    save();
    contextRefresh();
    return { ok: true, name: name, removedItems: removedItems };
  }
  function contextRefresh() {
    /* 后台页面若为收藏页则重绘（弹窗在 #app 之外，不受影响） */
    if (doc.querySelector('[data-bank-view="favorites"]')) {
      try {
        if (win.GEWU_BANK && typeof win.GEWU_BANK.refresh === 'function') win.GEWU_BANK.refresh();
      } catch (e) {}
    }
    if (doc.getElementById('auto-unused')) return; /* no-op */
  }
  function savePicker() {
    var md = ui.modal;
    if (!md || md.type !== 'picker') return;
    var root = doc.getElementById('favOverlay');
    var selected = [];
    Array.prototype.forEach.call(root.querySelectorAll('[data-fav-folder-check]'), function (cb) {
      if (cb.checked && folderById(cb.value)) selected.push(cb.value);
    });
    var qid = md.qid;
    var existing = state.items[qid] || null;
    var ctx = md.ctx || itemContext(qid);
    if (!selected.length) {
      if (existing) {
        delete state.items[qid];
        save(); closeModal(); refreshButtons();
        if (doc.querySelector('[data-bank-view="favorites"]')) { try { win.GEWU_BANK.refresh(); } catch (e) {} }
        toast('已取消收藏', 'info');
      } else {
        closeModal();
        toast('未选择收藏夹，本题未收藏', 'info');
      }
      return;
    }
    if (existing) {
      existing.folderIds = selected.slice();
      existing.updatedAt = now();
    } else {
      if (!ctx || !ctx.qid) { toast('无法读取题目信息，收藏失败', 'error'); return; }
      state.items[qid] = {
        qid: qid, paperId: ctx.paperId || '', title: ctx.title || '', shortTitle: ctx.shortTitle || '',
        year: ctx.year != null ? ctx.year : '', index: ctx.index != null ? ctx.index : null,
        number: ctx.number != null ? ctx.number : '', type: ctx.type || '', isChoice: !!ctx.isChoice,
        topicId: ctx.topicId || '', topicTitle: ctx.topicTitle || '',
        stem: makeExcerpt(ctx.stemHtml || ''), createdAt: now(), updatedAt: now(), folderIds: selected.slice()
      };
    }
    save();
    closeModal();
    refreshButtons();
    if (doc.querySelector('[data-bank-view="favorites"]')) { try { win.GEWU_BANK.refresh(); } catch (e) {} }
    var names = selected.map(function (id) { var f = folderById(id); return f ? f.name : ''; }).filter(Boolean);
    var label = names.slice(0, 2).join('、') + (names.length > 2 ? ' 等' : '');
    toast(existing ? ('已更新收藏夹（' + selected.length + ' 个）：' + label) : ('已收藏到「' + label + '」'), 'success');
  }
  function removeFav(qid, fromPage) {
    if (!state.items[qid]) return false;
    delete state.items[qid];
    save();
    refreshButtons();
    if (doc.querySelector('[data-bank-view="favorites"]')) { try { win.GEWU_BANK.refresh(); } catch (e) {} }
    if (fromPage !== false) toast('已取消收藏', 'info');
    return true;
  }
  function pickerNewFolder() {
    var md = ui.modal;
    if (!md || md.type !== 'picker') return;
    var root = doc.getElementById('favOverlay');
    var input = root.querySelector('[data-fav-pick-new-input]');
    var errEl = root.querySelector('[data-fav-pick-error]');
    var checked = {};
    Array.prototype.forEach.call(root.querySelectorAll('[data-fav-folder-check]'), function (cb) { if (cb.checked) checked[cb.value] = true; });
    var res = createFolder(input ? input.value : '');
    if (!res.ok) {
      md.error = res.error;
      if (errEl) errEl.textContent = res.error;
      if (input) { try { input.focus(); } catch (e) {} }
      return;
    }
    checked[res.folder.id] = true;
    md.error = '';
    md.checked = checked;
    ui.focusSel = '[data-fav-folder-check][value="' + res.folder.id + '"]';
    paintModal(false);
    var root2 = doc.getElementById('favOverlay');
    var cb = root2.querySelector('[data-fav-folder-check][value="' + res.folder.id + '"]');
    if (cb) { try { cb.focus(); } catch (e) {} }
    toast('已新建收藏夹「' + res.folder.name + '」，已自动勾选', 'success');
  }
  function managerNewFolder() {
    var md = ui.modal;
    if (!md || md.type !== 'manager') return;
    var root = doc.getElementById('favOverlay');
    var input = root.querySelector('[data-fav-mgr-new-input]');
    var res = createFolder(input ? input.value : '');
    if (!res.ok) {
      md.error = res.error;
      var errEl = root.querySelector('[data-fav-mgr-error]');
      if (errEl) errEl.textContent = res.error;
      if (input) { try { input.focus(); } catch (e) {} }
      return;
    }
    md.error = '';
    ui.focusSel = '[data-fav-mgr-new-input]';
    paintModal(false);
    var inp = doc.getElementById('favOverlay').querySelector('[data-fav-mgr-new-input]');
    if (inp) { try { inp.focus(); } catch (e) {} }
    toast('已新建收藏夹「' + res.folder.name + '」', 'success');
  }
  function managerRename(id) {
    var md = ui.modal;
    if (!md || md.type !== 'manager') return;
    var root = doc.getElementById('favOverlay');
    var input = root.querySelector('[data-fav-mgr-rename-input="' + id + '"]');
    var res = renameFolder(id, input ? input.value : '');
    var errEl = root.querySelector('[data-fav-mgr-error]');
    if (!res.ok) {
      md.error = res.error;
      if (errEl) errEl.textContent = res.error;
      if (input) { try { input.focus(); } catch (e) {} }
      return;
    }
    md.error = '';
    ui.focusSel = '[data-fav-mgr-rename-input="' + id + '"]';
    paintModal(false);
    toast(res.unchanged ? '名称没有变化' : ('已重命名为「' + res.folder.name + '」'), 'success');
  }
  function managerDelete(id) {
    var md = ui.modal;
    if (!md || md.type !== 'manager') return;
    if (state.folders.length <= 1) {
      md.error = '至少保留一个收藏夹。';
      paintModal(false);
      return;
    }
    if (ui.confirmDelete !== id) {
      ui.confirmDelete = id;
      md.error = '';
      ui.focusSel = '[data-fav-mgr-delete="' + id + '"]';
      paintModal(false);
      if (ui.confirmTimer) clearTimeout(ui.confirmTimer);
      ui.confirmTimer = setTimeout(function () {
        if (ui.modal && ui.modal.type === 'manager' && ui.confirmDelete === id) {
          ui.confirmDelete = null;
          paintModal(false);
        }
      }, 5000);
      return;
    }
    if (ui.confirmTimer) { clearTimeout(ui.confirmTimer); ui.confirmTimer = 0; }
    ui.confirmDelete = null;
    var wasActive = (function () {
      var hash = win.location.hash || '';
      return hash.indexOf('#/bank/favorites/' + id) === 0;
    })();
    if (wasActive) {
      try { win.location.hash = '#/bank/favorites'; } catch (e) {}
    }
    var res = deleteFolder(id);
    if (!res.ok) {
      md.error = res.error;
      paintModal(false);
      return;
    }
    md.error = '';
    ui.focusSel = '[data-fav-mgr-new-input]';
    paintModal(false);
    var msg = '已删除收藏夹「' + res.name + '」' + (res.removedItems ? ('，并取消收藏 ' + res.removedItems + ' 道题') : '');
    toast(msg, 'success');
  }
  function closeAndSync() {
    closeModal();
    refreshButtons();
    if (doc.querySelector('[data-bank-view="favorites"]')) { try { win.GEWU_BANK.refresh(); } catch (e) {} }
  }

  /* ============================== 事件 ============================== */
  function onClick(e) {
    var t = e.target;
    if (!t || t.nodeType !== 1) t = t && t.parentElement;
    if (!t) return;
    var root = doc.getElementById('favOverlay');
    if (root && !root.hidden) {
      if (t === root) { e.preventDefault(); e.stopPropagation(); closeModal(); return; }
      var closeBtn = closest(t, '[data-fav-close], [data-fav-pick-cancel], [data-fav-mgr-close]');
      if (closeBtn) { e.preventDefault(); e.stopPropagation(); closeModal(); return; }
      var pickDone = closest(t, '[data-fav-pick-done]');
      if (pickDone) { e.preventDefault(); e.stopPropagation(); savePicker(); return; }
      var pickRemove = closest(t, '[data-fav-pick-remove]');
      if (pickRemove) {
        e.preventDefault(); e.stopPropagation();
        var md0 = ui.modal;
        if (md0 && md0.type === 'picker') { removeFav(md0.qid, false); closeAndSync(); toast('已取消本题收藏', 'info'); }
        return;
      }
      var pickNew = closest(t, '[data-fav-pick-new-btn]');
      if (pickNew) { e.preventDefault(); e.stopPropagation(); pickerNewFolder(); return; }
      var mgrNew = closest(t, '[data-fav-mgr-new-btn]');
      if (mgrNew) { e.preventDefault(); e.stopPropagation(); managerNewFolder(); return; }
      var mgrRename = closest(t, '[data-fav-mgr-rename]');
      if (mgrRename) { e.preventDefault(); e.stopPropagation(); managerRename(mgrRename.getAttribute('data-fav-mgr-rename')); return; }
      var mgrDelete = closest(t, '[data-fav-mgr-delete]');
      if (mgrDelete) { e.preventDefault(); e.stopPropagation(); managerDelete(mgrDelete.getAttribute('data-fav-mgr-delete')); return; }
      var check = closest(t, '[data-fav-folder-check]');
      if (check) {
        /* 原生勾选框行为；change 事件同步 class 与草稿（在 onChange 中处理） */
        return;
      }
      if (closest(t, '.fav-modal')) return;
    }
    /* 页面上的收藏入口与操作 */
    var toggle = closest(t, '[data-fav-toggle]');
    if (toggle) { e.preventDefault(); e.stopPropagation(); openPicker(toggle.getAttribute('data-fav-qid')); return; }
    var editBtn = closest(t, '[data-fav-edit]');
    if (editBtn) { e.preventDefault(); e.stopPropagation(); openPicker(editBtn.getAttribute('data-fav-edit')); return; }
    var removeBtn = closest(t, '[data-fav-remove]');
    if (removeBtn) {
      e.preventDefault(); e.stopPropagation();
      var qid = removeBtn.getAttribute('data-fav-remove');
      if (removeFav(qid, true)) { /* toast in removeFav */ }
      return;
    }
    var newBtn = closest(t, '[data-fav-new-folder]');
    if (newBtn) { e.preventDefault(); e.stopPropagation(); openManager({ focusNew: true }); return; }
    var manageBtn = closest(t, '[data-fav-manage-folders]');
    if (manageBtn) { e.preventDefault(); e.stopPropagation(); openManager({ focusNew: false }); return; }
  }
  function onChange(e) {
    var t = e.target;
    if (!t || !t.matches) return;
    if (t.matches('[data-fav-folder-check]')) {
      var label = closest(t, '.fav-check');
      if (label) { if (t.checked) label.classList.add('is-checked'); else label.classList.remove('is-checked'); }
      if (ui.modal && ui.modal.type === 'picker') {
        if (t.checked) ui.modal.checked[t.value] = true; else delete ui.modal.checked[t.value];
      }
      var err = doc.querySelector('[data-fav-pick-error]');
      if (err) err.textContent = '';
    }
  }
  function onKeydown(e) {
    var root = doc.getElementById('favOverlay');
    if (!root || root.hidden || !ui.modal) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeModal(); return; }
    var t = e.target;
    if (t && t.matches && e.key === 'Enter') {
      if (t.matches('[data-fav-pick-new-input]')) { e.preventDefault(); pickerNewFolder(); return; }
      if (t.matches('[data-fav-mgr-new-input]')) { e.preventDefault(); managerNewFolder(); return; }
      if (t.matches('[data-fav-mgr-rename-input]')) {
        e.preventDefault();
        managerRename(t.getAttribute('data-fav-mgr-rename-input'));
        return;
      }
    }
    if (e.key === 'Tab') {
      var sel = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
      var items = Array.prototype.filter.call(root.querySelectorAll(sel), function (el) {
        return el.offsetWidth > 0 || el.offsetHeight > 0 || el === doc.activeElement;
      });
      if (!items.length) { e.preventDefault(); return; }
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey) {
        if (doc.activeElement === first || !root.contains(doc.activeElement)) { e.preventDefault(); last.focus(); }
      } else if (doc.activeElement === last || !root.contains(doc.activeElement)) {
        e.preventDefault(); first.focus();
      }
    }
  }
  function onStorage(e) {
    if (e.key !== STORAGE_KEY) return;
    state = load();
    refreshButtons();
    if (doc.querySelector('[data-bank-view="favorites"]')) { try { win.GEWU_BANK.refresh(); } catch (err) {} }
  }
  function onHashChange() {
    /* 管理弹窗独立于页面内容：删除当前筛选的收藏夹时会把路由改回全部收藏，
       此时保留管理弹窗，让背后的列表安静更新。 */
    if (ui.modal && ui.modal.type !== 'manager') closeModal();
    refreshButtons();
  }

  doc.addEventListener('click', onClick, true);
  doc.addEventListener('change', onChange, true);
  doc.addEventListener('keydown', onKeydown, true);
  win.addEventListener('storage', onStorage);
  win.addEventListener('hashchange', onHashChange);

  win.GEWU_FAVS = {
    version: '1.0.0',
    STORAGE_KEY: STORAGE_KEY,
    getState: function () { return clone(state); },
    summary: summary,
    isFav: function (qid) { return !!state.items[qid]; },
    buttonHtml: buttonHtml,
    refreshButtons: refreshButtons,
    refresh: refresh,
    hydrate: hydrate,
    pageHtml: pageHtml,
    openPicker: openPicker,
    openManager: openManager,
    closeModal: closeModal,
    createFolder: createFolder,
    renameFolder: renameFolder,
    deleteFolder: deleteFolder,
    removeFav: removeFav
  };
})();
