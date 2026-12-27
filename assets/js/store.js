/* 格物 · 学习进度存储层
 * - 所有进度保存在当前浏览器的 localStorage；不上传任何数据。
 * - 导出 / 导入采用带应用标识与版本号的信封格式，便于校验与迁移。
 * - 本文件不依赖 DOM，可在浏览器或 Node 测试中直接加载。
 */
(function (global) {
  'use strict';

  var APP_ID = 'gewu-physics';
  var STORAGE_KEY = 'gewu-physics:progress:v1';
  var SCHEMA_VERSION = 1;
  var BIG_STATUSES = ['seen', 'mastered', 'review'];
  var MAX_VISITS = 12;

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function isPlainObject(v) {
    return !!v && typeof v === 'object' && !Array.isArray(v);
  }

  function isIsoLike(v) {
    return typeof v === 'string' && v.length >= 10 && !isNaN(Date.parse(v));
  }

  function isoOr(v, fallback) {
    return isIsoLike(v) ? new Date(v).toISOString() : fallback;
  }

  function emptyState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      learned: {},
      choice: {},
      big: {},
      lastTopicId: null,
      visits: []
    };
  }

  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  function memoryStorage() {
    var map = Object.create(null);
    return {
      getItem: function (k) { return hasOwn(map, k) ? map[k] : null; },
      setItem: function (k, v) { map[k] = String(v); },
      removeItem: function (k) { delete map[k]; }
    };
  }

  function detectStorage() {
    var storage = null;
    try {
      storage = global.localStorage || null;
      if (storage) {
        var probe = '__gewu_probe__';
        storage.setItem(probe, '1');
        storage.removeItem(probe);
      }
    } catch (err) {
      storage = null;
    }
    return storage;
  }

  /**
   * 校验并清洗任意来源的进度对象。
   * 返回 { state, dropped, errors }；结构完全不可用时 errors 非空。
   */
  function sanitizeProgress(raw, data, nowIso) {
    var now = nowIso || new Date().toISOString();
    var errors = [];
    var dropped = 0;
    var state = emptyState();
    if (!isPlainObject(raw)) {
      return { state: null, dropped: 0, errors: ['进度数据不是一个有效的对象。'] };
    }
    if (raw.schemaVersion !== undefined && raw.schemaVersion !== SCHEMA_VERSION) {
      return { state: null, dropped: 0, errors: ['不支持的进度数据版本：' + String(raw.schemaVersion) + '（当前支持 v' + SCHEMA_VERSION + '）。'] };
    }
    var topics = (data && data.topics) || [];
    var questions = (data && data.questions) || [];
    var topicIds = new Set(topics.map(function (t) { return t.id; }));
    var qIndex = new Map(questions.map(function (q) { return [q.id, q]; }));

    // learned
    if (raw.learned !== undefined) {
      if (!isPlainObject(raw.learned)) {
        errors.push('“已学完”记录格式不正确，应为对象。');
      } else {
        Object.keys(raw.learned).forEach(function (tid) {
          var v = raw.learned[tid];
          if (!topicIds.has(tid)) { dropped++; return; }
          if (!isIsoLike(v)) { dropped++; return; }
          state.learned[tid] = new Date(v).toISOString();
        });
      }
    }

    // choice
    if (raw.choice !== undefined) {
      if (!isPlainObject(raw.choice)) {
        errors.push('选择题作答记录格式不正确，应为对象。');
      } else {
        Object.keys(raw.choice).forEach(function (qid) {
          var rec = raw.choice[qid];
          var q = qIndex.get(qid);
          if (!q || q.role !== 'choice' || !isPlainObject(rec) || !Array.isArray(rec.selected)) { dropped++; return; }
          var allowed = new Set((q.options || []).map(function (o) { return o.label; }));
          var seen = new Set();
          var selected = [];
          rec.selected.forEach(function (l) {
            if (typeof l === 'string' && allowed.has(l) && !seen.has(l)) { seen.add(l); selected.push(l); }
          });
          selected.sort();
          if (!selected.length || selected.length !== rec.selected.length) { dropped++; return; }
          state.choice[qid] = { selected: selected, at: isoOr(rec.at, now) };
        });
      }
    }

    // big
    if (raw.big !== undefined) {
      if (!isPlainObject(raw.big)) {
        errors.push('综合大题记录格式不正确，应为对象。');
      } else {
        Object.keys(raw.big).forEach(function (qid) {
          var rec = raw.big[qid];
          var q = qIndex.get(qid);
          if (!q || q.role !== 'big' || !isPlainObject(rec)) { dropped++; return; }
          if (rec.revealed !== true && rec.status === undefined) { dropped++; return; }
          var status = BIG_STATUSES.indexOf(rec.status) >= 0 ? rec.status : 'seen';
          state.big[qid] = { revealed: true, status: status, at: isoOr(rec.at, now) };
        });
      }
    }

    // lastTopicId
    if (typeof raw.lastTopicId === 'string' && topicIds.has(raw.lastTopicId)) {
      state.lastTopicId = raw.lastTopicId;
    }

    // visits
    if (Array.isArray(raw.visits)) {
      var seenTopics = new Set();
      raw.visits.forEach(function (v) {
        if (state.visits.length >= MAX_VISITS) { dropped++; return; }
        if (!isPlainObject(v) || !topicIds.has(v.topicId) || seenTopics.has(v.topicId)) { dropped++; return; }
        seenTopics.add(v.topicId);
        state.visits.push({ topicId: v.topicId, at: isoOr(v.at, now) });
      });
    } else if (raw.visits !== undefined) {
      dropped++;
    }

    return { state: state, dropped: dropped, errors: errors };
  }

  /** 解析并校验导入的 JSON 文本。 */
  function parseImport(text, data, nowIso) {
    var obj;
    try {
      obj = JSON.parse(String(text).replace(/^\uFEFF/, ''));
    } catch (err) {
      return { ok: false, errors: ['文件不是有效的 JSON，可能已损坏或不是本应用导出的备份。'], state: null, dropped: 0 };
    }
    if (!isPlainObject(obj) || obj.app !== APP_ID) {
      return { ok: false, errors: ['这不是“格物 · 高中物理”导出的学习记录（缺少应用标识）。'], state: null, dropped: 0 };
    }
    if (obj.schemaVersion !== SCHEMA_VERSION) {
      return { ok: false, errors: ['不支持的备份版本：' + String(obj.schemaVersion) + '（当前支持 v' + SCHEMA_VERSION + '）。'], state: null, dropped: 0 };
    }
    if (!isPlainObject(obj.progress)) {
      return { ok: false, errors: ['备份文件缺少 progress 字段。'], state: null, dropped: 0 };
    }
    var result = sanitizeProgress(obj.progress, data, nowIso);
    if (!result.state || result.errors.length) {
      return { ok: false, errors: result.errors.length ? result.errors : ['备份内容校验失败。'], state: null, dropped: result.dropped };
    }
    return {
      ok: true,
      errors: [],
      state: result.state,
      dropped: result.dropped,
      exportedAt: isIsoLike(obj.exportedAt) ? new Date(obj.exportedAt).toISOString() : null,
      appVersion: typeof obj.appVersion === 'string' ? obj.appVersion : ''
    };
  }

  /**
   * 创建存储实例。
   * @param {object} data window.PHYSICS_DATA
   * @param {{storage?: Storage, storageKey?: string, now?: function(): string}} [opts]
   */
  function createStore(data, opts) {
    opts = opts || {};
    var storage = opts.storage !== undefined ? opts.storage : detectStorage();
    var key = opts.storageKey || STORAGE_KEY;
    var now = opts.now || function () { return new Date().toISOString(); };
    var available = !!storage;
    var memory = memoryStorage();
    var info = { available: available, corrupted: false, recovered: false, lastError: null };

    function readRaw() {
      try {
        if (storage) return storage.getItem(key);
        return memory.getItem(key);
      } catch (err) {
        info.lastError = '读取本机存储失败';
        return null;
      }
    }

    function writeRaw(value) {
      try {
        if (storage) storage.setItem(key, value);
        else memory.setItem(key, value);
        return true;
      } catch (err) {
        info.available = false;
        info.lastError = '无法写入本机存储，本次标记仅在当前页面有效';
        return false;
      }
    }

    function load() {
      var text = readRaw();
      if (!text) return emptyState();
      try {
        var parsed = JSON.parse(text);
        var raw = isPlainObject(parsed) && parsed.progress ? parsed.progress : parsed;
        var result = sanitizeProgress(raw, data, now());
        if (!result.state || result.errors.length) {
          info.corrupted = true;
          return emptyState();
        }
        if (result.dropped > 0) info.recovered = true;
        return result.state;
      } catch (err) {
        info.corrupted = true;
        return emptyState();
      }
    }

    var state = load();
    var listeners = [];

    function emit() {
      listeners.slice().forEach(function (fn) {
        try { fn(); } catch (err) { /* 单个订阅者出错不影响存储 */ }
      });
    }

    function persist() {
      var ok = writeRaw(JSON.stringify(state));
      if (!ok) info.lastError = info.lastError || '无法写入本机存储';
      emit();
      return ok;
    }

    function getState() { return clone(state); }

    function learnedCount() { return Object.keys(state.learned).length; }

    function toggleLearned(topicId) {
      var valid = (data.topics || []).some(function (t) { return t.id === topicId; });
      if (!valid) return { ok: false, learned: false };
      if (hasOwn(state.learned, topicId)) {
        delete state.learned[topicId];
      } else {
        state.learned[topicId] = now();
      }
      persist();
      return { ok: true, learned: hasOwn(state.learned, topicId) };
    }

    function setLearned(topicId, learned) {
      if (learned) {
        if (!hasOwn(state.learned, topicId)) state.learned[topicId] = now();
      } else {
        delete state.learned[topicId];
      }
      persist();
    }

    function saveChoice(qid, selected) {
      var q = (data.questions || []).find(function (x) { return x.id === qid; });
      if (!q || q.role !== 'choice') return { ok: false };
      var allowed = new Set(q.options.map(function (o) { return o.label; }));
      var clean = [];
      (selected || []).forEach(function (l) {
        if (allowed.has(l) && clean.indexOf(l) < 0) clean.push(l);
      });
      clean.sort();
      if (!clean.length) return { ok: false };
      state.choice[qid] = { selected: clean, at: now() };
      persist();
      return { ok: true, selected: clean };
    }

    function clearChoice(qid) {
      if (hasOwn(state.choice, qid)) { delete state.choice[qid]; persist(); }
    }

    function revealBig(qid) {
      var q = (data.questions || []).find(function (x) { return x.id === qid; });
      if (!q || q.role !== 'big') return { ok: false };
      if (!hasOwn(state.big, qid)) state.big[qid] = { revealed: true, status: 'seen', at: now() };
      persist();
      return { ok: true };
    }

    function setBigStatus(qid, status) {
      if (BIG_STATUSES.indexOf(status) < 0) return { ok: false };
      var q = (data.questions || []).find(function (x) { return x.id === qid; });
      if (!q || q.role !== 'big') return { ok: false };
      state.big[qid] = { revealed: true, status: status, at: now() };
      persist();
      return { ok: true };
    }

    function resetBig(qid) {
      if (hasOwn(state.big, qid)) { delete state.big[qid]; persist(); }
    }

    function recordVisit(topicId) {
      var valid = (data.topics || []).some(function (t) { return t.id === topicId; });
      if (!valid) return;
      var t = now();
      state.lastTopicId = topicId;
      state.visits = [{ topicId: topicId, at: t }].concat(state.visits.filter(function (v) { return v.topicId !== topicId; })).slice(0, MAX_VISITS);
      persist();
    }

    function exportEnvelope() {
      return {
        app: APP_ID,
        schemaVersion: SCHEMA_VERSION,
        exportedAt: now(),
        appVersion: (data.meta && data.meta.version) || '',
        progress: clone(state)
      };
    }

    function exportJSON() {
      return JSON.stringify(exportEnvelope(), null, 2);
    }

    function replaceFromImport(cleanState) {
      state = clone(cleanState);
      state.schemaVersion = SCHEMA_VERSION;
      var ok = persist();
      return { ok: ok, state: getState() };
    }

    function resetAll() {
      state = emptyState();
      persist();
    }

    return {
      STORAGE_KEY: key,
      getState: getState,
      learnedCount: learnedCount,
      toggleLearned: toggleLearned,
      setLearned: setLearned,
      saveChoice: saveChoice,
      clearChoice: clearChoice,
      revealBig: revealBig,
      setBigStatus: setBigStatus,
      resetBig: resetBig,
      recordVisit: recordVisit,
      exportJSON: exportJSON,
      exportEnvelope: exportEnvelope,
      replaceFromImport: replaceFromImport,
      resetAll: resetAll,
      subscribe: function (fn) { if (typeof fn === 'function') listeners.push(fn); return function () { var i = listeners.indexOf(fn); if (i >= 0) listeners.splice(i, 1); }; },
      info: function () { return clone(info); },
      clearRecoveryFlags: function () { info.corrupted = false; info.recovered = false; }
    };
  }

  global.GEWU_STORE = {
    APP_ID: APP_ID,
    STORAGE_KEY: STORAGE_KEY,
    SCHEMA_VERSION: SCHEMA_VERSION,
    createStore: createStore,
    parseImport: parseImport,
    sanitizeProgress: sanitizeProgress,
    emptyState: emptyState
  };
})(typeof window !== 'undefined' ? window : globalThis);
