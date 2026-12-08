/**
 * ETHITH INTERACTIVE BOOK ENGINE (v2026 · ZERO-EMOJI PURE SVG EDITION)
 * Supports all 10 Oxford Navigate Beginner (A1) Units with:
 * - Zero emojis / zero stickers (100% custom inline SVG vector icons)
 * - 11 rich interactive exercise types (drag_photo, drag_fill, match_lines, dialogue,
 *   quick_choice, fill_blank, circle_opt, cross_out, word_order, word_classify, reading_qa)
 * - 4-color persistent text highlighter + eraser
 * - Guest Mode (open instantly, zero prompts) + Seamless ETHITH Login
 * - Student History (Last 5 solved tests with exact DD.MM.YYYY & HH:mm)
 * - Homework Lock Progression (lessons up to assigned homework OPEN, later lessons LOCKED)
 * - Direct Shareable Deep Links (?lesson=X.Y&ex=N)
 */
(function(window) {
  'use strict';

  // ==================== PURE SVG VECTOR ICON SYSTEM (ZERO EMOJIS) ====================
  var ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    login: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
    highlighter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>',
    eraser: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    xCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" x2="9" y1="9" y2="15"/><line x1="9" x2="15" y1="9" y2="15"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3Z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>'
  };

  function ico(name, size) {
    return '<span class="eb-ico ' + (size || '') + '">' + (ICONS[name] || '') + '</span>';
  }

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function norm(s) {
    return String(s || '')
      .trim()
      .replace(/[’`‘´]/g, "'")
      .replace(/[.,!?;:]+$/g, '')
      .replace(/\s+/g, ' ')
      .toLowerCase();
  }

  function normOrder(s) {
    return String(s || '')
      .trim()
      .replace(/[’`‘´]/g, "'")
      .replace(/[.,!?;:]/g, '')
      .replace(/\s+/g, ' ')
      .toLowerCase();
  }

  var BOOK_ENGINE_VERSION = 'v2026.12.08.2300';

  // 5 distinct signature level palettes (each level has 4 harmonious variations cycling by unit)
  var LEVEL_PALETTES = {
    a1: [
      { grad: 'linear-gradient(135deg,#10b981,#059669)', hero: 'linear-gradient(125deg,#047857 0%,#10b981 52%,#14b8a6 100%)' },
      { grad: 'linear-gradient(135deg,#0d9488,#059669)', hero: 'linear-gradient(125deg,#0f766e 0%,#0d9488 52%,#10b981 100%)' },
      { grad: 'linear-gradient(135deg,#059669,#16a34a)', hero: 'linear-gradient(125deg,#065f46 0%,#059669 52%,#22c55e 100%)' },
      { grad: 'linear-gradient(135deg,#14b8a6,#0891b2)', hero: 'linear-gradient(125deg,#0f766e 0%,#14b8a6 52%,#06b6d4 100%)' }
    ],
    a2: [
      { grad: 'linear-gradient(135deg,#0284c7,#2563eb)', hero: 'linear-gradient(125deg,#0369a1 0%,#0284c7 50%,#38bdf8 100%)' },
      { grad: 'linear-gradient(135deg,#0891b2,#0284c7)', hero: 'linear-gradient(125deg,#155e75 0%,#0891b2 50%,#0ea5e9 100%)' },
      { grad: 'linear-gradient(135deg,#2563eb,#0ea5e9)', hero: 'linear-gradient(125deg,#1e40af 0%,#2563eb 52%,#0ea5e9 100%)' },
      { grad: 'linear-gradient(135deg,#0369a1,#06b6d4)', hero: 'linear-gradient(125deg,#075985 0%,#0284c7 52%,#06b6d4 100%)' }
    ],
    b1_pre: [
      { grad: 'linear-gradient(135deg,#7c3aed,#a855f7)', hero: 'linear-gradient(125deg,#5b21b6 0%,#7c3aed 52%,#c026d3 100%)' },
      { grad: 'linear-gradient(135deg,#6d28d9,#db2777)', hero: 'linear-gradient(125deg,#4c1d95 0%,#7c3aed 50%,#db2777 100%)' },
      { grad: 'linear-gradient(135deg,#9333ea,#6366f1)', hero: 'linear-gradient(125deg,#6b21a8 0%,#9333ea 52%,#6366f1 100%)' },
      { grad: 'linear-gradient(135deg,#7e22ce,#ec4899)', hero: 'linear-gradient(125deg,#581c87 0%,#9333ea 50%,#ec4899 100%)' }
    ],
    b1: [
      { grad: 'linear-gradient(135deg,#1e3a8a,#d97706)', hero: 'linear-gradient(125deg,#0f172a 0%,#1e3a8a 52%,#b45309 100%)' },
      { grad: 'linear-gradient(135deg,#1d4ed8,#b45309)', hero: 'linear-gradient(125deg,#172554 0%,#1d4ed8 52%,#d97706 100%)' },
      { grad: 'linear-gradient(135deg,#1e40af,#ca8a04)', hero: 'linear-gradient(125deg,#0f172a 0%,#1e40af 52%,#ca8a04 100%)' },
      { grad: 'linear-gradient(135deg,#312e81,#d97706)', hero: 'linear-gradient(125deg,#1e1b4b 0%,#1e3a8a 52%,#d97706 100%)' }
    ],
    b2: [
      { grad: 'linear-gradient(135deg,#ea580c,#f59e0b)', hero: 'linear-gradient(125deg,#9a3412 0%,#ea580c 52%,#f59e0b 100%)' },
      { grad: 'linear-gradient(135deg,#c2410c,#ea580c)', hero: 'linear-gradient(125deg,#7c2d12 0%,#c2410c 52%,#f97316 100%)' },
      { grad: 'linear-gradient(135deg,#dc2626,#ea580c)', hero: 'linear-gradient(125deg,#991b1b 0%,#dc2626 48%,#ea580c 100%)' },
      { grad: 'linear-gradient(135deg,#b45309,#ea580c)', hero: 'linear-gradient(125deg,#78350f 0%,#b45309 50%,#ea580c 100%)' }
    ]
  };

  // Ordered master lists of all A1 Beginner & A2 Elementary lesson codes for lock progression
  var ALL_A1_LESSONS = [
    '1.1','1.2','1.3','1.4',
    '2.1','2.2','2.3','2.4',
    '3.1','3.2','3.3','3.4',
    '4.1','4.2','4.3','4.4',
    '5.1','5.2','5.3','5.4',
    '6.1','6.2','6.3','6.4',
    '7.1','7.2','7.3','7.4','7.5',
    '8.1','8.2','8.3','8.4',
    '9.1','9.2','9.3','9.4',
    '10.1','10.2','10.3','10.4'
  ];

  var ALL_A2_LESSONS = [
    '1.1','1.2','1.3','1.4',
    '2.1','2.2','2.3','2.4','2.5',
    '3.1','3.2','3.3','3.4',
    '4.1','4.2','4.3','4.4','4.5',
    '5.1','5.2','5.3','5.4',
    '6.1','6.2','6.3','6.4','6.5',
    '7.1','7.2','7.3','7.4',
    '8.1','8.2','8.3','8.4','8.5',
    '9.1','9.2','9.3','9.4',
    '10.1','10.2','10.3','10.4','10.5',
    '11.1','11.2','11.3','11.4',
    '12.1','12.2','12.3','12.4','12.5'
  ];

  function getLessonRank(code, list) {
    var arr = list || ALL_A1_LESSONS;
    var idx = arr.indexOf(String(code || ''));
    if (idx !== -1) return idx;
    var p = String(code || '1.1').split('.');
    return (parseInt(p[0], 10) || 1) * 10 + (parseInt(p[1], 10) || 1);
  }

  var LINE_COLORS = ['#10b981','#0284c7','#7c3aed','#f59e0b','#ec4899','#06b6d4','#6366f1','#14b8a6','#ea580c','#059669'];

  window.EthithBookEngine = {
    init: function(unitData) {
      if (!unitData || !Array.isArray(unitData.lessons) || unitData.lessons.length === 0) return;

      var isEmbedded = false;
      try { isEmbedded = (new URLSearchParams(window.location.search).get('embedded') === '1') || (window.self !== window.top); } catch(e) {}
      var rawLvl = String(unitData.level || 'a1').toLowerCase();
      var bookLevel = (rawLvl === 'b2' || rawLvl === 'b1' || rawLvl === 'b1_pre' || rawLvl === 'a2') ? rawLvl : 'a1';
      var lvlPal = LEVEL_PALETTES[bookLevel] || LEVEL_PALETTES.a1;
      var unitIdx0 = Math.max(0, (parseInt(unitData.unit, 10) || 1) - 1);
      var theme = lvlPal[unitIdx0 % lvlPal.length];
      document.documentElement.style.setProperty('--unit-grad', theme.grad);
      document.documentElement.style.setProperty('--unit-hero', theme.hero);
      var isA2 = (bookLevel === 'a2');
      var isB1Pre = (bookLevel === 'b1_pre');
      var isB1 = (bookLevel === 'b1');
      var isB2 = (bookLevel === 'b2');
      var is12Unit = (isA2 || isB1Pre || isB1 || isB2);
      var levelLabel = isB2 ? 'Upper-Intermediate B2' : (isB1 ? 'Intermediate B1+' : (isB1Pre ? 'Pre-Intermediate B1' : (isA2 ? 'Elementary A2' : 'Beginner A1')));
      var levelKey = isB2 ? 'upper_intermediate' : (isB1 ? 'intermediate' : (isB1Pre ? 'pre_intermediate' : (isA2 ? 'elementary' : 'beginner')));
      var levelLessonsList = is12Unit ? ALL_A2_LESSONS : ALL_A1_LESSONS;
      var maxUnitsCount = is12Unit ? 12 : 10;
      var maxProgressCount = is12Unit ? 4 : 3;
      var bookMode = unitData.mode || 'book'; // 'book' | 'unit_test' | 'progress_test'
      var isTestMode = (bookMode === 'unit_test' || bookMode === 'progress_test');

      // Apply distinct visual editorial theme per Oxford level
      document.body.classList.remove('level-a1', 'level-a2', 'level-b1_pre', 'level-b1', 'level-b2');
      document.body.classList.add('level-' + bookLevel);

      // ==================== AUTH & GUEST MODE ====================
      var HISTORY_PREFIX = 'ethith_student_test_history_v1_';
      var HW_LIMIT_KEY = 'ethith_' + bookLevel + '_homework_max_lesson';

      // Clean up any legacy persisted highlights from older builds so old highlights never stay stuck!
      try {
        var staleKeys = [];
        for (var sk = 0; sk < localStorage.length; sk++) {
          var kName = localStorage.key(sk);
          if (kName && kName.indexOf('ethith_book_hl_') === 0) staleKeys.push(kName);
        }
        staleKeys.forEach(function(k) { localStorage.removeItem(k); });
      } catch(e) {}

      function loadCurrentUser() {
        try {
          if (window.parent && window.parent !== window && window.parent.S && window.parent.S.user) {
            return window.parent.S.user;
          }
        } catch(e) {}
        try {
          var raw = localStorage.getItem('ethith_active_user') || localStorage.getItem('ethith_user');
          if (raw) {
            var u = JSON.parse(raw);
            if (u && (u.name || u.login || u.email)) return u;
          }
        } catch(e) {}
        return null; // Guest mode
      }

      var currentUser = loadCurrentUser();

      function isTeacherOrAdmin() {
        return !!(currentUser && (currentUser.role === 'teacher' || currentUser.role === 'admin' || currentUser.isTeacher === true));
      }

      function getUserIdKey() {
        if (!currentUser) return null;
        return String(currentUser.id || currentUser.login || currentUser.email || currentUser.name).toLowerCase().trim();
      }

      // Resolve teacher's assigned homework ceiling for this student's class (if any)
      function getAssignedHomeworkCode() {
        // 1. Check real ETHITH class activeHomework
        try {
          var stRaw = localStorage.getItem('ethith_v2_state');
          var stObj = (window.parent && window.parent !== window && window.parent.S) ? window.parent.S : (stRaw ? JSON.parse(stRaw) : null);
          if (stObj && Array.isArray(stObj.classes) && currentUser && currentUser.role === 'student') {
            var myUid = getUserIdKey();
            for (var i = 0; i < stObj.classes.length; i++) {
              var cls = stObj.classes[i];
              if (!cls || !Array.isArray(cls.students)) continue;
              var inCls = cls.students.some(function(s) {
                if (!s) return false;
                return (s.id && s.id.toLowerCase() === myUid) ||
                       (s.login && s.login.toLowerCase() === myUid) ||
                       (s.email && s.email.toLowerCase() === myUid);
              });
              if (inCls && cls.activeHomework) {
                var hwCode = cls.activeHomework.lessonCode || cls.activeHomework.lesson || '';
                if (/^\d+\.\d+$/.test(hwCode)) return hwCode;
              }
            }
          }
        } catch(e) {}
        // 2. Check explicit homework lock setting (set by teacher)
        try {
          var savedMax = localStorage.getItem(HW_LIMIT_KEY);
          if (savedMax && levelLessonsList.indexOf(savedMax) !== -1) return savedMax;
        } catch(e) {}
        // Default: if opened standalone/guest without class homework, open current unit's lessons
        return null;
      }

      function isLessonLocked(lessonCode) {
        if (isTestMode) return false; // Direct Unit Tests & Progress Tests are always open
        if (isTeacherOrAdmin()) return false; // Teachers/Admin always have full access
        var maxHw = getAssignedHomeworkCode();
        if (!maxHw) return false; // No lock configured yet -> open
        return getLessonRank(lessonCode, levelLessonsList) > getLessonRank(maxHw, levelLessonsList);
      }

      // ==================== HISTORY (LAST 5 COMPLETED TESTS WITH EXACT DATE & TIME) ====================
      function getStudentHistory() {
        var uid = getUserIdKey();
        if (!uid) return [];
        try {
          var arr = JSON.parse(localStorage.getItem(HISTORY_PREFIX + uid) || '[]');
          return Array.isArray(arr) ? arr : [];
        } catch(e) { return []; }
      }

      function awardHomeworkCoins(lessonObj, correctCount) {
        if (!currentUser || currentUser.role === 'teacher' || currentUser.role === 'admin') return 0;
        var corr = Math.max(0, Number(correctCount) || 0);
        if (corr <= 0) return 0;
        var uid = getUserIdKey();
        var rwLsKey = 'ethith_hw_rewarded_v1_' + uid;
        var lesRwKey = 'book_' + String(levelKey || 'a1') + '_' + String(bookMode || 'workbook') + '_u' + String(unitData.unit || 1) + '_' + String((lessonObj && lessonObj.code) || '1');
        var rwMap = {};
        try { rwMap = JSON.parse(localStorage.getItem(rwLsKey) || '{}') || {}; } catch(e) { rwMap = {}; }
        var prevBest = Number(rwMap[lesRwKey] || 0);
        var newlyCorrect = Math.max(0, corr - prevBest);
        if (newlyCorrect <= 0) return 0;

        var earnedCoins = newlyCorrect * 5; // Exact: +5 ETHITH Coin per correct homework answer!
        rwMap[lesRwKey] = corr;
        try { localStorage.setItem(rwLsKey, JSON.stringify(rwMap)); } catch(e) {}

        try {
          var parentWin = (window.parent && window.parent !== window) ? window.parent : null;
          var parentS = (parentWin && (parentWin.S || (parentWin.EthithApp && parentWin.EthithApp.state))) || null;
          if (parentS && parentS.user && parentS.user.role !== 'teacher' && parentS.user.role !== 'admin') {
            parentS.user.coins = Number(parentS.user.coins || 0) + earnedCoins;
            parentS.user.updatedAt = Date.now();
            if (Array.isArray(parentS.accounts)) {
              var pAcc = parentS.accounts.find(function(a) {
                return a && ((a.id && a.id === parentS.user.id) || (a.login && a.login === parentS.user.login) || (a.email && a.email === parentS.user.email));
              });
              if (pAcc) {
                pAcc.coins = parentS.user.coins;
                pAcc.updatedAt = parentS.user.updatedAt;
              }
            }
            if (parentWin._ethithUpdateTopCoins) parentWin._ethithUpdateTopCoins();
            if (parentWin.EthithApp && typeof parentWin.EthithApp.saveState === 'function') parentWin.EthithApp.saveState();
            if (parentWin.EthithSync && typeof parentWin.EthithSync.broadcastUserState === 'function') parentWin.EthithSync.broadcastUserState();
            else if (parentWin.EthithSync && typeof parentWin.EthithSync.pushRemoteStore === 'function') parentWin.EthithSync.pushRemoteStore();
          } else {
            // Standalone book page fallback: update ethith_active_user & ethith_state_v3 in localStorage
            ['ethith_active_user', 'ethith_user'].forEach(function(k) {
              try {
                var uObj = JSON.parse(localStorage.getItem(k) || 'null');
                if (uObj) {
                  uObj.coins = Number(uObj.coins || 0) + earnedCoins;
                  uObj.updatedAt = Date.now();
                  localStorage.setItem(k, JSON.stringify(uObj));
                }
              } catch(e2) {}
            });
          }
        } catch(e) {}
        return earnedCoins;
      }

      function recordTestCompletion(lessonObj, correct, total) {
        if (!currentUser) return false; // Guest mode NEVER writes to platform!
        var uid = getUserIdKey();
        var arr = getStudentHistory();
        var now = new Date();
        var pad = function(n) { return String(n).padStart(2, '0'); };
        var dateStr = pad(now.getDate()) + '.' + pad(now.getMonth() + 1) + '.' + now.getFullYear();
        var timeStr = pad(now.getHours()) + ':' + pad(now.getMinutes());
        var pct = total > 0 ? Math.round((correct / total) * 100) : 0;

        var entryTitle = isTestMode
          ? (levelLabel + ' · ' + (bookMode === 'progress_test' ? ('Progress Test ' + unitData.unit) : ('Unit Test ' + unitData.unit)) + (unitData.lessons.length > 1 ? (' · ' + lessonObj.title) : ''))
          : (levelLabel + ' · ' + lessonObj.code + ' ' + lessonObj.title);

        var entry = {
          id: 'att_' + Date.now(),
          level: levelKey,
          mode: bookMode,
          unit: unitData.unit,
          lessonCode: lessonObj.code,
          title: entryTitle,
          correct: correct,
          total: total,
          pct: pct,
          date: dateStr,
          time: timeStr,
          timestamp: Date.now()
        };
        arr.unshift(entry);
        try { localStorage.setItem(HISTORY_PREFIX + uid, JSON.stringify(arr.slice(0, 20))); } catch(e) {}

        // Sync ONLY to Student History (last 5 completed tests) — NEVER mark as graded homework in Attendance Journal!
        try {
          var parentS = (window.parent && window.parent !== window && window.parent.S) ? window.parent.S : null;
          if (parentS && parentS.user) {
            if (!Array.isArray(parentS.user.recentTestHistory)) parentS.user.recentTestHistory = [];
            parentS.user.recentTestHistory.unshift(entry);
            parentS.user.recentTestHistory = parentS.user.recentTestHistory.slice(0, 20);
            if (Array.isArray(parentS.accounts)) {
              var acc = parentS.accounts.find(function(a) {
                return a && ((a.id && a.id === parentS.user.id) || (a.login && a.login === parentS.user.login) || (a.email && a.email === parentS.user.email));
              });
              if (acc) {
                if (!Array.isArray(acc.recentTestHistory)) acc.recentTestHistory = [];
                acc.recentTestHistory.unshift(entry);
                acc.recentTestHistory = acc.recentTestHistory.slice(0, 20);
              }
            }
            if (window.parent.EthithApp && typeof window.parent.EthithApp.saveState === 'function') {
              window.parent.EthithApp.saveState();
            }
            if (window.parent.EthithSync && typeof window.parent.EthithSync.pushRemoteStore === 'function') {
              window.parent.EthithSync.pushRemoteStore();
            }
          }
        } catch(e) {}

        updateHistoryBadge();
        return true;
      }

      // ==================== MOUNT SHELL ====================
      var badgeText = bookMode === 'progress_test' ? ('P' + unitData.unit) : (bookMode === 'unit_test' ? ('T' + unitData.unit) : String(unitData.unit));
      var brandHeading = bookMode === 'progress_test'
        ? ('Progress Test ' + unitData.unit + ': ' + esc(unitData.title))
        : (bookMode === 'unit_test' ? ('Unit Test ' + unitData.unit + ': ' + esc(unitData.title)) : ('Unit ' + unitData.unit + ': ' + esc(unitData.title)));
      var unitNums = [];
      for (var un = 1; un <= maxUnitsCount; un++) unitNums.push(un);
      var progNums = [];
      for (var pn = 1; pn <= maxProgressCount; pn++) progNums.push(pn);
      var switcherOptions = bookMode === 'progress_test'
        ? progNums.map(function(n) { return '<option value="' + n + '"' + (n === unitData.unit ? ' selected' : '') + '>Progress Test ' + n + '</option>'; }).join('')
        : (bookMode === 'unit_test'
            ? unitNums.map(function(n) { return '<option value="' + n + '"' + (n === unitData.unit ? ' selected' : '') + '>Unit Test ' + n + '</option>'; }).join('')
            : unitNums.map(function(n) { return '<option value="' + n + '"' + (n === unitData.unit ? ' selected' : '') + '>Unit ' + n + '</option>'; }).join(''));

      document.body.innerHTML =
        '<header class="topbar"><div class="topbar-inner">' +
          '<div class="brand">' +
            (isEmbedded ? '<button class="btn-pill" id="btnBackToApp" style="padding:7px 11px;">' + ico('arrowLeft', 'sm') + ' Katalog</button>' : '<a class="btn-pill" href="../../index.html" style="padding:7px 11px;">' + ico('grid', 'sm') + ' ETHITH</a>') +
            '<div class="unit-badge">' + badgeText + '</div>' +
            '<div>' +
              '<div class="brand-title">' + brandHeading + '</div>' +
              '<div class="brand-sub"><span class="level-pill">' + esc(levelLabel) + '</span><span id="topLessonTitle"></span></div>' +
            '</div>' +
          '</div>' +
          '<div class="top-actions">' +
            '<select class="btn-pill" id="unitSwitcher" style="padding:7px 11px;" title="Boshqa bo‘limga o‘tish">' + switcherOptions + '</select>' +
            '<button class="btn-pill" id="btnCopyLink">' + ico('link', 'sm') + ' Silkani nusxalash</button>' +
            '<button class="btn-pill" id="btnHistory">' + ico('chart', 'sm') + ' Tarix (<span id="histCountBadge">0</span>)</button>' +
            '<button class="btn-pill" id="btnTheme" title="Tungi / Kunduzgi rejim">' + ico('moon', 'sm') + '</button>' +
            '<span class="guest-pill" id="guestBadge">' + ico('user', 'sm') + ' Mehmon rejimi</span>' +
            '<span class="user-pill" id="userBadge" style="display:none;">' +
              ico('checkCircle', 'sm') +
              '<span id="userNameText"></span>' +
              '<button id="btnLogout" style="background:none;border:none;color:inherit;cursor:pointer;display:inline-flex;padding:0;" title="Chiqish">' + ico('logout', 'sm') + '</button>' +
            '</span>' +
            '<button class="btn-login" id="btnOpenLogin">' + ico('login', 'sm') + ' Kirish</button>' +
          '</div>' +
        '</div></header>' +

        '<div class="subbar">' +
          '<div class="lesson-strip" id="lessonStrip"></div>' +
          '<div class="hl-dock">' +
            '<span class="hl-label">' + ico('highlighter', 'sm') + ' Marker:</span>' +
            '<button class="hl-btn off active" data-hl="off">Oddiy</button>' +
            '<button class="hl-btn yellow" data-hl="yellow" title="Sariq"></button>' +
            '<button class="hl-btn green"  data-hl="green"  title="Yashil"></button>' +
            '<button class="hl-btn blue"   data-hl="blue"   title="Ko‘k"></button>' +
            '<button class="hl-btn pink"   data-hl="pink"   title="Pushti"></button>' +
            '<button class="hl-btn eraser" data-hl="eraser">' + ico('eraser', 'sm') + ' O‘chirish</button>' +
            '<button class="hl-btn eraser" id="btnClearAllHl" title="Sahifadagi barcha belgilarni tozalash">' + ico('refresh', 'sm') + ' Tozalash</button>' +
          '</div>' +
        '</div>' +

        '<main class="stage-wrap">' +
          '<section class="lesson-hero">' +
            '<div class="hero-meta">' +
              '<span class="hero-tag">' + ico('book', 'sm') + ' <span id="heroPagesTag"></span></span>' +
              '<span class="hero-tag" id="heroProgressTag"></span>' +
            '</div>' +
            '<h1 class="hero-title highlightable" id="heroLessonTitle"></h1>' +
            '<p class="hero-desc highlightable" id="heroLessonDesc"></p>' +
          '</section>' +
          '<nav class="stepper" id="stepper"></nav>' +
          '<div id="exerciseStage"></div>' +
        '</main>' +

        '<footer class="bottom-dock"><div class="bottom-dock-inner">' +
          '<button class="nav-btn btn-prev" id="btnPrev">' + ico('arrowLeft') + ' Oldingisi</button>' +
          '<div class="dock-progress-pill" id="dockProgressPill"></div>' +
          '<button class="nav-btn btn-next" id="btnNext">Keyingisi ' + ico('arrowRight') + '</button>' +
        '</div></footer>' +

        '<div class="overlay" id="loginOverlay"><div class="modal-box">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">' +
            '<h3 class="modal-title">' + ico('login') + ' ETHITH Hisobga Kirish</h3>' +
            '<button class="btn-pill" id="btnCloseLogin" style="padding:6px 9px;">' + ico('close', 'sm') + '</button>' +
          '</div>' +
          '<p style="margin:0 0 14px;font-size:13px;color:var(--text-muted);line-height:1.5;">Mehmon rejimida barcha mashq va testlarni erkin yechishingiz mumkin, lekin natija tizimga yozilmaydi. Hisobingiz bilan kirganingizda oxirgi 5 ta yechilgan test tarixi aniq sana va soati bilan o‘quvchi tahlilida saqlanadi.</p>' +
          '<label style="font-size:11.5px;font-weight:800;color:var(--text-muted);">LOGIN YOKI ISM:</label>' +
          '<input type="text" class="modal-input" id="inpLoginUser" placeholder="Login yoki ismingizni kiriting" />' +
          '<label style="display:block;margin-top:12px;font-size:11.5px;font-weight:800;color:var(--text-muted);">PAROL:</label>' +
          '<input type="password" class="modal-input" id="inpLoginPass" placeholder="Parolingiz" />' +
          '<div style="display:flex;gap:10px;margin-top:18px;">' +
            '<button class="nav-btn btn-next" id="btnDoLogin" style="flex:1;justify-content:center;">' + ico('check') + ' Kirish va Saqlash</button>' +
          '</div>' +
        '</div></div>' +

        '<div class="overlay" id="historyOverlay"><div class="modal-box" style="max-width:520px;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">' +
            '<div>' +
              '<h3 class="modal-title">' + ico('chart') + ' O‘quvchi Tahlili · Oxirgi 5 ta test</h3>' +
              '<div style="font-size:12px;color:var(--text-muted);font-weight:600;" id="histUserSubtitle"></div>' +
            '</div>' +
            '<button class="btn-pill" id="btnCloseHistory" style="padding:6px 9px;">' + ico('close', 'sm') + '</button>' +
          '</div>' +
          '<div id="historyListBody" style="max-height:58vh;overflow-y:auto;margin-top:12px;"></div>' +
        '</div></div>' +

        '<div class="eb-lightbox" id="ebLightbox"><img id="ebLightboxImg" src="" alt="" /></div>' +
        '<div class="toast" id="toast"></div>';

      // ==================== STATE ====================
      var params = new URLSearchParams(window.location.search);
      var initLessonCode = params.get('lesson') || unitData.lessons[0].code;
      var initLessonIdx = unitData.lessons.findIndex(function(l) { return l.code === initLessonCode; });
      if (initLessonIdx === -1) initLessonIdx = 0;
      var initExIdx = Math.max(0, (parseInt(params.get('ex'), 10) || 1) - 1);

      var state = {
        lessonIdx: initLessonIdx,
        step: initExIdx,
        answers: {},      // keyed by lessonCode + '_' + exIdx
        checked: {},      // ONLY set true after finishing on Natija screen
        finished: {},     // keyed by lessonCode
        reviewFilter: 'all', // 'all' | 'wrong' | 'correct'
        scores: {},       // keyed by lessonCode + '_' + exIdx
        savedLessons: {}, // keyed by lessonCode
        ican: {}
      };

      function curLesson() { return unitData.lessons[state.lessonIdx]; }
      function exKey(exIdx) { return curLesson().code + '_' + exIdx; }

      // ==================== TOAST ====================
      var toastTimer = null;
      function showToast(msg, iconName) {
        var el = document.getElementById('toast');
        el.innerHTML = ico(iconName || 'info', 'sm') + '<span>' + esc(msg) + '</span>';
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function() { el.classList.remove('show'); }, 3200);
      }

      // ==================== AUTH UI ====================
      function updateHistoryBadge() {
        var arr = getStudentHistory();
        var badge = document.getElementById('histCountBadge');
        if (badge) badge.textContent = Math.min(5, arr.length);
      }

      function renderAuthUI() {
        var gb = document.getElementById('guestBadge');
        var ub = document.getElementById('userBadge');
        var bl = document.getElementById('btnOpenLogin');
        var ut = document.getElementById('userNameText');
        if (currentUser) {
          gb.style.display = 'none';
          bl.style.display = 'none';
          ub.style.display = 'inline-flex';
          ut.textContent = currentUser.name || currentUser.login;
        } else {
          gb.style.display = 'inline-flex';
          bl.style.display = 'inline-flex';
          ub.style.display = 'none';
        }
        updateHistoryBadge();
      }

      // ==================== 4-COLOR HIGHLIGHTER (SESSION-ONLY, NO STALE STICKY HIGHLIGHTS) ====================
      var activeHlColor = 'off';
      var sessionHighlights = {};
      function hasInteractiveDescendant(el) {
        return !!(el && el.querySelector && el.querySelector('input,button,select,textarea,.drop-slot,.cross-word,.match-item'));
      }
      function persistHighlights() {
        var lCode = curLesson().code;
        if (!sessionHighlights[lCode]) sessionHighlights[lCode] = {};
        document.querySelectorAll('[data-hlid]').forEach(function(el) {
          if (hasInteractiveDescendant(el)) return;
          if (el.querySelector('.hl-mark')) sessionHighlights[lCode][el.dataset.hlid] = el.innerHTML;
          else delete sessionHighlights[lCode][el.dataset.hlid];
        });
      }
      function restoreHighlights() {
        var map = sessionHighlights[curLesson().code] || {};
        document.querySelectorAll('[data-hlid]').forEach(function(el) {
          if (hasInteractiveDescendant(el)) return;
          if (map[el.dataset.hlid] && map[el.dataset.hlid].indexOf('hl-mark') !== -1) {
            el.innerHTML = map[el.dataset.hlid];
          }
        });
      }

      var btnClearAllHl = document.getElementById('btnClearAllHl');
      if (btnClearAllHl) {
        btnClearAllHl.onclick = function() {
          sessionHighlights[curLesson().code] = {};
          document.querySelectorAll('.hl-mark').forEach(function(mark) {
            var p = mark.parentNode;
            if (!p) return;
            while (mark.firstChild) p.insertBefore(mark.firstChild, mark);
            p.removeChild(mark);
            p.normalize();
          });
          showToast('Barcha marker belgilari tozalandi', 'refresh');
        };
      }

      document.querySelectorAll('.hl-btn[data-hl]').forEach(function(btn) {
        btn.onclick = function() {
          activeHlColor = btn.dataset.hl;
          document.querySelectorAll('.hl-btn[data-hl]').forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          document.body.classList.toggle('hl-active', activeHlColor !== 'off' && activeHlColor !== 'eraser');
          document.body.classList.toggle('hl-mode-eraser', activeHlColor === 'eraser');
          if (activeHlColor === 'off') showToast('Oddiy rejim yoqildi');
          else if (activeHlColor === 'eraser') showToast('O‘chirish rejimi: belgilangan so‘z ustiga bosing', 'eraser');
          else showToast('Marker yoqildi: istalgan so‘z yoki jumlani tanlang', 'highlighter');
        };
      });

      function applyHighlightSelection() {
        if (activeHlColor === 'off' || activeHlColor === 'eraser') return;
        var sel = window.getSelection();
        if (!sel || sel.isCollapsed || !sel.rangeCount) return;
        var range = sel.getRangeAt(0);
        var node = range.commonAncestorContainer;
        var el = node.nodeType === 1 ? node : node.parentElement;
        if (!el || !el.closest('.highlightable') || el.closest('input,button,select,textarea')) return;
        try {
          var span = document.createElement('span');
          span.className = 'hl-mark';
          span.dataset.color = activeHlColor;
          range.surroundContents(span);
          sel.removeAllRanges();
          persistHighlights();
        } catch(e) {
          showToast('Bir qator ichidagi so‘zlarni tanlab belgilang');
        }
      }
      document.addEventListener('mouseup', function() { setTimeout(applyHighlightSelection, 10); });
      document.addEventListener('touchend', function() { setTimeout(applyHighlightSelection, 40); });
      document.addEventListener('click', function(e) {
        var mark = e.target.closest('.hl-mark');
        if (mark && activeHlColor === 'eraser') {
          var p = mark.parentNode;
          while (mark.firstChild) p.insertBefore(mark.firstChild, mark);
          p.removeChild(mark);
          p.normalize();
          persistHighlights();
          showToast('Belgi olib tashlandi', 'eraser');
        }
      });

      // ==================== LESSON LOCK STRIP ====================
      function renderLessonStrip() {
        var strip = document.getElementById('lessonStrip');
        var curL = curLesson();
        var html = '';
        unitData.lessons.forEach(function(ls, idx) {
          var locked = isLessonLocked(ls.code);
          var isCur = idx === state.lessonIdx;
          var cls = isCur ? 'lesson-chip active' : (locked ? 'lesson-chip locked' : 'lesson-chip open');
          var iconHtml = isCur ? ico('book', 'sm') : (locked ? ico('lock', 'sm') : ico('unlock', 'sm'));
          html += '<button class="' + cls + '" data-lidx="' + idx + '" title="' + esc(ls.code + ' ' + ls.title) + '">' + iconHtml + ' ' + esc(ls.code) + '</button>';
        });

        // Teacher Homework Lock Control (only on Book units, not standalone tests)
        if (!isTestMode && isTeacherOrAdmin()) {
          var curMax = getAssignedHomeworkCode() || 'none';
          html += '<select class="hw-assign-select" id="hwAssignSelect" title="Uy vazifasi qulf chegarasini belgilash">' +
            '<option value="none"' + (curMax === 'none' ? ' selected' : '') + '>Qulf: Hammasi ochiq</option>' +
            levelLessonsList.map(function(c) {
              return '<option value="' + c + '"' + (curMax === c ? ' selected' : '') + '>Uy vazifasi: ' + c + ' gacha ochiq</option>';
            }).join('') +
          '</select>';
        }
        strip.innerHTML = html;

        strip.querySelectorAll('.lesson-chip').forEach(function(b) {
          b.onclick = function() {
            var idx = Number(b.dataset.lidx);
            var targetL = unitData.lessons[idx];
            if (isLessonLocked(targetL.code)) {
              showToast(targetL.code + ' mavzusi qulflangan. Ustoz uy vazifasi bergach ochiladi.', 'lock');
              return;
            }
            state.lessonIdx = idx;
            state.step = 0;
            updateUrl();
            renderAll();
          };
        });

        var hwSel = document.getElementById('hwAssignSelect');
        if (hwSel) {
          hwSel.onchange = function() {
            if (hwSel.value === 'none') {
              try { localStorage.removeItem(HW_LIMIT_KEY); } catch(e) {}
              showToast('Barcha ' + levelLabel + ' mavzulari ochildi', 'unlock');
            } else {
              try { localStorage.setItem(HW_LIMIT_KEY, hwSel.value); } catch(e) {}
              showToast('Uy vazifasi ' + hwSel.value + ' etib belgilandi: ungacha ochiq, keyingilari qulflandi', 'lock');
            }
            renderLessonStrip();
          };
        }
      }

      // ==================== GRADING ENGINE ====================
      function getExState(exIdx) {
        var k = exKey(exIdx);
        if (!state.answers[k]) state.answers[k] = {};
        return state.answers[k];
      }

      function matchAccepted(userVal, accepted) {
        var u = norm(userVal);
        if (!u) return false;
        var list = Array.isArray(accepted) ? accepted : [accepted];
        return list.some(function(a) { return norm(a) === u; });
      }

      function matchAcceptedOrder(userVal, accepted) {
        var u = normOrder(userVal);
        if (!u) return false;
        var list = Array.isArray(accepted) ? accepted : [accepted];
        return list.some(function(a) { return normOrder(a) === u; });
      }

      function gradeExercise(exIdx) {
        var les = curLesson();
        var ex = les.exercises[exIdx];
        if (!ex) return { correct: 0, total: 0 };
        var ans = getExState(exIdx);
        var correct = 0, total = 0;

        if (ex.type === 'drag_photo' || ex.type === 'drag_fill') {
          ex.items.forEach(function(it, i) {
            if (it.example) return;
            total++;
            var v = ans[i];
            var txt = (v && typeof v === 'object') ? v.text : v;
            if (matchAccepted(txt, it.ans)) correct++;
          });
        } else if (ex.type === 'match_lines') {
          var pairs = ans.pairs || {};
          ex.left.forEach(function(l) {
            if (l.example) return;
            total++;
            if (pairs[l.n] === ex.key[l.n]) correct++;
          });
        } else if (ex.type === 'dialogue') {
          Object.keys(ex.key).forEach(function(gk) {
            total++;
            if (matchAccepted(ans[gk], ex.key[gk])) correct++;
          });
        } else if (ex.type === 'quick_choice' || ex.type === 'fill_blank') {
          ex.items.forEach(function(it, i) {
            if (it.example) return;
            if (Array.isArray(it.blanks)) {
              it.blanks.forEach(function(bl, bi) {
                if (bl.example) return;
                total++;
                if (matchAccepted(ans[i + '_' + bi], bl.ans)) correct++;
              });
            } else {
              total++;
              if (matchAccepted(ans[i], it.ans)) correct++;
            }
          });
        } else if (ex.type === 'circle_opt' || ex.type === 'reading_qa') {
          ex.items.forEach(function(it, i) {
            if (it.example) return;
            total++;
            if (ex.type === 'reading_qa') {
              if (matchAccepted(ans[i], it.ans)) correct++;
            } else {
              var isInline = (it.before !== undefined || it.after !== undefined);
              if (isInline ? (ans[i] === it.ans) : (ans[i] === it.ans)) correct++;
            }
          });
        } else if (ex.type === 'cross_out') {
          ex.items.forEach(function(it, i) {
            if (it.example) return;
            total++;
            if (ans[i] === it.wrongIdx) correct++;
          });
        } else if (ex.type === 'word_order') {
          ex.items.forEach(function(it, i) {
            if (it.example) return;
            total++;
            var chosen = Array.isArray(ans[i]) ? ans[i].map(function(x) { return x.w; }).join(' ') : '';
            if (matchAcceptedOrder(chosen, it.ans)) correct++;
          });
        } else if (ex.type === 'word_classify') {
          ex.words.forEach(function(wObj, wi) {
            if (wObj.example) return;
            total++;
            if (ans[wi] === wObj.bucket) correct++;
          });
        } else if (ex.type === 'table_fill') {
          (ex.rows || []).forEach(function(row, ri) {
            (row || []).forEach(function(cell, ci) {
              if (cell && typeof cell === 'object' && cell.ans !== undefined && !cell.example) {
                total++;
                if (matchAccepted(ans[ri + '_' + ci], cell.ans)) correct++;
              }
            });
          });
        }

        state.scores[exKey(exIdx)] = { correct: correct, total: total };
        return { correct: correct, total: total };
      }

      function getLessonTotals() {
        var les = curLesson();
        var c = 0, t = 0;
        les.exercises.forEach(function(_, idx) {
          var r = gradeExercise(idx);
          c += r.correct;
          t += r.total;
        });
        return { correct: c, total: t, pct: t > 0 ? Math.round((c / t) * 100) : 0 };
      }

      function fmtAccepted(a) {
        return Array.isArray(a) ? a[0] : String(a || '');
      }

      // Collect per-item mistake & answer breakdown across all 11 exercise types
      function collectExerciseDetails(exIdx) {
        var les = curLesson();
        var ex = les.exercises[exIdx];
        if (!ex) return [];
        var ans = getExState(exIdx);
        var rows = [];

        if (ex.type === 'drag_photo' || ex.type === 'drag_fill') {
          ex.items.forEach(function(it, i) {
            if (it.example) return;
            var v = ans[i];
            var txt = (v && typeof v === 'object') ? (v.text || '') : (v || '');
            var ok = matchAccepted(txt, it.ans);
            rows.push({
              num: it.num || (i + 1),
              prompt: ((it.before || '') + ' ___ ' + (it.after || '')).trim(),
              userAns: txt,
              correctAns: fmtAccepted(it.ans),
              isCorrect: ok,
              isBlank: !String(txt || '').trim()
            });
          });
        } else if (ex.type === 'match_lines') {
          var pairs = ans.pairs || {};
          var rightMap = {};
          (ex.right || []).forEach(function(r) {
            var rTxt = r.text !== undefined ? r.text : (r.t || '');
            rightMap[r.l] = r.l + ') ' + rTxt;
          });
          ex.left.forEach(function(l) {
            if (l.example) return;
            var uL = pairs[l.n] || '';
            var cL = ex.key[l.n];
            var lTxt = l.text !== undefined ? l.text : (l.t || '');
            rows.push({
              num: l.n,
              prompt: lTxt,
              userAns: uL ? (rightMap[uL] || uL) : '',
              correctAns: rightMap[cL] || cL,
              isCorrect: uL === cL,
              isBlank: !uL
            });
          });
        } else if (ex.type === 'dialogue') {
          var gapPrompts = {};
          (ex.lines || []).forEach(function(ln) {
            var spk = ln.speaker ? (ln.speaker + ': ') : '';
            if (typeof ln.text === 'string') {
              var cleanLine = ln.text.replace(/\{\{ex:([^}]+)\}\}/g, '$1');
              var matches = ln.text.match(/\{\{([^}]+)\}\}/g) || [];
              matches.forEach(function(m) {
                var tok = m.slice(2, -2);
                if (tok.indexOf('ex:') !== 0) {
                  gapPrompts[tok] = spk + cleanLine.replace(/\{\{([^}]+)\}\}/g, function(_, t2) { return t2 === tok ? '___' : '(' + t2 + ')'; });
                }
              });
            } else if (Array.isArray(ln.parts)) {
              ln.parts.forEach(function(p) {
                if (p && typeof p === 'object' && p.gap) {
                  var tok = String(p.gap);
                  var built = ln.parts.map(function(p2) {
                    if (typeof p2 === 'string') return p2;
                    if (p2 && p2.example) return p2.example;
                    if (p2 && p2.gap) return String(p2.gap) === tok ? '___' : '(' + p2.gap + ')';
                    return '';
                  }).join('');
                  gapPrompts[tok] = spk + built;
                }
              });
            }
          });
          Object.keys(ex.key).sort(function(a, b) { return Number(a) - Number(b); }).forEach(function(gk) {
            var uTxt = ans[gk] || '';
            var cAns = ex.key[gk];
            rows.push({
              num: gk,
              prompt: gapPrompts[gk] || ('Bo‘sh o‘rin #' + gk),
              userAns: uTxt,
              correctAns: fmtAccepted(cAns),
              isCorrect: matchAccepted(uTxt, cAns),
              isBlank: !String(uTxt || '').trim()
            });
          });
        } else if (ex.type === 'quick_choice' || ex.type === 'fill_blank') {
          ex.items.forEach(function(it, i) {
            if (it.example) return;
            if (Array.isArray(it.blanks)) {
              it.blanks.forEach(function(bl, bi) {
                if (bl.example) return;
                var uTxt = ans[i + '_' + bi] || '';
                var blPrompt = ((bl.speaker ? (bl.speaker + ': ') : '') + (bl.before || '') + ' ___ ' + (bl.after || '')).trim();
                rows.push({
                  num: (i + 1) + (it.blanks.length > 1 ? ('.' + (bi + 1)) : ''),
                  prompt: blPrompt || ('Savol ' + (i + 1)),
                  userAns: uTxt,
                  correctAns: fmtAccepted(bl.ans),
                  isCorrect: matchAccepted(uTxt, bl.ans),
                  isBlank: !String(uTxt || '').trim()
                });
              });
            } else {
              var uVal = ans[i] || '';
              var pTxt = it.q || it.text || (((it.prompt ? (it.prompt + ' — ') : '') + (it.before || '') + ' ___ ' + (it.after || '')).trim()) || ('Savol ' + (i + 1));
              rows.push({
                num: i + 1,
                prompt: pTxt,
                userAns: uVal,
                correctAns: fmtAccepted(it.ans),
                isCorrect: matchAccepted(uVal, it.ans),
                isBlank: !String(uVal || '').trim()
              });
            }
          });
        } else if (ex.type === 'circle_opt' || ex.type === 'reading_qa') {
          var letters = ['a', 'b', 'c', 'd', 'e'];
          ex.items.forEach(function(it, i) {
            if (it.example) return;
            var uVal = ans[i] || '';
            var isReading = (ex.type === 'reading_qa');
            var isInlineCircle = (!isReading && (it.before !== undefined || it.after !== undefined));
            var ok = isReading ? matchAccepted(uVal, it.ans) : (uVal === it.ans);
            var pTxt = '';
            var uDisp = uVal;
            var cDisp = fmtAccepted(it.ans);
            if (isReading) {
              pTxt = it.q || ('Savol ' + (i + 1));
            } else if (isInlineCircle) {
              pTxt = ((it.before || '') + ' [ ' + (it.options || []).join(' / ') + ' ] ' + (it.after || '')).trim();
            } else {
              pTxt = it.stem || ('Savol ' + (i + 1));
              var uIdx = letters.indexOf(uVal);
              var cIdx = letters.indexOf(it.ans);
              if (uIdx >= 0 && it.options && it.options[uIdx] !== undefined) uDisp = uVal + ') ' + it.options[uIdx];
              if (cIdx >= 0 && it.options && it.options[cIdx] !== undefined) cDisp = it.ans + ') ' + it.options[cIdx];
            }
            rows.push({
              num: i + 1,
              prompt: pTxt,
              userAns: uDisp,
              correctAns: cDisp,
              isCorrect: ok,
              isBlank: !String(uVal || '').trim()
            });
          });
        } else if (ex.type === 'cross_out') {
          ex.items.forEach(function(it, i) {
            if (it.example) return;
            var wordsArr = it.pair || it.words || [];
            var prefix = it.before || it.label || '';
            var suffix = it.after || '';
            var uIdx = ans[i];
            var uWord = (uIdx !== undefined && wordsArr[uIdx] !== undefined) ? wordsArr[uIdx] : '';
            var cWord = wordsArr[it.wrongIdx] !== undefined ? wordsArr[it.wrongIdx] : '';
            rows.push({
              num: i + 1,
              prompt: (prefix ? prefix + ' ' : '') + wordsArr.join(' / ') + (suffix ? ' ' + suffix : ''),
              userAns: uWord,
              correctAns: cWord,
              isCorrect: uIdx === it.wrongIdx,
              isBlank: uIdx === undefined
            });
          });
        } else if (ex.type === 'word_order') {
          ex.items.forEach(function(it, i) {
            if (it.example) return;
            var chosen = Array.isArray(ans[i]) ? ans[i].map(function(x) { return x.w; }).join(' ') : '';
            rows.push({
              num: i + 1,
              prompt: it.words.join(' / '),
              userAns: chosen,
              correctAns: fmtAccepted(it.ans),
              isCorrect: matchAcceptedOrder(chosen, it.ans),
              isBlank: !chosen.trim()
            });
          });
        } else if (ex.type === 'word_classify') {
          ex.words.forEach(function(wObj, wi) {
            if (wObj.example) return;
            var uBi = ans[wi];
            rows.push({
              num: wi + 1,
              prompt: wObj.word,
              userAns: (uBi !== undefined && ex.buckets[uBi]) ? ex.buckets[uBi] : '',
              correctAns: ex.buckets[wObj.bucket] || '',
              isCorrect: uBi === wObj.bucket,
              isBlank: uBi === undefined
            });
          });
        } else if (ex.type === 'table_fill') {
          var qn = 0;
          (ex.rows || []).forEach(function(row, ri) {
            var rowHint = row.map(function(c) { return (typeof c === 'string') ? c : (c && c.example ? c.example : '___'); }).join(' | ');
            (row || []).forEach(function(cell, ci) {
              if (cell && typeof cell === 'object' && cell.ans !== undefined && !cell.example) {
                qn++;
                var uVal = ans[ri + '_' + ci] || '';
                var colHdr = (ex.headers && ex.headers[ci]) ? (ex.headers[ci] + ': ') : '';
                rows.push({
                  num: qn,
                  prompt: colHdr + rowHint,
                  userAns: uVal,
                  correctAns: fmtAccepted(cell.ans),
                  isCorrect: matchAccepted(uVal, cell.ans),
                  isBlank: !String(uVal || '').trim()
                });
              }
            });
          });
        }
        return rows;
      }

      // ==================== RENDER HEADER, STEPPER & STAGE ====================
      function renderHeroAndStepper() {
        var les = curLesson();
        var exCount = les.exercises.length;
        var isFin = !!state.finished[les.code];
        document.getElementById('topLessonTitle').textContent = isTestMode ? les.title : (les.code + ' ' + les.title);
        document.getElementById('heroPagesTag').textContent = isTestMode
          ? ('Oxford Navigate · ' + levelLabel + ' · ' + (bookMode === 'progress_test' ? ('Progress Test ' + unitData.unit) : ('Unit Test ' + unitData.unit)))
          : ('Oxford Navigate · ' + levelLabel + ' · Unit ' + unitData.unit + ' · Page ' + (les.pages || ''));
        document.getElementById('heroLessonTitle').textContent = isTestMode ? les.title : (les.code + ' ' + les.title);
        document.getElementById('heroLessonDesc').textContent = les.desc || '';
        document.getElementById('heroProgressTag').textContent = state.step < exCount ? ('Mashq ' + (state.step + 1) + ' / ' + exCount) : 'Yakuniy Natija';

        var stepper = document.getElementById('stepper');
        var sHtml = '';
        les.exercises.forEach(function(ex, idx) {
          var k = exKey(idx);
          var isAct = idx === state.step;
          var sc = state.scores[k];
          var isDone = isFin && state.checked[k] && sc && sc.total > 0 && sc.correct === sc.total;
          var bookNum = extractBookExNum(ex, idx);
          var stLabel = ex.shortTitle;
          if (!stLabel && ex.title) {
            var cleanedT = String(ex.title)
              .replace(/^(Vocabulary extension|Vocabulary development|Vocabulary|Grammar|Reading|Speaking|Writing|Review)\s*:\s*/i, '')
              .replace(/^(?:Review\s+)?\d+[a-z]?(?:-\d+[a-z]?)?\.?\s*/i, '')
              .trim();
            stLabel = cleanedT.length > 24 ? (cleanedT.slice(0, 22).trim() + '…') : cleanedT;
          }
          sHtml += '<button class="step-pill ' + (isAct ? 'active' : '') + ' ' + (isDone ? 'done' : '') + '" data-step="' + idx + '">' +
            '<span class="num">' + (isDone ? ico('check', 'sm') : esc(bookNum)) + '</span>' +
            '<span>' + esc(stLabel || ('Mashq ' + bookNum)) + '</span>' +
          '</button>';
        });
        sHtml += '<button class="step-pill ' + (state.step === exCount ? 'active' : '') + '" data-step="' + exCount + '">' +
          '<span class="num">' + ico('award', 'sm') + '</span><span>Natija</span></button>';
        stepper.innerHTML = sHtml;

        stepper.querySelectorAll('.step-pill').forEach(function(b) {
          b.onclick = function() {
            var targetStep = Number(b.dataset.step);
            if (targetStep === exCount && !state.finished[les.code]) {
              showToast('Avval barcha mashqlarni bajarib, oxirgi mashqda Yakunlash tugmasini bosing', 'info');
              return;
            }
            goToStep(targetStep);
          };
        });

        document.getElementById('btnPrev').disabled = (state.step === 0);
        var dockPill = document.getElementById('dockProgressPill');
        var btnNext = document.getElementById('btnNext');
        if (state.step >= exCount) {
          if (dockPill) dockPill.innerHTML = ico('award', 'sm') + ' Yakuniy Natija va Xatolar Tahlili';
          btnNext.innerHTML = ico('refresh') + ' Qayta ishlash';
        } else {
          if (dockPill) dockPill.innerHTML = ico('layers', 'sm') + ' Mashq ' + (state.step + 1) + ' / ' + exCount;
          btnNext.innerHTML = (state.step === exCount - 1)
            ? (ico('award') + ' Yakunlash va natijani ko‘rish')
            : ('Keyingisi ' + ico('arrowRight'));
        }
      }

      function extractBookExNum(ex, idx) {
        if (ex && ex.num) return String(ex.num).replace(/^Review\s*/i, 'R');
        var t = String((ex && ex.title) || '').trim();
        var mRev = t.match(/^Review\s+(\d+[a-z]?)/i);
        if (mRev) return 'R' + mRev[1];
        var mLead = t.match(/^(?:\d+\.\d+\s+Ex\s+)?(\d+[a-z]?)(?:[-–&]\d+[a-z]?)?[\.\s:)]/i);
        if (mLead) return mLead[1];
        return String(idx + 1);
      }

      function scoreBadgeHtml(exIdx) {
        var les = curLesson();
        var k = exKey(exIdx);
        var bNum = extractBookExNum(les.exercises[exIdx], exIdx);
        if (!state.finished[les.code] || !state.checked[k]) {
          var lbl = /^R/i.test(bNum) ? ('Review ' + bNum.slice(1)) : ('Ex ' + bNum);
          return '<div class="ex-score-badge">' + esc(lbl) + ' · ' + (exIdx + 1) + ' / ' + les.exercises.length + '</div>';
        }
        var r = state.scores[k] || gradeExercise(exIdx);
        var perf = r.total > 0 && r.correct === r.total;
        return '<div class="ex-score-badge ' + (perf ? 'perfect' : '') + '">' + (perf ? ico('checkCircle', 'sm') + ' ' : '') + r.correct + ' / ' + r.total + ' to‘g‘ri</div>';
      }

      function catClass(cat) {
        var c = String(cat || '').toLowerCase();
        if (c.indexOf('grammar') !== -1) return 'cat-grammar';
        if (c.indexOf('reading') !== -1) return 'cat-reading';
        if (c.indexOf('writing') !== -1 || c.indexOf('speaking') !== -1) return 'cat-writing';
        if (c.indexOf('pronun') !== -1) return 'cat-pron';
        return 'cat-vocab';
      }

      function exFiguresHtml(ex) {
        var figs = [];
        if (Array.isArray(ex.figures) && ex.figures.length) {
          figs = ex.figures.map(function(f) { return typeof f === 'string' ? { src: f, caption: '' } : f; });
        } else if (ex.figureImg) {
          figs = [{ src: ex.figureImg, caption: ex.figureCaption || '' }];
        }
        if (!figs.length) return '';
        return '<div class="ex-figures-strip ' + (figs.length === 1 ? 'single' : '') + '">' +
          figs.map(function(f) {
            return '<div class="ex-figure-card" data-zoomsrc="' + esc(f.src) + '">' +
              '<img src="' + esc(f.src) + '" alt="' + esc(f.caption || 'Kitob rasmi') + '" loading="lazy" />' +
              '<div class="ex-figure-cap"><span>' + esc(f.caption || 'Oxford kitobidan asl rasm') + '</span><span class="ex-figure-zoom-tag">Kattalashtirish</span></div>' +
            '</div>';
          }).join('') +
        '</div>';
      }

      function bindFigureZoom(stage) {
        var lb = document.getElementById('ebLightbox');
        var lbImg = document.getElementById('ebLightboxImg');
        if (!lb || !lbImg) return;
        stage.querySelectorAll('.ex-figure-card[data-zoomsrc]').forEach(function(card) {
          card.onclick = function() {
            lbImg.src = card.dataset.zoomsrc;
            lb.classList.add('open');
          };
        });
        lb.onclick = function() { lb.classList.remove('open'); };
      }

      function deriveCategory(ex) {
        if (ex.category) return ex.category;
        var t = String(ex.title || '');
        var m = t.match(/^(Vocabulary extension|Vocabulary|Grammar|Reading|Speaking|Writing|Review)\b/i);
        if (m) return m[1];
        if (ex.type === 'reading_qa') return 'Reading';
        if (ex.type === 'dialogue') return 'Speaking';
        return isTestMode ? 'Test' : 'Practice';
      }

      function exHeaderHtml(ex, exIdx, extraRight) {
        var catLbl = deriveCategory(ex);
        var hintTxt = ex.hint || ex.instruction || '';
        return '<div class="ex-header"><div>' +
          '<span class="ex-cat ' + catClass(catLbl) + '">' + esc(catLbl) + '</span>' +
          '<h2 class="ex-title highlightable" data-hlid="' + exKey(exIdx) + '_t">' + esc(ex.title) + '</h2>' +
          (hintTxt ? '<p class="ex-hint">' + esc(hintTxt) + '</p>' : '') +
        '</div><div style="display:flex;gap:8px;align-items:center;">' + (extraRight || '') + scoreBadgeHtml(exIdx) + '</div></div>' + exFiguresHtml(ex);
      }

      // ==================== RENDER CURRENT EXERCISE ====================
      function renderStage() {
        var stage = document.getElementById('exerciseStage');
        var les = curLesson();

        if (isLessonLocked(les.code)) {
          stage.innerHTML = '<div class="locked-screen">' +
            '<div class="locked-icon-circle">' + ico('lock', 'xl') + '</div>' +
            '<h2 style="margin:0 0 8px;">' + esc(les.code + ' ' + les.title) + ' hozircha qulflangan</h2>' +
            '<p style="color:var(--text-muted);max-width:440px;margin:0 auto 20px;line-height:1.5;">Ustoz ushbu mavzuni uy vazifasi qilib belgilagandan so‘ng avtomatik ochiladi. Ungacha oldingi barcha mavzularni bemalol ishlashingiz mumkin.</p>' +
          '</div>';
          return;
        }

        if (state.step >= les.exercises.length) {
          renderSummary(stage);
          return;
        }

        var exIdx = state.step;
        var ex = les.exercises[exIdx];
        if (ex.type === 'drag_photo') renderDragPhoto(stage, ex, exIdx);
        else if (ex.type === 'drag_fill') renderDragFill(stage, ex, exIdx);
        else if (ex.type === 'match_lines') renderMatchLines(stage, ex, exIdx);
        else if (ex.type === 'dialogue') renderDialogue(stage, ex, exIdx);
        else if (ex.type === 'quick_choice') renderQuickChoice(stage, ex, exIdx);
        else if (ex.type === 'fill_blank') renderFillBlank(stage, ex, exIdx);
        else if (ex.type === 'circle_opt') renderCircleOpt(stage, ex, exIdx);
        else if (ex.type === 'cross_out') renderCrossOut(stage, ex, exIdx);
        else if (ex.type === 'word_order') renderWordOrder(stage, ex, exIdx);
        else if (ex.type === 'word_classify') renderWordClassify(stage, ex, exIdx);
        else if (ex.type === 'reading_qa') renderReadingQA(stage, ex, exIdx);
        else if (ex.type === 'table_fill') renderTableFill(stage, ex, exIdx);

        bindFigureZoom(stage);
        restoreHighlights();
      }

      // 1. DRAG_PHOTO
      function renderDragPhoto(stage, ex, exIdx) {
        var ans = getExState(exIdx);
        var isChk = !!state.checked[exKey(exIdx)];
        var usedIds = {};
        ex.bank.forEach(function(b, bi) { if (b.example) usedIds['b' + bi] = true; });
        Object.keys(ans).forEach(function(k) {
          if (k !== '_sel' && ans[k] && ans[k].chipId) usedIds[ans[k].chipId] = true;
        });

        var html = '<div class="ex-card">' + exHeaderHtml(ex, exIdx) +
          '<div class="word-bank"><div class="word-bank-label">' + ico('layers', 'sm') + ' So‘zlar qutisi (tortib qo‘ying yoki bosing):</div>' +
          ex.bank.map(function(b, bi) {
            var cid = 'b' + bi;
            var used = !!usedIds[cid];
            var sel = ans._sel === cid;
            return '<div class="drag-chip ' + (used ? 'used' : '') + ' ' + (sel ? 'selected' : '') + '" draggable="' + (!used) + '" data-cid="' + cid + '" data-txt="' + esc(b.text) + '">' + esc(b.text) + '</div>';
          }).join('') + '</div><div class="photo-grid">' +
          ex.items.map(function(it, i) {
            var body = '';
            if (it.example) {
              body = esc(it.before) + ' <span class="drop-slot example">' + esc(it.example) + '</span> ' + esc(it.after || '');
            } else {
              var v = ans[i];
              var cls = 'drop-slot' + (v ? ' filled' : '');
              var corr = '';
              if (isChk) {
                var ok = v && matchAccepted(v.text, it.ans);
                cls += ok ? ' correct' : ' wrong';
                if (!ok) corr = '<span class="ans-correction">' + esc(Array.isArray(it.ans) ? it.ans[0] : it.ans) + '</span>';
              }
              body = esc(it.before) + ' <span class="' + cls + '" data-slot="' + i + '">' + (v ? esc(v.text) : 'bu yerga qo‘ying') + '</span> ' + esc(it.after || '') + corr;
            }
            return '<div class="photo-card">' +
              '<div class="photo-wrap"><img src="' + esc(it.img) + '" alt="' + esc(it.label || '') + '" /><span class="photo-num">' + (i + 1) + '</span>' +
              (it.badge ? '<span class="photo-mood">' + esc(it.badge) + '</span>' : '') + '</div>' +
              '<div class="photo-body highlightable" data-hlid="' + exKey(exIdx) + '_p' + i + '">' + body + '</div></div>';
          }).join('') + '</div></div>';
        stage.innerHTML = html;

        stage.querySelectorAll('.drag-chip:not(.used)').forEach(function(ch) {
          ch.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', JSON.stringify({ chipId: ch.dataset.cid, text: ch.dataset.txt }));
          });
          ch.onclick = function() {
            ans._sel = (ans._sel === ch.dataset.cid) ? null : ch.dataset.cid;
            renderDragPhoto(stage, ex, exIdx);
          };
        });
        stage.querySelectorAll('.drop-slot[data-slot]').forEach(function(slot) {
          var idx = Number(slot.dataset.slot);
          slot.addEventListener('dragover', function(e) { e.preventDefault(); slot.classList.add('drag-over'); });
          slot.addEventListener('dragleave', function() { slot.classList.remove('drag-over'); });
          slot.addEventListener('drop', function(e) {
            e.preventDefault(); slot.classList.remove('drag-over');
            try {
              var d = JSON.parse(e.dataTransfer.getData('text/plain'));
              if (d && d.chipId) { ans[idx] = d; ans._sel = null; state.checked[exKey(exIdx)] = false; renderDragPhoto(stage, ex, exIdx); }
            } catch(err) {}
          });
          slot.onclick = function() {
            if (ans._sel) {
              var bi = parseInt(ans._sel.slice(1), 10);
              var bObj = ex.bank[bi];
              if (bObj) { ans[idx] = { chipId: ans._sel, text: bObj.text }; ans._sel = null; state.checked[exKey(exIdx)] = false; renderDragPhoto(stage, ex, exIdx); }
            } else if (ans[idx]) {
              delete ans[idx]; state.checked[exKey(exIdx)] = false; renderDragPhoto(stage, ex, exIdx);
            } else {
              showToast('Avval tepadagi so‘zlar qutisidan birini tanlang yoki tortib tashlang');
            }
          };
        });
      }

      // 2. DRAG_FILL (Word bank -> sentences)
      function renderDragFill(stage, ex, exIdx) {
        var ans = getExState(exIdx);
        var isChk = !!state.checked[exKey(exIdx)];
        var usedIds = {};
        ex.bank.forEach(function(b, bi) { if (typeof b === 'object' && b.example) usedIds['b' + bi] = true; });
        Object.keys(ans).forEach(function(k) {
          if (k !== '_sel' && ans[k] && ans[k].chipId) usedIds[ans[k].chipId] = true;
        });

        var html = '<div class="ex-card">' + exHeaderHtml(ex, exIdx) +
          '<div class="word-bank"><div class="word-bank-label">' + ico('layers', 'sm') + ' So‘zlar qutisi (tortib tushiring yoki bosing):</div>' +
          ex.bank.map(function(b, bi) {
            var txt = (typeof b === 'string') ? b : b.text;
            var cid = 'b' + bi;
            var used = !!usedIds[cid];
            var sel = ans._sel === cid;
            return '<div class="drag-chip ' + (used ? 'used' : '') + ' ' + (sel ? 'selected' : '') + '" draggable="' + (!used) + '" data-cid="' + cid + '" data-txt="' + esc(txt) + '">' + esc(txt) + '</div>';
          }).join('') + '</div><div class="sentence-list">' +
          ex.items.map(function(it, i) {
            var slotHtml = '';
            if (it.example) {
              slotHtml = '<span class="drop-slot example">' + esc(it.example) + '</span>';
            } else {
              var v = ans[i];
              var cls = 'drop-slot' + (v ? ' filled' : '');
              var corr = '';
              if (isChk) {
                var ok = v && matchAccepted(v.text, it.ans);
                cls += ok ? ' correct' : ' wrong';
                if (!ok) corr = '<span class="ans-correction">' + esc(Array.isArray(it.ans) ? it.ans[0] : it.ans) + '</span>';
              }
              slotHtml = '<span class="' + cls + '" data-slot="' + i + '">' + (v ? esc(v.text) : '...') + '</span>' + corr;
            }
            return '<div class="sentence-row"><div class="row-left highlightable" data-hlid="' + exKey(exIdx) + '_df' + i + '">' +
              '<span class="row-num">' + (i + 1) + '</span>' +
              '<span>' + esc(it.before || '') + ' ' + slotHtml + ' ' + esc(it.after || '') + '</span>' +
            '</div>' + (it.example ? '<span style="font-size:12px;font-weight:800;color:var(--primary-dark);">Namuna</span>' : '') + '</div>';
          }).join('') + '</div></div>';
        stage.innerHTML = html;

        stage.querySelectorAll('.drag-chip:not(.used)').forEach(function(ch) {
          ch.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', JSON.stringify({ chipId: ch.dataset.cid, text: ch.dataset.txt }));
          });
          ch.onclick = function() {
            ans._sel = (ans._sel === ch.dataset.cid) ? null : ch.dataset.cid;
            renderDragFill(stage, ex, exIdx);
          };
        });
        stage.querySelectorAll('.drop-slot[data-slot]').forEach(function(slot) {
          var idx = Number(slot.dataset.slot);
          slot.addEventListener('dragover', function(e) { e.preventDefault(); slot.classList.add('drag-over'); });
          slot.addEventListener('dragleave', function() { slot.classList.remove('drag-over'); });
          slot.addEventListener('drop', function(e) {
            e.preventDefault(); slot.classList.remove('drag-over');
            try {
              var d = JSON.parse(e.dataTransfer.getData('text/plain'));
              if (d && d.chipId) { ans[idx] = d; ans._sel = null; state.checked[exKey(exIdx)] = false; renderDragFill(stage, ex, exIdx); }
            } catch(err) {}
          });
          slot.onclick = function() {
            if (ans._sel) {
              var bi = parseInt(ans._sel.slice(1), 10);
              var bObj = ex.bank[bi];
              var txt = (typeof bObj === 'string') ? bObj : (bObj && bObj.text);
              if (txt) { ans[idx] = { chipId: ans._sel, text: txt }; ans._sel = null; state.checked[exKey(exIdx)] = false; renderDragFill(stage, ex, exIdx); }
            } else if (ans[idx]) {
              delete ans[idx]; state.checked[exKey(exIdx)] = false; renderDragFill(stage, ex, exIdx);
            } else {
              showToast('Avval tepadagi so‘zlar qutisidan birini tanlang');
            }
          };
        });
      }

      // 3. MATCH_LINES (Interactive SVG Bezier Pen Lines)
      function renderMatchLines(stage, ex, exIdx) {
        var ans = getExState(exIdx);
        if (!ans.pairs) {
          ans.pairs = {};
          ex.left.forEach(function(l) { if (l.example && ex.key[l.n]) ans.pairs[l.n] = ex.key[l.n]; });
        }
        var isChk = !!state.checked[exKey(exIdx)];
        var resetBtnHtml = '<button class="btn-pill" id="btnResetMatch" style="font-size:12px;">' + ico('refresh', 'sm') + ' Tozalash</button>';

        stage.innerHTML = '<div class="ex-card">' + exHeaderHtml(ex, exIdx, resetBtnHtml) +
          '<div class="match-board" id="matchBoard"><svg class="match-svg" id="matchSvg"></svg>' +
          '<div class="match-col">' + ex.left.map(function(item, idx) {
            var paired = ans.pairs[item.n];
            var col = LINE_COLORS[idx % LINE_COLORS.length];
            var cls = 'match-item left-item' + (item.example ? ' example-lock' : '') + (ans._pick === item.n ? ' active-pick' : '');
            if (isChk && !item.example) cls += (paired === ex.key[item.n]) ? ' correct' : ' wrong';
            var lTxt = item.text !== undefined ? item.text : (item.t || '');
            return '<div class="' + cls + '" data-left="' + item.n + '">' +
              '<span style="display:flex;align-items:center;gap:9px;"><span class="match-tag">' + esc(item.n) + '</span><span class="highlightable" data-hlid="' + exKey(exIdx) + '_l' + item.n + '">' + esc(lTxt) + '</span></span>' +
              '<span class="match-dot" data-ldot="' + item.n + '" style="' + (paired ? 'border-color:' + col + ';background:' + col : '') + '"></span></div>';
          }).join('') + '</div><div></div><div class="match-col">' +
          ex.right.map(function(item) {
            var ownerN = Object.keys(ans.pairs).find(function(k) { return ans.pairs[k] === item.l; });
            var ownerIdx = ex.left.findIndex(function(x) { return String(x.n) === String(ownerN); });
            var col = ownerIdx >= 0 ? LINE_COLORS[ownerIdx % LINE_COLORS.length] : '';
            var cls = 'match-item right-item' + (item.example ? ' example-lock' : '');
            var rTxt = item.text !== undefined ? item.text : (item.t || '');
            return '<div class="' + cls + '" data-right="' + item.l + '">' +
              '<span style="display:flex;align-items:center;gap:9px;flex:1;"><span class="match-tag" style="color:var(--purple);">' + esc(item.l) + '</span><span class="highlightable" data-hlid="' + exKey(exIdx) + '_r' + item.l + '">' + esc(rTxt) + '</span></span>' +
              '<span class="match-dot" data-rdot="' + item.l + '" style="' + (ownerN ? 'border-color:' + col + ';background:' + col : '') + '"></span></div>';
          }).join('') + '</div></div></div>';

        var board = document.getElementById('matchBoard');
        var svg = document.getElementById('matchSvg');

        function drawLines(preview) {
          if (!board || !svg) return;
          var br = board.getBoundingClientRect();
          var paths = '';
          Object.keys(ans.pairs).forEach(function(lNum) {
            var rLet = ans.pairs[lNum];
            var lDot = board.querySelector('[data-ldot="' + lNum + '"]');
            var rDot = board.querySelector('[data-rdot="' + rLet + '"]');
            if (!lDot || !rDot) return;
            var lr = lDot.getBoundingClientRect(), rr = rDot.getBoundingClientRect();
            var x1 = lr.left + lr.width / 2 - br.left, y1 = lr.top + lr.height / 2 - br.top;
            var x2 = rr.left + rr.width / 2 - br.left, y2 = rr.top + rr.height / 2 - br.top;
            var dx = Math.abs(x2 - x1) * 0.45;
            var lIdx = ex.left.findIndex(function(x) { return String(x.n) === String(lNum); });
            var lObj = ex.left[lIdx];
            var stroke = LINE_COLORS[Math.max(0, lIdx) % LINE_COLORS.length];
            if (isChk && lObj && !lObj.example) stroke = (rLet === ex.key[lNum]) ? '#10b981' : '#f43f5e';
            paths += '<path d="M ' + x1 + ' ' + y1 + ' C ' + (x1 + dx) + ' ' + y1 + ', ' + (x2 - dx) + ' ' + y2 + ', ' + x2 + ' ' + y2 + '" fill="none" stroke="' + stroke + '" stroke-width="3.5" stroke-linecap="round" opacity="0.92" />';
          });
          if (preview) {
            var dxp = Math.abs(preview.x2 - preview.x1) * 0.45;
            paths += '<path d="M ' + preview.x1 + ' ' + preview.y1 + ' C ' + (preview.x1 + dxp) + ' ' + preview.y1 + ', ' + (preview.x2 - dxp) + ' ' + preview.y2 + ', ' + preview.x2 + ' ' + preview.y2 + '" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-dasharray="7 6" stroke-linecap="round" />';
          }
          svg.innerHTML = paths;
        }
        requestAnimationFrame(function() { drawLines(); });
        window._ebRedrawMatch = drawLines;

        var dragLeft = null, dragStart = null;
        var onUp = function(e) {
          if (!dragLeft) return;
          var t = document.elementFromPoint(e.clientX, e.clientY);
          var rEl = t && t.closest('.right-item:not(.example-lock)');
          if (rEl) {
            var rl = rEl.dataset.right;
            Object.keys(ans.pairs).forEach(function(k) {
              var lo = ex.left.find(function(x) { return String(x.n) === String(k); });
              if (ans.pairs[k] === rl && lo && !lo.example) delete ans.pairs[k];
            });
            ans.pairs[dragLeft] = rl;
            ans._pick = null;
            state.checked[exKey(exIdx)] = false;
            dragLeft = null; dragStart = null;
            renderMatchLines(stage, ex, exIdx);
            return;
          }
          dragLeft = null; dragStart = null;
          drawLines();
        };
        board.querySelectorAll('.left-item:not(.example-lock)').forEach(function(el) {
          var n = el.dataset.left;
          el.addEventListener('pointerdown', function() {
            if (activeHlColor !== 'off') return;
            dragLeft = n;
            var dot = el.querySelector('.match-dot'), dr = dot.getBoundingClientRect(), br = board.getBoundingClientRect();
            dragStart = { x1: dr.left + dr.width / 2 - br.left, y1: dr.top + dr.height / 2 - br.top };
            window.addEventListener('pointerup', onUp, { once: true });
          });
          el.onclick = function() {
            if (activeHlColor !== 'off') return;
            ans._pick = (ans._pick === n) ? null : n;
            renderMatchLines(stage, ex, exIdx);
          };
        });
        board.addEventListener('pointermove', function(e) {
          if (!dragLeft || !dragStart) return;
          var br = board.getBoundingClientRect();
          drawLines({ x1: dragStart.x1, y1: dragStart.y1, x2: e.clientX - br.left, y2: e.clientY - br.top });
        });

        board.querySelectorAll('.right-item:not(.example-lock)').forEach(function(el) {
          var rl = el.dataset.right;
          el.onclick = function() {
            if (activeHlColor !== 'off') return;
            if (ans._pick) {
              Object.keys(ans.pairs).forEach(function(k) {
                var lo = ex.left.find(function(x) { return String(x.n) === String(k); });
                if (ans.pairs[k] === rl && lo && !lo.example) delete ans.pairs[k];
              });
              ans.pairs[ans._pick] = rl;
              ans._pick = null;
              state.checked[exKey(exIdx)] = false;
              renderMatchLines(stage, ex, exIdx);
            } else {
              var own = Object.keys(ans.pairs).find(function(k) { return ans.pairs[k] === rl; });
              if (own) { delete ans.pairs[own]; state.checked[exKey(exIdx)] = false; renderMatchLines(stage, ex, exIdx); }
              else showToast('Avval chap tarafdagi qatorlardan birini tanlang');
            }
          };
        });

        var rb = document.getElementById('btnResetMatch');
        if (rb) rb.onclick = function() {
          ans.pairs = {};
          ex.left.forEach(function(l) { if (l.example && ex.key[l.n]) ans.pairs[l.n] = ex.key[l.n]; });
          ans._pick = null; state.checked[exKey(exIdx)] = false;
          renderMatchLines(stage, ex, exIdx);
        };
      }

      // 4. DIALOGUE (Chat bubbles + optional word bank + drag/tap/type)
      function renderDialogue(stage, ex, exIdx) {
        var ans = getExState(exIdx);
        var isChk = !!state.checked[exKey(exIdx)];
        var usedWords = {};
        if (Array.isArray(ex.bank)) {
          ex.bank.forEach(function(w) { if (typeof w === 'object' && w.example) usedWords[norm(w.text)] = true; });
        }
        Object.keys(ex.key).forEach(function(gk) { if (ans[gk]) usedWords[norm(ans[gk])] = true; });

        var bankHtml = '';
        if (Array.isArray(ex.bank) && ex.bank.length) {
          bankHtml = '<div class="word-bank"><div class="word-bank-label">' + ico('layers', 'sm') + ' So‘zlar qutisi (tortib qo‘ying, bosing yoki yozing):</div>' +
            ex.bank.map(function(w) {
              var txt = (typeof w === 'string') ? w : w.text;
              var used = (typeof w === 'object' && w.example) || !!usedWords[norm(txt)];
              var sel = ans._selW === txt;
              return '<div class="drag-chip ' + (used ? 'used' : '') + ' ' + (sel ? 'selected' : '') + '" draggable="' + (!used) + '" data-wtxt="' + esc(txt) + '">' + esc(txt) + '</div>';
            }).join('') + '</div>';
        }

        function buildDialogueGapHtml(token) {
          var tok = String(token);
          var val = ans[tok] || '';
          var cls = 'inline-gap-input';
          var corr = '';
          if (isChk) {
            var ok = matchAccepted(val, ex.key[tok]);
            cls += ok ? ' correct' : ' wrong';
            if (!ok) {
              var exp = Array.isArray(ex.key[tok]) ? ex.key[tok][0] : ex.key[tok];
              corr = '<span class="ans-correction">' + esc(exp) + '</span>';
            }
          }
          return '<sup style="font-size:11px;font-weight:800;color:var(--accent);margin-right:2px;">' + esc(tok) + '</sup><input type="text" class="' + cls + '" data-dg="' + esc(tok) + '" value="' + esc(val) + '" placeholder="..." />' + corr;
        }

        var bubblesHtml = ex.lines.map(function(ln, li) {
          var side = (ln.side === 'b' || (ln.side !== 'a' && li % 2 === 1)) ? 'speaker-b' : 'speaker-a';
          var avCls = side === 'speaker-a' ? 'av-a' : 'av-b';
          var bodyHtml = '';
          if (typeof ln.text === 'string' && ln.text.length) {
            bodyHtml = esc(ln.text).replace(/\{\{([^}]+)\}\}/g, function(_, token) {
              if (token.indexOf('ex:') === 0) {
                return '<span class="drop-slot example" style="min-width:74px;min-height:32px;font-size:20px;">' + esc(token.slice(3)) + '</span>';
              }
              return buildDialogueGapHtml(token);
            });
          } else if (Array.isArray(ln.parts)) {
            bodyHtml = ln.parts.map(function(part) {
              if (typeof part === 'string') return esc(part);
              if (part && part.example) {
                return '<span class="drop-slot example" style="min-width:74px;min-height:32px;font-size:20px;">' + esc(part.example) + '</span>';
              }
              if (part && part.gap !== undefined) {
                return buildDialogueGapHtml(part.gap);
              }
              return '';
            }).join('');
          }
          return '<div class="bubble-row ' + side + '">' +
            '<div class="speaker-avatar ' + avCls + '">' + esc((ln.speaker || 'A').charAt(0).toUpperCase()) + '</div>' +
            '<div class="chat-bubble">' +
              '<span class="speaker-name">' + esc(ln.speaker || '') + '</span>' + bodyHtml +
            '</div></div>';
        }).join('');

        stage.innerHTML = '<div class="ex-card">' + exHeaderHtml(ex, exIdx) + bankHtml + '<div class="chat-dialogue">' + bubblesHtml + '</div></div>';

        function syncDialogueBankUsed() {
          var uMap = {};
          if (Array.isArray(ex.bank)) {
            ex.bank.forEach(function(w) { if (typeof w === 'object' && w.example) uMap[norm(w.text)] = true; });
          }
          Object.keys(ex.key).forEach(function(gk) { if (ans[gk]) uMap[norm(ans[gk])] = true; });
          stage.querySelectorAll('.drag-chip[data-wtxt]').forEach(function(ch) {
            var isU = !!uMap[norm(ch.dataset.wtxt)];
            ch.classList.toggle('used', isU);
            ch.setAttribute('draggable', String(!isU));
          });
        }

        stage.querySelectorAll('.drag-chip[data-wtxt]').forEach(function(ch) {
          ch.addEventListener('dragstart', function(e) {
            if (ch.classList.contains('used')) { e.preventDefault(); return; }
            e.dataTransfer.setData('text/plain', ch.dataset.wtxt);
          });
          ch.onclick = function() {
            if (ch.classList.contains('used')) return;
            ans._selW = (ans._selW === ch.dataset.wtxt) ? null : ch.dataset.wtxt;
            renderDialogue(stage, ex, exIdx);
          };
        });
        stage.querySelectorAll('input[data-dg]').forEach(function(inp) {
          var gk = inp.dataset.dg;
          inp.oninput = function() {
            ans[gk] = inp.value;
            state.checked[exKey(exIdx)] = false;
            syncDialogueBankUsed();
          };
          inp.onclick = function() {
            if (ans._selW) { ans[gk] = ans._selW; ans._selW = null; state.checked[exKey(exIdx)] = false; renderDialogue(stage, ex, exIdx); }
          };
          inp.addEventListener('dragover', function(e) { e.preventDefault(); inp.classList.add('drag-over'); });
          inp.addEventListener('dragleave', function() { inp.classList.remove('drag-over'); });
          inp.addEventListener('drop', function(e) {
            e.preventDefault(); inp.classList.remove('drag-over');
            var txt = e.dataTransfer.getData('text/plain');
            if (txt) { ans[gk] = txt; ans._selW = null; state.checked[exKey(exIdx)] = false; renderDialogue(stage, ex, exIdx); }
          });
        });
      }

      // 5. QUICK_CHOICE (Supports BOTH inline fill+pills AND full question + option cards)
      function renderQuickChoice(stage, ex, exIdx) {
        var ans = getExState(exIdx);
        var isChk = !!state.checked[exKey(exIdx)];
        var tipHtml = ex.tip ? '<div class="grammar-tip">' + ico('info', 'sm') + ' <span>' + ex.tip + '</span></div>' : '';
        var letters = ['a', 'b', 'c', 'd', 'e'];

        stage.innerHTML = '<div class="ex-card">' + exHeaderHtml(ex, exIdx) + tipHtml +
          '<div class="sentence-list">' + ex.items.map(function(it, i) {
            var opts = it.options || ex.options || [];

            // Question-card mode: { q, options, ans } (Unit Tests & Progress Tests)
            if (it.q && !it.before && !it.after) {
              var valQ = ans[i] || '';
              var corrQ = (isChk && !it.example && !matchAccepted(valQ, it.ans))
                ? '<span class="ans-correction" style="margin-left:auto;">To‘g‘ri: ' + esc(Array.isArray(it.ans) ? it.ans[0] : it.ans) + '</span>'
                : '';
              return '<div class="qc-question-card">' +
                '<div class="qc-question-head">' +
                  '<span class="row-num">' + (i + 1) + '</span>' +
                  '<span class="highlightable" data-hlid="' + exKey(exIdx) + '_qcq' + i + '">' + esc(it.q) + '</span>' +
                  corrQ +
                '</div>' +
                '<div class="qc-options-stack">' + opts.map(function(op, oi) {
                  var picked = norm(valQ) === norm(op);
                  var oCls = 'qc-opt-btn' + (picked ? ' picked' : '');
                  if (isChk) {
                    if (matchAccepted(op, it.ans)) oCls += ' correct';
                    else if (picked) oCls += ' wrong';
                  }
                  return '<button type="button" class="' + oCls + '" data-qci="' + i + '" data-val="' + esc(op) + '">' +
                    '<span class="qc-opt-letter">' + (letters[oi] || (oi + 1)) + '</span>' +
                    '<span>' + esc(op) + '</span>' +
                  '</button>';
                }).join('') + '</div></div>';
            }

            // Inline sentence + quick toggle pills mode: { before, after, ans }
            if (it.example) {
              return '<div class="sentence-row"><div class="row-left">' +
                '<span class="row-num">' + (i + 1) + '</span>' +
                '<span>' + esc(it.before || '') + ' <span class="drop-slot example" style="min-width:56px;min-height:32px;font-size:21px;">' + esc(it.example) + '</span> ' + esc(it.after || '') + '</span>' +
              '</div><span style="font-size:12px;font-weight:800;color:var(--primary-dark);">Namuna</span></div>';
            }
            var val = ans[i] || '';
            var cls = 'inline-gap-input';
            var corr = '';
            if (isChk) {
              var ok = matchAccepted(val, it.ans);
              cls += ok ? ' correct' : ' wrong';
              if (!ok) corr = '<span class="ans-correction">' + esc(Array.isArray(it.ans) ? it.ans[0] : it.ans) + '</span>';
            }
            return '<div class="sentence-row"><div class="row-left">' +
              '<span class="row-num">' + (i + 1) + '</span>' +
              '<span>' + esc(it.before || '') + ' <input type="text" class="' + cls + '" style="width:' + (it.width || 96) + 'px;" data-qc="' + i + '" value="' + esc(val) + '" placeholder="..." /> ' + esc(it.after || '') + corr + '</span>' +
            '</div><div class="quick-toggle">' + opts.map(function(op) {
              return '<button type="button" class="qt-btn ' + (norm(val) === norm(op) ? 'picked' : '') + '" data-qci="' + i + '" data-val="' + esc(op) + '">' + esc(op) + '</button>';
            }).join('') + '</div></div>';
          }).join('') + '</div></div>';

        stage.querySelectorAll('input[data-qc]').forEach(function(inp) {
          var idx = Number(inp.dataset.qc);
          inp.oninput = function() {
            ans[idx] = inp.value;
            state.checked[exKey(exIdx)] = false;
            stage.querySelectorAll('button[data-qci="' + idx + '"]').forEach(function(b) {
              b.classList.toggle('picked', norm(inp.value) === norm(b.dataset.val));
            });
          };
        });
        stage.querySelectorAll('button[data-qci]').forEach(function(b) {
          b.onclick = function() {
            ans[Number(b.dataset.qci)] = b.dataset.val;
            state.checked[exKey(exIdx)] = false;
            renderQuickChoice(stage, ex, exIdx);
          };
        });
      }

      // 6. FILL_BLANK (Flexible writing / mini conversations / multi-blank sentences)
      function renderFillBlank(stage, ex, exIdx) {
        var ans = getExState(exIdx);
        var isChk = !!state.checked[exKey(exIdx)];
        var bannerHtml = ex.bannerImg ? '<img class="friends-banner" src="' + esc(ex.bannerImg) + '" alt="" />' : '';
        var tipHtml = ex.tip ? '<div class="grammar-tip">' + ico('info', 'sm') + ' <span>' + ex.tip + '</span></div>' : '';

        var gridCls = ex.layout === 'grid' ? 'conv-grid' : 'sentence-list';
        var itemsHtml = ex.items.map(function(it, i) {
          if (Array.isArray(it.blanks)) {
            var isConvCard = !!(it.head || ex.layout === 'grid' || it.blanks.some(function(b) { return !!b.speaker; }));
            if (!isConvCard) {
              // Continuous single sentence with multiple inline blanks (e.g., Unit Test 3 Ex 6)
              var inlineParts = it.blanks.map(function(bl, bi) {
                var key = i + '_' + bi;
                if (bl.example) {
                  return esc(bl.before || '') + ' <span class="drop-slot example" style="min-width:60px;min-height:30px;font-size:20px;">' + esc(bl.example) + '</span> ' + esc(bl.after || '');
                }
                var val = ans[key] || '';
                var cls = 'inline-gap-input' + (bl.wide ? ' wide' : '');
                var corr = '';
                if (isChk) {
                  var ok = matchAccepted(val, bl.ans);
                  cls += ok ? ' correct' : ' wrong';
                  if (!ok) corr = '<span class="ans-correction">' + esc(Array.isArray(bl.ans) ? bl.ans[0] : bl.ans) + '</span>';
                }
                var wStyle = bl.width ? ('width:' + bl.width + 'px;') : ((String(bl.ans || '').length <= 3) ? 'width:76px;min-width:68px;' : '');
                return esc(bl.before || '') + ' <input type="text" class="' + cls + '" style="' + wStyle + '" data-fb="' + key + '" value="' + esc(val) + '" placeholder="..." /> ' + esc(bl.after || '') + corr;
              }).join(' ');
              return '<div class="sentence-row"><div class="row-left">' +
                '<span class="row-num">' + (i + 1) + '</span>' +
                '<span>' + inlineParts + '</span>' +
              '</div></div>';
            }

            var lineHtml = it.blanks.map(function(bl, bi) {
              var key = i + '_' + bi;
              var spk = bl.speaker ? '<span class="conv-speaker">' + esc(bl.speaker) + ':</span> ' : '';
              if (bl.example) {
                return '<div class="conv-line">' + spk + esc(bl.before || '') + ' <span class="drop-slot example" style="min-width:60px;min-height:30px;font-size:20px;">' + esc(bl.example) + '</span> ' + esc(bl.after || '') + '</div>';
              }
              var val = ans[key] || '';
              var cls = 'inline-gap-input' + (bl.wide ? ' wide' : '');
              var corr = '';
              if (isChk) {
                var ok = matchAccepted(val, bl.ans);
                cls += ok ? ' correct' : ' wrong';
                if (!ok) corr = '<span class="ans-correction">' + esc(Array.isArray(bl.ans) ? bl.ans[0] : bl.ans) + '</span>';
              }
              return '<div class="conv-line">' + spk + esc(bl.before || '') + ' <input type="text" class="' + cls + '" style="' + (bl.width ? 'width:' + bl.width + 'px;' : '') + '" data-fb="' + key + '" value="' + esc(val) + '" placeholder="..." /> ' + esc(bl.after || '') + corr + '</div>';
            }).join('');
            return '<div class="conv-card"><div class="conv-head">' + esc(it.head || ((i + 1) + '-topshiriq')) + '</div>' + lineHtml + '</div>';
          }

          // Single blank row
          if (it.example) {
            return '<div class="sentence-row"><div class="row-left">' +
              '<span class="row-num">' + (i + 1) + '</span>' +
              '<span>' + (it.prompt ? '<span style="color:var(--text-muted);margin-right:8px;">' + esc(it.prompt) + '</span>' : '') + esc(it.before || '') + ' <span class="drop-slot example" style="min-width:74px;min-height:32px;font-size:20px;">' + esc(it.example) + '</span> ' + esc(it.after || '') + '</span>' +
            '</div><span style="font-size:12px;font-weight:800;color:var(--primary-dark);">Namuna</span></div>';
          }
          var val = ans[i] || '';
          var cls = 'inline-gap-input' + (it.full ? ' full' : (it.wide ? ' wide' : ''));
          var corr = '';
          if (isChk) {
            var ok = matchAccepted(val, it.ans);
            cls += ok ? ' correct' : ' wrong';
            if (!ok) corr = '<span class="ans-correction">' + esc(Array.isArray(it.ans) ? it.ans[0] : it.ans) + '</span>';
          }
          return '<div class="sentence-row"><div class="row-left" style="' + (it.full ? 'flex-direction:column;align-items:flex-start;' : '') + '">' +
            '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;width:100%;">' +
              '<span class="row-num">' + (i + 1) + '</span>' +
              (it.prompt ? '<span style="color:var(--text-muted);font-size:15px;">' + esc(it.prompt) + '</span>' : '') +
              (!it.full ? ('<span>' + esc(it.before || '') + ' <input type="text" class="' + cls + '" style="' + (it.width ? 'width:' + it.width + 'px;' : '') + '" data-fb="' + i + '" value="' + esc(val) + '" placeholder="' + esc(it.placeholder || '...') + '" /> ' + esc(it.after || '') + corr + '</span>') : '') +
            '</div>' +
            (it.full ? ('<div style="width:100%;padding-left:39px;"><input type="text" class="' + cls + '" data-fb="' + i + '" value="' + esc(val) + '" placeholder="' + esc(it.placeholder || 'Javobni yozing...') + '" />' + corr + '</div>') : '') +
          '</div></div>';
        }).join('');

        stage.innerHTML = '<div class="ex-card">' + exHeaderHtml(ex, exIdx) + tipHtml + bannerHtml + '<div class="' + gridCls + '">' + itemsHtml + '</div></div>';
        stage.querySelectorAll('input[data-fb]').forEach(function(inp) {
          inp.oninput = function() { ans[inp.dataset.fb] = inp.value; state.checked[exKey(exIdx)] = false; };
        });
      }

      // 7. CIRCLE_OPT (Animated Hand-Drawn SVG Pen Circle — Supports BOTH stem+a/b/c/d AND inline before/options/after)
      var HAND_SVG = '<svg class="hand-svg" viewBox="0 0 180 68" preserveAspectRatio="none"><path class="hand-path" d="M 18 34 C 16 10, 62 6, 95 7 C 138 8, 171 15, 170 35 C 169 55, 134 62, 88 61 C 42 60, 12 52, 16 31 C 18 22, 32 14, 48 11"/></svg>';
      function renderCircleOpt(stage, ex, exIdx) {
        var ans = getExState(exIdx);
        var isChk = !!state.checked[exKey(exIdx)];
        var letters = ['a', 'b', 'c', 'd', 'e'];
        var allInline = ex.items.every(function(it) { return it.before !== undefined || it.after !== undefined; });

        if (allInline) {
          // Book-faithful full sentence rows with inline hand-circled options: "1  Hi, (am) / (I'm) Riko."
          stage.innerHTML = '<div class="ex-card">' + exHeaderHtml(ex, exIdx) +
            '<div class="sentence-list">' + ex.items.map(function(it, i) {
              var chosen = it.example ? it.ans : ans[i];
              var optsHtml = it.options.map(function(optTxt) {
                var cls = 'circle-opt inline-circle-opt';
                if (it.example && optTxt === it.ans) cls += ' example-circled';
                else if (chosen === optTxt) {
                  cls += ' circled';
                  if (isChk) cls += (optTxt === it.ans ? ' correct' : ' wrong');
                } else if (isChk && optTxt === it.ans) {
                  cls += ' correct';
                }
                return '<button type="button" class="' + cls + '" ' + (it.example ? 'disabled' : '') + ' data-coi="' + i + '" data-opt="' + esc(optTxt) + '">' +
                  HAND_SVG + '<span>' + esc(optTxt) + '</span></button>';
              }).join('<span class="inline-opt-slash">/</span>');

              var beforeHtml = it.before ? ('<span class="circle-inline-txt">' + esc(it.before) + '</span> ') : '';
              var afterHtml = it.after ? (' <span class="circle-inline-txt">' + esc(it.after) + '</span>') : '';
              return '<div class="sentence-row circle-inline-row"><div class="row-left">' +
                '<span class="row-num">' + (i + 1) + '</span>' +
                '<span class="circle-inline-sentence">' + beforeHtml + '<span class="circle-inline-group">' + optsHtml + '</span>' + afterHtml + '</span>' +
              '</div>' + (it.example ? '<span style="font-size:12px;font-weight:800;color:var(--primary-dark);">Namuna</span>' : '') + '</div>';
            }).join('') + '</div></div>';
        } else {
          stage.innerHTML = '<div class="ex-card">' + exHeaderHtml(ex, exIdx) +
            '<div class="circle-grid">' + ex.items.map(function(it, i) {
              var isInline = (it.before !== undefined || it.after !== undefined);
              var chosen = it.example ? it.ans : ans[i];
              var stemTxt = it.stem || (((it.before || '') + ' _____ ' + (it.after || '')).trim());
              return '<div class="circle-card"><div class="circle-q">' +
                '<span class="row-num">' + (i + 1) + '</span>' +
                '<span class="highlightable" data-hlid="' + exKey(exIdx) + '_co' + i + '">' + esc(stemTxt) + '</span>' +
                (it.example ? '<span style="font-size:11.5px;color:var(--primary-dark);margin-left:auto;">Namuna</span>' : '') +
              '</div><div class="circle-options">' + it.options.map(function(optTxt, oi) {
                var valKey = isInline ? optTxt : letters[oi];
                var cls = 'circle-opt';
                if (it.example && valKey === it.ans) cls += ' example-circled';
                else if (chosen === valKey) {
                  cls += ' circled';
                  if (isChk) cls += (valKey === it.ans ? ' correct' : ' wrong');
                } else if (isChk && valKey === it.ans) {
                  cls += ' correct';
                }
                return '<button type="button" class="' + cls + '" ' + (it.example ? 'disabled' : '') + ' data-coi="' + i + '" data-opt="' + esc(valKey) + '">' +
                  HAND_SVG + '<span class="opt-letter">' + letters[oi] + '</span><span>' + esc(optTxt) + '</span></button>';
              }).join('') + '</div></div>';
            }).join('') + '</div></div>';
        }

        stage.querySelectorAll('button[data-coi]').forEach(function(b) {
          b.onclick = function() {
            ans[Number(b.dataset.coi)] = b.dataset.opt;
            state.checked[exKey(exIdx)] = false;
            renderCircleOpt(stage, ex, exIdx);
          };
        });
      }

      // 8. CROSS_OUT (Tap wrong word to strike through — supports BOTH it.pair AND it.words + it.label/before)
      function renderCrossOut(stage, ex, exIdx) {
        var ans = getExState(exIdx);
        var isChk = !!state.checked[exKey(exIdx)];

        stage.innerHTML = '<div class="ex-card">' + exHeaderHtml(ex, exIdx) +
          '<div class="sentence-list">' + ex.items.map(function(it, i) {
            var picked = it.example ? it.wrongIdx : ans[i];
            var wordsArr = it.pair || it.words || [];
            var prefix = it.before || it.label || '';
            var pairHtml = wordsArr.map(function(w, wi) {
              var cls = 'cross-word' + (picked === wi ? ' crossed' : '');
              if (isChk && !it.example) {
                if (picked === wi) cls += (wi === it.wrongIdx ? ' correct' : ' wrong');
                else if (wi === it.wrongIdx) cls += ' wrong';
              }
              return '<span class="' + cls + '" data-xrow="' + i + '" data-xidx="' + wi + '">' + esc(w) + '</span>';
            }).join(' <span style="color:var(--text-muted);font-weight:700;">/</span> ');
            return '<div class="sentence-row"><div class="row-left">' +
              '<span class="row-num">' + (i + 1) + '</span>' +
              '<span>' + esc(prefix) + ' ' + pairHtml + ' ' + esc(it.after || '') + '</span>' +
            '</div>' + (it.example ? '<span style="font-size:12px;font-weight:800;color:var(--primary-dark);">Namuna</span>' : '') + '</div>';
          }).join('') + '</div></div>';

        stage.querySelectorAll('.cross-word').forEach(function(wEl) {
          var ri = Number(wEl.dataset.xrow);
          if (ex.items[ri].example) return;
          wEl.onclick = function() {
            ans[ri] = Number(wEl.dataset.xidx);
            state.checked[exKey(exIdx)] = false;
            renderCrossOut(stage, ex, exIdx);
          };
        });
      }

      // 9. WORD_ORDER (Tap scrambled words into sentence order)
      function renderWordOrder(stage, ex, exIdx) {
        var ans = getExState(exIdx);
        var isChk = !!state.checked[exKey(exIdx)];

        stage.innerHTML = '<div class="ex-card">' + exHeaderHtml(ex, exIdx) +
          ex.items.map(function(it, i) {
            if (it.example) {
              return '<div class="order-card"><div style="display:flex;align-items:center;gap:10px;font-weight:800;"><span class="row-num">' + (i + 1) + '</span><span style="color:var(--text-muted);font-size:14px;">' + esc(it.words.join(' / ')) + '</span><span style="margin-left:auto;font-size:12px;color:var(--primary-dark);">Namuna</span></div>' +
                '<div class="order-answer-zone correct"><span style="font-weight:800;color:var(--primary-dark);">' + esc(it.example) + '</span></div></div>';
            }
            var chosen = Array.isArray(ans[i]) ? ans[i] : [];
            var usedIdx = chosen.map(function(x) { return x.idx; });
            var zCls = 'order-answer-zone';
            var corr = '';
            if (isChk) {
              var ok = matchAcceptedOrder(chosen.map(function(x) { return x.w; }).join(' '), it.ans);
              zCls += ok ? ' correct' : ' wrong';
              if (!ok) corr = '<div style="margin-top:6px;"><span class="ans-correction">To‘g‘ri tartib: ' + esc(Array.isArray(it.ans) ? it.ans[0] : it.ans) + '</span></div>';
            }
            return '<div class="order-card"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
              '<span style="display:inline-flex;align-items:center;gap:8px;font-weight:800;"><span class="row-num">' + (i + 1) + '</span> So‘zlarni tartib bilan joylashtiring:</span>' +
              '<button class="btn-pill" data-woreset="' + i + '" style="padding:4px 10px;font-size:11.5px;">' + ico('refresh', 'sm') + ' Qayta</button></div>' +
              '<div class="' + zCls + '">' + (chosen.length === 0 ? '<span style="color:var(--text-muted);font-size:13.5px;font-weight:600;">Pastdagi so‘zlarni ketma-ket bosing...</span>' :
                chosen.map(function(ch, ci) {
                  return '<button class="order-tile in-answer" data-worem="' + i + '" data-ci="' + ci + '">' + esc(ch.w) + '</button>';
                }).join('')) + '</div>' +
              '<div class="order-pool">' + it.words.map(function(w, wi) {
                if (usedIdx.indexOf(wi) !== -1) return '';
                return '<button class="order-tile" data-woadd="' + i + '" data-wi="' + wi + '" data-w="' + esc(w) + '">' + esc(w) + '</button>';
              }).join('') + '</div>' + corr + '</div>';
          }).join('') + '</div>';

        stage.querySelectorAll('[data-woadd]').forEach(function(b) {
          b.onclick = function() {
            var i = Number(b.dataset.woadd);
            if (!Array.isArray(ans[i])) ans[i] = [];
            ans[i].push({ idx: Number(b.dataset.wi), w: b.dataset.w });
            state.checked[exKey(exIdx)] = false;
            renderWordOrder(stage, ex, exIdx);
          };
        });
        stage.querySelectorAll('[data-worem]').forEach(function(b) {
          b.onclick = function() {
            var i = Number(b.dataset.worem);
            ans[i].splice(Number(b.dataset.ci), 1);
            state.checked[exKey(exIdx)] = false;
            renderWordOrder(stage, ex, exIdx);
          };
        });
        stage.querySelectorAll('[data-woreset]').forEach(function(b) {
          b.onclick = function() {
            ans[Number(b.dataset.woreset)] = [];
            state.checked[exKey(exIdx)] = false;
            renderWordOrder(stage, ex, exIdx);
          };
        });
      }

      // 10. WORD_CLASSIFY (Sort words into category buckets)
      function renderWordClassify(stage, ex, exIdx) {
        var ans = getExState(exIdx);
        var isChk = !!state.checked[exKey(exIdx)];

        var bankHtml = '<div class="word-bank"><div class="word-bank-label">' + ico('layers', 'sm') + ' So‘zlarni mos bo‘limga torting yoki avval so‘zni, so‘ng bo‘limni bosing:</div>' +
          ex.words.map(function(wObj, wi) {
            var placed = wObj.example || (ans[wi] !== undefined);
            var sel = ans._sel === wi;
            return '<div class="drag-chip ' + (placed ? 'used' : '') + ' ' + (sel ? 'selected' : '') + '" draggable="' + (!placed) + '" data-wi="' + wi + '">' + esc(wObj.word) + '</div>';
          }).join('') + '</div>';

        var bucketsHtml = '<div class="classify-grid">' + ex.buckets.map(function(bk, bi) {
          var inside = [];
          ex.words.forEach(function(wObj, wi) {
            if (wObj.example && wObj.bucket === bi) {
              inside.push('<span class="drop-slot example" style="min-width:auto;min-height:32px;font-size:19px;">' + esc(wObj.word) + '</span>');
            } else if (ans[wi] === bi) {
              var cls = 'drop-slot filled';
              if (isChk) cls += (wObj.bucket === bi ? ' correct' : ' wrong');
              inside.push('<span class="' + cls + '" style="min-width:auto;min-height:32px;font-size:14.5px;" data-remw="' + wi + '">' + esc(wObj.word) + '</span>');
            }
          });
          return '<div class="bucket-box" data-bki="' + bi + '"><div class="bucket-title">' + esc(bk) + '</div><div class="bucket-items">' +
            (inside.length ? inside.join('') : '<span style="color:var(--text-muted);font-size:13px;">Bu yerga joylashtiring</span>') +
          '</div></div>';
        }).join('') + '</div>';

        stage.innerHTML = '<div class="ex-card">' + exHeaderHtml(ex, exIdx) + bankHtml + bucketsHtml + '</div>';

        stage.querySelectorAll('.drag-chip:not(.used)').forEach(function(ch) {
          ch.addEventListener('dragstart', function(e) { e.dataTransfer.setData('text/plain', ch.dataset.wi); });
          ch.onclick = function() {
            var wi = Number(ch.dataset.wi);
            ans._sel = (ans._sel === wi) ? null : wi;
            renderWordClassify(stage, ex, exIdx);
          };
        });
        stage.querySelectorAll('.bucket-box').forEach(function(box) {
          var bi = Number(box.dataset.bki);
          box.addEventListener('dragover', function(e) { e.preventDefault(); box.classList.add('drag-over'); });
          box.addEventListener('dragleave', function() { box.classList.remove('drag-over'); });
          box.addEventListener('drop', function(e) {
            e.preventDefault(); box.classList.remove('drag-over');
            var wi = parseInt(e.dataTransfer.getData('text/plain'), 10);
            if (!isNaN(wi)) { ans[wi] = bi; ans._sel = null; state.checked[exKey(exIdx)] = false; renderWordClassify(stage, ex, exIdx); }
          });
          box.onclick = function(e) {
            if (e.target.closest('[data-remw]')) return;
            if (ans._sel !== undefined && ans._sel !== null) {
              ans[ans._sel] = bi; ans._sel = null; state.checked[exKey(exIdx)] = false; renderWordClassify(stage, ex, exIdx);
            }
          };
        });
        stage.querySelectorAll('[data-remw]').forEach(function(sp) {
          sp.onclick = function(e) {
            e.stopPropagation();
            delete ans[Number(sp.dataset.remw)];
            state.checked[exKey(exIdx)] = false;
            renderWordClassify(stage, ex, exIdx);
          };
        });
      }

      // 11. READING_QA (Highlightable Reading Passage + True/False or Q&A)
      function renderReadingQA(stage, ex, exIdx) {
        var ans = getExState(exIdx);
        var isChk = !!state.checked[exKey(exIdx)];

        var passHtml = '<div class="reading-box highlightable" data-hlid="' + exKey(exIdx) + '_passage">' +
          (ex.passageTitle ? '<h3 class="reading-title">' + esc(ex.passageTitle) + '</h3>' : '') +
          ex.passage.map(function(p) { return '<p style="margin:0 0 10px;">' + esc(p) + '</p>'; }).join('') +
        '</div>';

        var qsHtml = '<div class="sentence-list">' + ex.items.map(function(it, i) {
          if (it.input) {
            if (it.example) {
              var exTxt = Array.isArray(it.ans) ? it.ans[0] : (typeof it.example === 'string' ? it.example : it.ans);
              return '<div class="sentence-row"><div class="row-left">' +
                '<span class="row-num">' + (i + 1) + '</span><span class="highlightable" data-hlid="' + exKey(exIdx) + '_rq' + i + '">' + esc(it.q) + '</span></div>' +
                '<div style="display:flex;align-items:center;gap:8px;"><span class="drop-slot example" style="min-width:90px;min-height:32px;font-size:20px;">' + esc(exTxt) + '</span><span style="font-size:12px;font-weight:800;color:var(--primary-dark);">Namuna</span></div></div>';
            }
            var val = ans[i] || '';
            var cls = 'inline-gap-input wide';
            var corr = '';
            if (isChk) {
              var ok = matchAccepted(val, it.ans);
              cls += ok ? ' correct' : ' wrong';
              if (!ok) corr = '<span class="ans-correction">' + esc(Array.isArray(it.ans) ? it.ans[0] : it.ans) + '</span>';
            }
            return '<div class="sentence-row"><div class="row-left">' +
              '<span class="row-num">' + (i + 1) + '</span><span class="highlightable" data-hlid="' + exKey(exIdx) + '_rq' + i + '">' + esc(it.q) + '</span></div>' +
              '<div><input type="text" class="' + cls + '" data-rqi="' + i + '" value="' + esc(val) + '" placeholder="Javob..." />' + corr + '</div></div>';
          }
          var opts = it.options || ['True', 'False'];
          var chosen = it.example ? it.ans : ans[i];
          var corrBadge = (isChk && !it.example && !matchAccepted(chosen, it.ans)) ? '<span class="ans-correction">' + esc(Array.isArray(it.ans) ? it.ans[0] : it.ans) + '</span>' : '';
          return '<div class="sentence-row"><div class="row-left">' +
            '<span class="row-num">' + (i + 1) + '</span><span class="highlightable" data-hlid="' + exKey(exIdx) + '_rq' + i + '">' + esc(it.q) + '</span>' + corrBadge + '</div>' +
            '<div class="quick-toggle">' + opts.map(function(op) {
              var picked = norm(chosen) === norm(op);
              var st = '';
              if (isChk && picked) st = matchAccepted(op, it.ans) ? 'background:#10b981;color:#fff;border-color:#10b981;' : 'background:#f43f5e;color:#fff;border-color:#f43f5e;';
              return '<button type="button" class="qt-btn ' + (picked ? 'picked' : '') + '" style="' + st + '" ' + (it.example ? 'disabled' : '') + ' data-rqb="' + i + '" data-val="' + esc(op) + '">' + esc(op) + '</button>';
            }).join('') + '</div></div>';
        }).join('') + '</div>';

        stage.innerHTML = '<div class="ex-card">' + exHeaderHtml(ex, exIdx) + passHtml + qsHtml + '</div>';

        stage.querySelectorAll('input[data-rqi]').forEach(function(inp) {
          inp.oninput = function() { ans[Number(inp.dataset.rqi)] = inp.value; state.checked[exKey(exIdx)] = false; };
        });
        stage.querySelectorAll('button[data-rqb]').forEach(function(b) {
          b.onclick = function() { ans[Number(b.dataset.rqb)] = b.dataset.val; state.checked[exKey(exIdx)] = false; renderReadingQA(stage, ex, exIdx); };
        });
      }

      // 12. TABLE_FILL (Interactive Grammar / Vocabulary Table)
      function renderTableFill(stage, ex, exIdx) {
        var ans = getExState(exIdx);
        var isChk = !!state.checked[exKey(exIdx)];
        var headHtml = (Array.isArray(ex.headers) && ex.headers.length)
          ? ('<thead><tr>' + ex.headers.map(function(h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead>')
          : '';
        var bodyHtml = '<tbody>' + (ex.rows || []).map(function(row, ri) {
          return '<tr>' + (row || []).map(function(cell, ci) {
            if (typeof cell === 'string') return '<td>' + esc(cell) + '</td>';
            if (cell && cell.example) {
              return '<td><span class="drop-slot example" style="min-width:74px;min-height:30px;font-size:19px;">' + esc(cell.example) + '</span></td>';
            }
            if (cell && cell.ans !== undefined) {
              var k = ri + '_' + ci;
              var val = ans[k] || '';
              var cls = 'inline-gap-input';
              var corr = '';
              if (isChk) {
                var ok = matchAccepted(val, cell.ans);
                cls += ok ? ' correct' : ' wrong';
                if (!ok) corr = '<span class="ans-correction">' + esc(Array.isArray(cell.ans) ? cell.ans[0] : cell.ans) + '</span>';
              }
              return '<td>' + (cell.before ? esc(cell.before) + ' ' : '') + '<input type="text" class="' + cls + '" data-tf="' + k + '" value="' + esc(val) + '" placeholder="' + esc(cell.placeholder || '...') + '" />' + (cell.after ? ' ' + esc(cell.after) : '') + corr + '</td>';
            }
            return '<td></td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody>';

        stage.innerHTML = '<div class="ex-card">' + exHeaderHtml(ex, exIdx) + '<div class="table-fill-wrap"><table class="table-fill">' + headHtml + bodyHtml + '</table></div></div>';
        stage.querySelectorAll('input[data-tf]').forEach(function(inp) {
          inp.oninput = function() { ans[inp.dataset.tf] = inp.value; state.checked[exKey(exIdx)] = false; };
        });
      }

      // ==================== SUMMARY + FULL MISTAKE REVIEW ====================
      function renderSummary(stage) {
        var les = curLesson();
        state.finished[les.code] = true;
        les.exercises.forEach(function(_, idx) { state.checked[exKey(idx)] = true; });
        var tot = getLessonTotals();

        var totalBlank = 0;
        var totalWrong = 0;
        var allExDetails = les.exercises.map(function(ex, idx) {
          var rows = collectExerciseDetails(idx);
          rows.forEach(function(r) {
            if (!r.isCorrect) {
              if (r.isBlank) totalBlank++;
              else totalWrong++;
            }
          });
          return { ex: ex, idx: idx, rows: rows, score: state.scores[exKey(idx)] || { correct: 0, total: rows.length } };
        });
        var totalErrorsAndBlanks = totalWrong + totalBlank;

        var earnedHwCoins = currentUser ? awardHomeworkCoins(les, tot.correct) : 0;
        if (!state.savedLessons[les.code] && currentUser) {
          recordTestCompletion(les, tot.correct, tot.total);
          state.savedLessons[les.code] = true;
          if (earnedHwCoins > 0) {
            showToast('Natija (' + tot.pct + '%) saqlandi! +' + earnedHwCoins + ' ETHITH Coin qo‘shildi (+5 Coin / to‘g‘ri javob)!', 'checkCircle');
          } else {
            showToast('Natija (' + tot.pct + '%) tarixingizga saqlandi!', 'checkCircle');
          }
        } else if (earnedHwCoins > 0) {
          showToast('Yangi to‘g‘ri javoblar uchun +' + earnedHwCoins + ' ETHITH Coin qo‘shildi! (+5 Coin / javob)', 'checkCircle');
        }

        var nextLes = unitData.lessons[state.lessonIdx + 1];
        var nextLesBtn = '';
        if (nextLes && !isLessonLocked(nextLes.code)) {
          nextLesBtn = '<button class="nav-btn btn-next" id="btnNextLesson" style="padding:10px 18px;font-size:13.5px;">Keyingi bo‘lim: ' + esc(nextLes.code) + ' ' + ico('arrowRight', 'sm') + '</button>';
        }

        var flt = state.reviewFilter || 'all';
        var reviewBlocksHtml = '';
        var visibleCount = 0;

        allExDetails.forEach(function(item) {
          var filteredRows = item.rows.filter(function(r) {
            if (flt === 'wrong') return !r.isCorrect;
            if (flt === 'correct') return r.isCorrect;
            return true;
          });
          if (filteredRows.length === 0) return;
          visibleCount += filteredRows.length;
          var perf = item.score.total > 0 && item.score.correct === item.score.total;
          reviewBlocksHtml += '<div class="review-ex-block">' +
            '<div class="review-ex-head">' +
              '<div class="review-ex-title">Mashq ' + (item.idx + 1) + ': ' + esc(item.ex.title) + '</div>' +
              '<div style="display:flex;align-items:center;gap:8px;">' +
                '<span class="rstat-chip ' + (perf ? 'ok' : 'err') + '" style="padding:3px 10px;font-size:12px;">' + item.score.correct + ' / ' + item.score.total + '</span>' +
                '<button class="btn-pill" data-jump="' + item.idx + '" style="padding:5px 10px;font-size:11.5px;">' + ico('arrowRight', 'sm') + ' Mashqni ko‘rish</button>' +
              '</div>' +
            '</div>' +
            '<div class="review-list">' +
              filteredRows.map(function(r) {
                var ansPart = '';
                if (r.isCorrect) {
                  ansPart = '<span class="rev-pill corr">' + ico('check', 'sm') + ' ' + esc(r.userAns) + '</span>';
                } else {
                  ansPart = (r.isBlank
                    ? '<span class="rev-pill user-blank">Javob berilmagan</span>'
                    : '<span class="rev-pill user-wrong">Sizning javobingiz: ' + esc(r.userAns) + '</span>') +
                    '<span class="rev-pill corr">To‘g‘ri javob: ' + esc(r.correctAns) + '</span>';
                }
                return '<div class="review-row ' + (r.isCorrect ? 'is-ok' : 'is-wrong') + '">' +
                  '<div class="review-q">' +
                    '<span class="review-status-ico ' + (r.isCorrect ? 'ok' : 'err') + '">' + ico(r.isCorrect ? 'checkCircle' : 'xCircle', 'sm') + '</span>' +
                    '<span><b>' + esc(String(r.num)) + '.</b> ' + esc(r.prompt) + '</span>' +
                  '</div>' +
                  '<div class="review-ans-group">' + ansPart + '</div>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>';
        });

        if (visibleCount === 0) {
          reviewBlocksHtml = '<div class="review-ex-block" style="text-align:center;padding:24px;color:var(--primary-dark);font-weight:800;">' +
            (flt === 'wrong' ? 'Ajoyib! Birorta ham xato topilmadi — barcha javoblar 100% to‘g‘ri!' : 'Bu filtr bo‘yicha natija topilmadi.') +
          '</div>';
        }

        var icanHtml = '';
        if (!isTestMode) {
          var icanItems = les.ican || ['Complete the vocabulary exercises in ' + les.code + '.', 'Use the grammar structures from ' + les.code + '.'];
          var icanKey = les.code;
          if (!state.ican[icanKey]) state.ican[icanKey] = {};
          icanHtml = '<h3 style="margin:20px 0 8px;font-size:16.5px;color:var(--primary-dark);">I can ... (O‘z bilimingizni baholang)</h3>' +
            '<table class="ican-table"><thead><tr><th>Ko‘nikma</th><th>Very well</th><th>Quite well</th><th>More practice</th></tr></thead><tbody>' +
            icanItems.map(function(txt, ri) {
              return '<tr><td style="font-weight:700;">' + esc(txt) + '</td>' + [0,1,2].map(function(ci) {
                var sel = state.ican[icanKey][ri] === ci;
                return '<td style="text-align:center;"><span class="ican-radio ' + (sel ? 'selected' : '') + '" data-icr="' + ri + '" data-icc="' + ci + '">' + (sel ? ico('check', 'sm') : '') + '</span></td>';
              }).join('') + '</tr>';
            }).join('') + '</tbody></table>';
        }

        stage.innerHTML = '<div class="ex-card">' +
          '<div class="ex-header"><div>' +
            '<span class="ex-cat cat-summary">' + ico('award', 'sm') + ' Yakuniy Natija</span>' +
            '<h2 class="ex-title">' + esc(isTestMode ? les.title : (les.code + ' ' + les.title)) + ' — Natija va Xatolar Tahlili</h2>' +
            '<p class="ex-hint">Barcha savollar bo‘yicha natijangiz va xatolaringiz quyida to‘liq ko‘rsatilgan.</p>' +
          '</div>' + nextLesBtn + '</div>' +
          '<div class="summary-hero">' +
            '<div class="score-ring" style="--pct:' + tot.pct + ';"><div class="score-ring-inner"><span class="score-pct">' + tot.pct + '%</span><span class="score-sub">' + tot.correct + ' / ' + tot.total + '</span></div></div>' +
            '<div style="flex:1;min-width:220px;">' +
              '<h3 style="margin:0 0 8px;font-size:20px;display:flex;align-items:center;gap:8px;">' + ico('sparkles') + ' ' + (tot.pct >= 85 ? 'Ajoyib natija!' : (tot.pct >= 60 ? 'Yaxshi harakat!' : 'Xatolarni ko‘rib chiqib, qayta urining!')) + '</h3>' +
              '<div class="result-stats-row">' +
                '<span class="rstat-chip ok">' + ico('checkCircle', 'sm') + ' To‘g‘ri: ' + tot.correct + '</span>' +
                '<span class="rstat-chip err">' + ico('xCircle', 'sm') + ' Xato: ' + totalWrong + '</span>' +
                '<span class="rstat-chip blank">' + ico('info', 'sm') + ' Bo‘sh: ' + totalBlank + '</span>' +
              '</div>' +
              '<div style="margin-top:12px;">' +
              (currentUser
                ? '<div style="font-size:13px;color:var(--primary-dark);font-weight:700;display:flex;align-items:center;gap:6px;">' + ico('checkCircle', 'sm') + ' Natija <b>' + esc(currentUser.name || currentUser.login) + '</b> tarixiga aniq sana va soati bilan saqlandi (jurnalga uy vazifasi bahosi qo‘yilmaydi).</div>'
                : '<div style="background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.4);padding:11px 14px;border-radius:14px;font-size:13px;font-weight:700;color:#b45309;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' + ico('user', 'sm') + ' <span>Siz <b>Mehmon rejimidasiz</b> — natija tizimga yozilmadi.</span> <button id="btnLoginFromSum" class="btn-login" style="padding:5px 12px;font-size:12px;">Kirish</button></div>') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="review-toolbar">' +
            '<h3 style="margin:0;font-size:17px;display:flex;align-items:center;gap:8px;">' + ico('chart') + ' Barcha savollar va xatolar tahlili</h3>' +
            '<div class="review-filter-bar">' +
              '<button class="rev-filter-btn ' + (flt === 'all' ? 'active' : '') + '" data-rflt="all">Barchasi (' + tot.total + ')</button>' +
              '<button class="rev-filter-btn ' + (flt === 'wrong' ? 'active' : '') + '" data-rflt="wrong">Faqat xatolar (' + totalErrorsAndBlanks + ')</button>' +
              '<button class="rev-filter-btn ' + (flt === 'correct' ? 'active' : '') + '" data-rflt="correct">To‘g‘ri (' + tot.correct + ')</button>' +
            '</div>' +
          '</div>' +
          reviewBlocksHtml +
          icanHtml +
        '</div>';

        stage.querySelectorAll('[data-jump]').forEach(function(b) { b.onclick = function() { goToStep(Number(b.dataset.jump)); }; });
        stage.querySelectorAll('[data-rflt]').forEach(function(b) {
          b.onclick = function() { state.reviewFilter = b.dataset.rflt; renderSummary(stage); };
        });
        stage.querySelectorAll('.ican-radio').forEach(function(r) {
          r.onclick = function() { state.ican[les.code][Number(r.dataset.icr)] = Number(r.dataset.icc); renderSummary(stage); };
        });
        var lfs = document.getElementById('btnLoginFromSum');
        if (lfs) lfs.onclick = function() { document.getElementById('loginOverlay').classList.add('open'); };
        var nlb = document.getElementById('btnNextLesson');
        if (nlb) nlb.onclick = function() { state.lessonIdx++; state.step = 0; updateUrl(); renderAll(); };
      }

      // ==================== NAVIGATION & CONTROLS ====================
      function updateUrl() {
        try {
          var url = new URL(window.location.href);
          url.searchParams.set('lesson', curLesson().code);
          url.searchParams.set('ex', String(state.step + 1));
          window.history.replaceState({}, '', url.toString());
        } catch(e) {}
      }

      function goToStep(idx) {
        var maxStep = curLesson().exercises.length;
        state.step = Math.max(0, Math.min(maxStep, idx));
        updateUrl();
        renderHeroAndStepper();
        renderStage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      function renderAll() {
        renderAuthUI();
        renderLessonStrip();
        renderHeroAndStepper();
        renderStage();
      }

      document.getElementById('btnPrev').onclick = function() { if (state.step > 0) goToStep(state.step - 1); };
      document.getElementById('btnNext').onclick = function() {
        var les = curLesson();
        if (state.step < les.exercises.length) {
          if (state.step === les.exercises.length - 1) {
            state.finished[les.code] = true;
          }
          goToStep(state.step + 1);
        } else {
          // Reset current lesson / test cleanly
          les.exercises.forEach(function(_, i) {
            delete state.answers[exKey(i)];
            delete state.checked[exKey(i)];
            delete state.scores[exKey(i)];
          });
          delete state.finished[les.code];
          delete state.savedLessons[les.code];
          state.reviewFilter = 'all';
          goToStep(0);
          showToast(isTestMode ? 'Test qayta boshlandi' : 'Mavzu qayta boshlandi', 'refresh');
        }
      };

      // Unit / Test Switcher
      document.getElementById('unitSwitcher').onchange = function(e) {
        var n = e.target.value;
        var q = isEmbedded ? '?embedded=1' : '';
        var prefix = bookMode === 'progress_test' ? 'progress-test-' : (bookMode === 'unit_test' ? 'unit-test-' : 'unit-');
        window.location.href = prefix + n + '.html' + q;
      };

      // Back to ETHITH catalog when embedded
      var backBtn = document.getElementById('btnBackToApp');
      if (backBtn) {
        backBtn.onclick = function() {
          try {
            var pWb = window.parent && (window.parent.ETHITH_WORKBOOK_B1 || window.parent.WB);
            if (pWb && typeof pWb.closeInteractiveBook === 'function') {
              pWb.closeInteractiveBook(bookMode);
              return;
            }
            if (pWb && typeof pWb.goBackToCatalog === 'function') {
              pWb.goBackToCatalog(bookLevel);
              return;
            }
          } catch(e) {}
          window.history.back();
        };
      }

      // Copy Direct Shareable Link
      document.getElementById('btnCopyLink').onclick = function() {
        var url = new URL(window.location.href);
        url.searchParams.delete('embedded');
        url.searchParams.set('lesson', curLesson().code);
        url.searchParams.set('ex', String(state.step + 1));
        var link = url.toString();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(link).then(function() { showToast('Dars silkasi nusxalandi!', 'link'); });
        } else {
          prompt('Silkani nusxalang:', link);
        }
      };

      // Theme Toggle
      var btnTheme = document.getElementById('btnTheme');
      if (localStorage.getItem('ethith_book_theme') === 'dark') {
        document.body.classList.add('dark-mode');
        btnTheme.innerHTML = ico('sun', 'sm');
      }
      btnTheme.onclick = function() {
        document.body.classList.toggle('dark-mode');
        var isD = document.body.classList.contains('dark-mode');
        btnTheme.innerHTML = isD ? ico('sun', 'sm') : ico('moon', 'sm');
        try { localStorage.setItem('ethith_book_theme', isD ? 'dark' : 'light'); } catch(e) {}
      };

      // Login Modal (verifies real ETHITH accounts if present, or signs in seamlessly)
      var loginOverlay = document.getElementById('loginOverlay');
      document.getElementById('btnOpenLogin').onclick = function() {
        loginOverlay.classList.add('open');
        setTimeout(function() { document.getElementById('inpLoginUser').focus(); }, 60);
      };
      document.getElementById('btnCloseLogin').onclick = function() { loginOverlay.classList.remove('open'); };
      loginOverlay.onclick = function(e) { if (e.target === loginOverlay) loginOverlay.classList.remove('open'); };

      document.getElementById('btnDoLogin').onclick = function() {
        var uVal = document.getElementById('inpLoginUser').value.trim();
        var pVal = document.getElementById('inpLoginPass').value.trim();
        if (!uVal) { showToast('Iltimos, login yoki ismingizni kiriting'); return; }

        // Check real ETHITH accounts in localStorage state
        var matchedAcc = null;
        try {
          var stObj = JSON.parse(localStorage.getItem('ethith_v2_state') || '{}');
          if (Array.isArray(stObj.accounts)) {
            matchedAcc = stObj.accounts.find(function(a) {
              if (!a) return false;
              var uLow = uVal.toLowerCase();
              var nameMatch = (a.login && a.login.toLowerCase() === uLow) ||
                              (a.email && a.email.toLowerCase() === uLow) ||
                              (a.name && a.name.toLowerCase() === uLow);
              if (!nameMatch) return false;
              return !a.password || !pVal || String(a.password) === pVal;
            });
          }
        } catch(e) {}

        currentUser = matchedAcc || {
          id: 'st_' + uVal.toLowerCase().replace(/[^a-z0-9]/g, '_'),
          name: uVal,
          login: uVal.toLowerCase().replace(/\s+/g, '_'),
          role: 'student'
        };
        try { localStorage.setItem('ethith_active_user', JSON.stringify(currentUser)); } catch(e) {}
        loginOverlay.classList.remove('open');
        renderAuthUI();
        renderLessonStrip();
        showToast('Xush kelibsiz, ' + (currentUser.name || currentUser.login) + '!', 'checkCircle');
        if (state.step >= curLesson().exercises.length && !state.savedLessons[curLesson().code]) {
          renderStage();
        }
      };

      document.getElementById('btnLogout').onclick = function() {
        currentUser = null;
        try { localStorage.removeItem('ethith_active_user'); } catch(e) {}
        state.savedLessons = {};
        renderAuthUI();
        renderLessonStrip();
        showToast('Mehmon rejimiga o‘tildi', 'user');
        if (state.step >= curLesson().exercises.length) renderStage();
      };

      // History Modal (Last 5 completed tests with exact date & time)
      var historyOverlay = document.getElementById('historyOverlay');
      document.getElementById('btnHistory').onclick = function() {
        var sub = document.getElementById('histUserSubtitle');
        var body = document.getElementById('historyListBody');
        if (!currentUser) {
          sub.textContent = 'Mehmon rejimi — natijalar tizimga yozilmaydi';
          body.innerHTML = '<div style="text-align:center;padding:28px 14px;color:var(--text-muted);">' +
            '<div style="width:56px;height:56px;border-radius:18px;background:rgba(245,158,11,0.12);color:#d97706;display:inline-grid;place-items:center;margin-bottom:12px;">' + ico('user', 'xl') + '</div>' +
            '<div style="font-weight:800;font-size:15px;color:var(--text);margin-bottom:6px;">Mehmon rejimidasiz</div>' +
            '<div style="font-size:13px;line-height:1.5;margin-bottom:16px;">Oxirgi 5 ta yechilgan test tarixi aniq sana va soati bilan saqlanishi uchun hisobingizga kiring.</div>' +
            '<button class="btn-login" id="btnHistLogin">' + ico('login', 'sm') + ' Hisobga kirish</button></div>';
          var hlBtn = document.getElementById('btnHistLogin');
          if (hlBtn) hlBtn.onclick = function() { historyOverlay.classList.remove('open'); loginOverlay.classList.add('open'); };
        } else {
          sub.textContent = 'O‘quvchi: ' + (currentUser.name || currentUser.login) + ' · Oxirgi 5 ta yechilgan test';
          var list = getStudentHistory().slice(0, 5);
          if (list.length === 0) {
            body.innerHTML = '<div style="text-align:center;padding:28px 14px;color:var(--text-muted);">' +
              '<div style="width:54px;height:54px;border-radius:16px;background:var(--surface-soft);display:inline-grid;place-items:center;margin-bottom:10px;">' + ico('chart', 'xl') + '</div>' +
              '<div style="font-weight:700;color:var(--text);">Hali yakunlangan test yo‘q</div>' +
              '<div style="font-size:12.5px;margin-top:4px;">Mavzuni yakunlang — oxirgi 5 ta natija aniq sana va soati bilan shu yerda chiqadi.</div></div>';
          } else {
            body.innerHTML = list.map(function(it, idx) {
              return '<div class="history-item"><div>' +
                '<div style="font-weight:800;font-size:13.5px;">' + (idx + 1) + '. ' + esc(it.title) + '</div>' +
                '<div style="font-size:12px;color:var(--text-muted);margin-top:5px;font-weight:600;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
                  '<span style="display:inline-flex;align-items:center;gap:4px;">' + ico('calendar', 'sm') + ' ' + esc(it.date) + '</span>' +
                  '<span style="display:inline-flex;align-items:center;gap:4px;">' + ico('clock', 'sm') + ' ' + esc(it.time) + '</span>' +
                  '<span>' + it.correct + '/' + it.total + ' to‘g‘ri</span>' +
                '</div></div><div class="history-score">' + it.pct + '%</div></div>';
            }).join('');
          }
        }
        historyOverlay.classList.add('open');
      };
      document.getElementById('btnCloseHistory').onclick = function() { historyOverlay.classList.remove('open'); };
      historyOverlay.onclick = function(e) { if (e.target === historyOverlay) historyOverlay.classList.remove('open'); };

      window.addEventListener('resize', function() { if (typeof window._ebRedrawMatch === 'function') window._ebRedrawMatch(); });

      // ==================== STANDALONE LIVE UPDATE CHECKER ====================
      if (!isEmbedded && typeof fetch === 'function') {
        var checkBookVer = function() {
          try {
            fetch('../../version.json?_t=' + Date.now(), { cache: 'no-store' })
              .then(function(r) { return r.ok ? r.json() : null; })
              .then(function(vData) {
                if (!vData || !vData.version) return;
                var remoteVer = String(vData.version).trim();
                if (remoteVer === BOOK_ENGINE_VERSION) return;
                if (document.getElementById('ebUpdateBanner')) return;
                var b = document.createElement('div');
                b.id = 'ebUpdateBanner';
                b.style.cssText = 'position:fixed;bottom:86px;left:50%;transform:translateX(-50%);z-index:9999;background:linear-gradient(135deg,#0284c7,#1e40af);color:#fff;padding:11px 16px;border-radius:18px;box-shadow:0 16px 40px rgba(15,23,42,0.45);display:flex;align-items:center;gap:12px;max-width:440px;width:calc(100% - 28px);font-family:inherit;';
                b.innerHTML =
                  '<span style="width:32px;height:32px;border-radius:10px;background:rgba(255,255,255,0.18);display:grid;place-items:center;flex-shrink:0;">' + ico('refresh', 'sm') + '</span>' +
                  '<div style="flex:1;min-width:0;"><div style="font-weight:800;font-size:13px;">Yangi versiya chiqdi!</div><div style="font-size:11.5px;opacity:0.86;">' + esc(remoteVer) + ' tayyor</div></div>' +
                  '<button id="ebBtnUpdateNow" style="background:#fff;color:#0369a1;border:none;padding:7px 13px;border-radius:11px;font-weight:800;font-size:12px;cursor:pointer;font-family:inherit;">Yangilash</button>';
                document.body.appendChild(b);
                var ub = document.getElementById('ebBtnUpdateNow');
                if (ub) ub.onclick = function() {
                  var u = new URL(window.location.href);
                  u.searchParams.set('_v', remoteVer);
                  u.searchParams.set('_t', String(Date.now()));
                  window.location.replace(u.toString());
                };
              }).catch(function() {});
          } catch(e) {}
        };
        setTimeout(checkBookVer, 2500);
        setInterval(checkBookVer, 20000);
      }

      renderAll();
    }
  };
})(window);
