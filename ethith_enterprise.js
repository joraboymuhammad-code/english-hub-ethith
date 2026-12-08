/**
 * ETHITH ENTERPRISE LMS & LEARNING CENTER MANAGEMENT SYSTEM
 * High-Scale Architecture (5,000 to 100,000+ students)
 * 
 * Modules:
 * 1. PC File & Folder Explorer (Drag & Drop, Test ID, 1-Attempt HW assignment)
 * 2. Automated Smart Billing & Unique Cent/Tiyin Offset + Receipt Verification
 * 3. Teacher Payroll & Staff Management
 * 4. Timetable & Interactive Schedule with Class Capacity Limits
 * 5. Modern Class Roster (Telegram-Style Member Search & Add)
 * 6. Online Contests & Tournaments (Top-10 Coins Auto-Awards)
 * 7. 3-Month Level Test Milestone & Auto-Drop Assessment Sheet
 */

(function(window) {
// ============================================================================
// IMMUTABLE MONTHLY FINANCE ARCHIVE PROTECTION
// Preserves all closed, current, and future monthly reports across reloads.
// ============================================================================
function persistImmutableFinanceBackup(finObj) {
  if (!finObj || typeof finObj !== 'object') return;
  try {
    var existingBak = {};
    try { existingBak = JSON.parse(localStorage.getItem('ethith_finance_immutable_backup_v1') || '{}'); } catch(e) {}
    if (!existingBak || typeof existingBak !== 'object') existingBak = {};
    var mergedHistory = Object.assign({}, existingBak.monthlyHistory || {});
    if (finObj.monthlyHistory && typeof finObj.monthlyHistory === 'object') {
      Object.keys(finObj.monthlyHistory).forEach(function(mk) {
        var incoming = finObj.monthlyHistory[mk];
        var cur = mergedHistory[mk];
        if (!incoming) return;
        // Once a month archive is saved with data/closedAt, never replace it with an empty shell
        if (!cur || (!cur.immutable && !cur.closedAt && Number(incoming.grossRevenue || 0) >= Number(cur.grossRevenue || 0))) {
          mergedHistory[mk] = JSON.parse(JSON.stringify(incoming));
        } else if (cur && Number(cur.grossRevenue || 0) === 0 && Number(incoming.grossRevenue || 0) > 0) {
          mergedHistory[mk] = JSON.parse(JSON.stringify(incoming));
        }
      });
    }
    var payload = {
      lastActiveMonthKey: (finObj.lastActiveMonthKey && (!existingBak.lastActiveMonthKey || finObj.lastActiveMonthKey >= existingBak.lastActiveMonthKey))
        ? finObj.lastActiveMonthKey
        : (existingBak.lastActiveMonthKey || finObj.lastActiveMonthKey || ''),
      monthlyHistory: mergedHistory,
      updatedAt: Date.now()
    };
    localStorage.setItem('ethith_finance_immutable_backup_v1', JSON.stringify(payload));
  } catch(e) {}
}

function persistCompactActiveFinance(st) {
  if (!st || typeof st !== 'object') return;
  try {
    var classPays = {};
    (st.classes || []).forEach(function(c) {
      if (c && c.id && c.studentPayments) {
        classPays[c.id] = c.studentPayments;
      }
    });
    var activePayload = {
      lastActiveMonthKey: (st.finance && st.finance.lastActiveMonthKey) || '',
      expenses: (st.finance && Array.isArray(st.finance.expenses)) ? st.finance.expenses : [],
      studentFees: (st.finance && st.finance.studentFees) ? st.finance.studentFees : {},
      classPayments: classPays,
      updatedAt: Date.now()
    };
    localStorage.setItem('ethith_active_finance_v1', JSON.stringify(activePayload));
  } catch(e) {}
}

(function restoreImmutableFinanceOnBoot() {
  try {
    var bakStr = localStorage.getItem('ethith_finance_immutable_backup_v1');
    var bak = bakStr ? JSON.parse(bakStr) : null;
    var initHist = (window.ETHITH_INITIAL_STORE && window.ETHITH_INITIAL_STORE.finance && window.ETHITH_INITIAL_STORE.finance.monthlyHistory) || {};
    var memStores = [window.S, (window.EthithApp && window.EthithApp.state)];
    memStores.forEach(function(st) {
      if (!st) return;
      if (!st.finance) st.finance = {};
      if (!st.finance.monthlyHistory) st.finance.monthlyHistory = {};
      Object.keys(initHist).forEach(function(mk) {
        if (!st.finance.monthlyHistory[mk]) st.finance.monthlyHistory[mk] = JSON.parse(JSON.stringify(initHist[mk]));
      });
      if (bak && bak.monthlyHistory) {
        Object.keys(bak.monthlyHistory).forEach(function(mk) {
          if (!st.finance.monthlyHistory[mk]) {
            st.finance.monthlyHistory[mk] = JSON.parse(JSON.stringify(bak.monthlyHistory[mk]));
          }
        });
      }
    });
  } catch(err) {
    console.warn('Finance archive boot restore error:', err);
  }
})();

  'use strict';

  var EE = {};
  window.EthithEnterprise = EE;
  EE.persistCompactActiveFinance = persistCompactActiveFinance;
  EE.persistImmutableFinanceBackup = persistImmutableFinanceBackup;

  // Local Cache & Store Pointer
  var _store = null;

  function getStore() {
    var appState = (window.EthithApp && window.EthithApp.state) || {};
    var deletedTeacherIds = appState.deletedTeacherIds || [];
    try {
      var lsDel = JSON.parse(localStorage.getItem('ethith_deleted_teacher_ids') || '[]');
      if (Array.isArray(lsDel)) {
        lsDel.forEach(function(did) { if (deletedTeacherIds.indexOf(did) === -1) deletedTeacherIds.push(did); });
      }
    } catch(e) {}
    deletedTeacherIds = deletedTeacherIds.filter(function(id) {
      return id !== 'admin_official_teacher' && id !== 't_urolov_azizbek' && id !== 'ustoz77' && id !== 'azizbek77';
    });
    appState.deletedTeacherIds = deletedTeacherIds;

    if (window.ETHITH_INITIAL_STORE) {
      if ((!appState.teachers || appState.teachers.length === 0) && Array.isArray(window.ETHITH_INITIAL_STORE.teachers)) {
        appState.teachers = JSON.parse(JSON.stringify(window.ETHITH_INITIAL_STORE.teachers)).filter(function(t) {
          return t && deletedTeacherIds.indexOf(t.id) === -1 && (!t.login || deletedTeacherIds.indexOf(t.login) === -1);
        });
      }
      if ((!appState.classes || appState.classes.length === 0) && Array.isArray(window.ETHITH_INITIAL_STORE.classes)) {
        appState.classes = JSON.parse(JSON.stringify(window.ETHITH_INITIAL_STORE.classes));
      }
    }
    if (!appState.centerSettings) {
      appState.centerSettings = { card: "8600 4912 7731 9024", cardHolder: "ETHITH LEARNING CENTER", baseTuition: 200000, currency: "UZS" };
    }
    if (!appState.teachers || appState.teachers.length === 0) {
      appState.teachers = (window.EA && window.EA.getStoreTeachers ? window.EA.getStoreTeachers() : []);
    }
    if (Array.isArray(appState.teachers)) {
      appState.teachers = appState.teachers.filter(function(t) {
        return t && deletedTeacherIds.indexOf(t.id) === -1 && (!t.login || deletedTeacherIds.indexOf(t.login) === -1);
      });
    }
    // Overlay permanent teacher settings & custom Drag-and-Drop classOrder / teacherOrder
    try {
      var tSavedMap = JSON.parse(localStorage.getItem('ethith_teacher_settings') || '{}');
      var tOrderMap = JSON.parse(localStorage.getItem('ethith_teacher_orders_v1') || '{}');
      var dirOrd = JSON.parse(localStorage.getItem('ethith_teacher_dir_order_v1') || 'null');
      if (dirOrd && Array.isArray(dirOrd.order) && (Number(dirOrd.ts) || 0) >= (Number(appState.teacherOrderUpdatedAt) || 0)) {
        appState.teacherOrder = dirOrd.order.slice();
        appState.teacherOrderUpdatedAt = Number(dirOrd.ts) || 0;
      }
      if (Array.isArray(appState.teachers)) {
        appState.teachers.forEach(function(t) {
          if (t && tSavedMap[t.id]) {
            if (tSavedMap[t.id].salarySharePercent !== undefined) t.salarySharePercent = Number(tSavedMap[t.id].salarySharePercent);
            if (tSavedMap[t.id].studentMonthlyFee !== undefined) t.studentMonthlyFee = Number(tSavedMap[t.id].studentMonthlyFee);
            if (tSavedMap[t.id].name) t.name = tSavedMap[t.id].name;
            if (tSavedMap[t.id].subject) t.subject = tSavedMap[t.id].subject;
            if (tSavedMap[t.id].teachingHours !== undefined) t.teachingHours = tSavedMap[t.id].teachingHours;
            if (tSavedMap[t.id].hourlyRate !== undefined) t.hourlyRate = tSavedMap[t.id].hourlyRate;
            if (tSavedMap[t.id].unpaidMonths !== undefined) t.unpaidMonths = tSavedMap[t.id].unpaidMonths;
            if (tSavedMap[t.id].paidThisMonth !== undefined) t.paidThisMonth = tSavedMap[t.id].paidThisMonth;
          } else if (t) {
            if (t.paidThisMonth === undefined) t.paidThisMonth = false;
            if (t.unpaidMonths === undefined) t.unpaidMonths = 0;
            if (t.salarySharePercent === undefined) t.salarySharePercent = 50;
          }
          if (t && tOrderMap[t.id] && Array.isArray(tOrderMap[t.id].order)) {
            var ordTs = Number(tOrderMap[t.id].ts) || 0;
            if (ordTs >= (Number(t.classOrderUpdatedAt) || 0)) {
              t.classOrder = tOrderMap[t.id].order.slice();
              t.assignedClasses = tOrderMap[t.id].order.slice();
              t.classOrderUpdatedAt = ordTs;
            }
          }
        });
      }
    } catch(e) {}
    // Load deletedFolderIds & deletedTestIds lists
    var deletedFolderIds = appState.deletedFolderIds || [];
    try {
      var lsDelF = JSON.parse(localStorage.getItem('ethith_deleted_folder_ids') || '[]');
      if (Array.isArray(lsDelF)) lsDelF.forEach(function(did) { if (deletedFolderIds.indexOf(did) === -1) deletedFolderIds.push(did); });
    } catch(e) {}
    appState.deletedFolderIds = deletedFolderIds;

    var deletedTestIds = appState.deletedTestIds || [];
    try {
      var lsDelT = JSON.parse(localStorage.getItem('ethith_deleted_test_ids') || '[]');
      if (Array.isArray(lsDelT)) lsDelT.forEach(function(did) { if (deletedTestIds.indexOf(did) === -1) deletedTestIds.push(did); });
    } catch(e) {}
    appState.deletedTestIds = deletedTestIds;

    // Load fileExplorer from localStorage or existing appState
    if (!appState.fileExplorer) {
      appState.fileExplorer = { folders: [], tests: [] };
    }
    try {
      var feLocal = localStorage.getItem('ethith_file_explorer') || localStorage.getItem('ethith_enterprise_store');
      if (feLocal) {
        var parsedFe = JSON.parse(feLocal);
        var sourceFe = parsedFe.fileExplorer || (Array.isArray(parsedFe.tests) ? parsedFe : null);
        if (sourceFe) {
          if (Array.isArray(sourceFe.folders)) {
            sourceFe.folders.forEach(function(f) {
              if (f && deletedFolderIds.indexOf(f.id) === -1 && !appState.fileExplorer.folders.some(function(x) { return x.id === f.id; })) {
                appState.fileExplorer.folders.push(f);
              }
            });
          }
          if (Array.isArray(sourceFe.tests)) {
            if (!Array.isArray(appState.fileExplorer.tests)) appState.fileExplorer.tests = [];
            sourceFe.tests.forEach(function(t) {
              if (t && deletedTestIds.indexOf(t.id) === -1) {
                var tIdx = appState.fileExplorer.tests.findIndex(function(x) { return x.id === t.id; });
                if (tIdx !== -1) appState.fileExplorer.tests[tIdx] = t;
                else appState.fileExplorer.tests.push(t);
              }
            });
          }
        }
      }
    } catch(e) {}

    // Strict cleanup of any deleted items
    if (appState.fileExplorer && Array.isArray(appState.fileExplorer.folders)) {
      appState.fileExplorer.folders = appState.fileExplorer.folders.filter(function(f) {
        return f && deletedFolderIds.indexOf(f.id) === -1;
      });
    }
    if (appState.fileExplorer && Array.isArray(appState.fileExplorer.tests)) {
      appState.fileExplorer.tests = appState.fileExplorer.tests.filter(function(t) {
        return t && deletedTestIds.indexOf(t.id) === -1;
      });
    }

    if (!appState.fileExplorer || !appState.fileExplorer.folders || appState.fileExplorer.folders.length === 0) {
      appState.fileExplorer = {
        folders: [
          { id: "f_root", name: "Bosh Papka", parentId: null, createdAt: Date.now() },
          { id: "f_grammar", name: "Grammar Mastery", parentId: "f_root", createdAt: Date.now() },
          { id: "f_vocab", name: "Vocabulary Builder", parentId: "f_root", createdAt: Date.now() },
          { id: "f_ielts", name: "IELTS Mock Tests", parentId: "f_root", createdAt: Date.now() }
        ],
        tests: [
          {
            id: "TST-7K2M9",
            title: "Unit 7: Modals of Deduction & Obligation",
            folderId: "f_grammar",
            authorName: "Ustoz",
            createdAt: Date.now(),
            maxAttempts: 1,
            questions: [
              { q: "You ______ be exhausted after working for 14 hours straight!", options: ["must", "can't", "might not", "should"], correct: 0 },
              { q: "He ______ have stolen the money; he was with me in London that evening.", options: ["must", "can't", "ought to", "might"], correct: 1 },
              { q: "Students ______ wear uniforms during official exams according to school rules.", options: ["have to", "might", "could", "would"], correct: 0 },
              { q: "You ______ tell anyone this secret; it's strictly confidential.", options: ["mustn't", "don't have to", "needn't", "may not"], correct: 0 },
              { q: "We ______ have left earlier; look at all this traffic now!", options: ["should", "must", "can't", "might"], correct: 0 }
            ]
          },
          {
            id: "TST-4H8R1",
            title: "Unit 8: Compound Adjectives & Participle Clauses",
            folderId: "f_vocab",
            authorName: "Zizi Ustoz",
            createdAt: Date.now(),
            maxAttempts: 1,
            questions: [
              { q: "A person who is relaxed and not easily upset is ______.", options: ["easy-going", "short-tempered", "well-mannered", "broad-minded"], correct: 0 },
              { q: "______ for 10 a.m. tomorrow, the conference has now been rescheduled.", options: ["Scheduled", "Scheduling", "To schedule", "Having schedule"], correct: 0 },
              { q: "Products ______ locally are often fresher and support the local economy.", options: ["grown", "growing", "have grown", "to grow"], correct: 0 },
              { q: "A person with a great knowledge from books is ______.", options: ["well-educated", "quick-witted", "bad-tempered", "open-minded"], correct: 0 }
            ]
          }
        ]
      };
    }
    if (!appState.timetable || appState.timetable.length === 0) {
      appState.timetable = [
        { id: "tt_1", time: "08:00 - 09:30", days: "Du-Chor-Jum", teacherId: "t_urolov_azizbek", teacherName: "Azizbek Urolov", classId: "cls_urolov_azizbek_upper", className: "Upper-Intermediate", room: "Room 101 (Green Room)" },
        { id: "tt_2", time: "10:00 - 11:30", days: "Du-Chor-Jum", teacherId: "t_ravshanov_doniyor", teacherName: "Ravshanov Doniyor", classId: "cls_ravshanov_doniyor_cefr_1", className: "CEFR_1", room: "Room 102 (Blue Room)" },
        { id: "tt_3", time: "14:00 - 15:30", days: "Se-Pay-Shan", teacherId: "t_urolov_azizbek", teacherName: "Azizbek Urolov", classId: "cls_urolov_azizbek_standard", className: "Standard", room: "Room 101 (Green Room)" },
        { id: "tt_4", time: "16:00 - 17:30", days: "Se-Pay-Shan", teacherId: "t_ravshanov_doniyor", teacherName: "Ravshanov Doniyor", classId: "cls_ravshanov_doniyor_cefr_2", className: "CEFR_2", room: "Room 102 (Blue Room)" }
      ];
    }
    if (!appState.contests || appState.contests.length === 0) {
      var globalContests = (window.S && window.S.contests) || (window.ETHITH_INITIAL_STORE && window.ETHITH_INITIAL_STORE.contests) || [];
      if (globalContests.length > 0) {
        appState.contests = JSON.parse(JSON.stringify(globalContests));
      } else {
        appState.contests = [];
      }
    }
    // Clean any legacy mock contests
    appState.contests = (appState.contests || []).filter(function(c) {
      return c && c.id !== 'cnt_kuzgi_2026';
    });
    if (!appState.payments) appState.payments = {};
    if (!appState.finance) {
      appState.finance = { studentFees: {}, expenses: [], lastActiveMonthKey: '', monthlyHistory: {} };
    }
    if (!appState.finance.monthlyHistory) appState.finance.monthlyHistory = {};
    try {
      var actFinRaw = localStorage.getItem('ethith_active_finance_v1');
      if (actFinRaw) {
        var actFin = JSON.parse(actFinRaw);
        if (actFin) {
          if (actFin.lastActiveMonthKey && (!appState.finance.lastActiveMonthKey || actFin.lastActiveMonthKey >= appState.finance.lastActiveMonthKey)) {
            appState.finance.lastActiveMonthKey = actFin.lastActiveMonthKey;
          }
          if (Array.isArray(actFin.expenses) && (!Array.isArray(appState.finance.expenses) || appState.finance.expenses.length === 0)) {
            var _delExpMap = {};
            try {
              var _delExpArr = JSON.parse(localStorage.getItem('ethith_deleted_expense_ids') || '[]');
              if (Array.isArray(_delExpArr)) _delExpArr.forEach(function(id) { _delExpMap[id] = true; });
            } catch(e) {}
            appState.finance.expenses = actFin.expenses.filter(function(ex) { return ex && ex.id && !_delExpMap[ex.id]; });
          }
          if (actFin.studentFees && typeof actFin.studentFees === 'object') {
            if (!appState.finance.studentFees) appState.finance.studentFees = {};
            Object.keys(actFin.studentFees).forEach(function(sfk) {
              var af = actFin.studentFees[sfk];
              var curF = appState.finance.studentFees[sfk];
              if (af && (!curF || (Number(curF.paid || 0) === 0 && Number(af.paid || 0) > 0) || (af.updatedAt || 0) > (curF.updatedAt || 0))) {
                appState.finance.studentFees[sfk] = af;
              }
            });
          }
          if (actFin.classPayments && Array.isArray(appState.classes)) {
            appState.classes.forEach(function(c) {
              if (!c || !c.id || !actFin.classPayments[c.id]) return;
              if (!c.studentPayments) c.studentPayments = {};
              var cpMap = actFin.classPayments[c.id];
              Object.keys(cpMap).forEach(function(sid) {
                var rp = cpMap[sid];
                var lp = c.studentPayments[sid];
                if (rp && (!lp || (Number(lp.paid || 0) === 0 && Number(rp.paid || 0) > 0) || (rp.updatedAt || 0) > (lp.updatedAt || 0))) {
                  c.studentPayments[sid] = rp;
                }
              });
            });
          }
        }
      }
      var finBakRaw = localStorage.getItem('ethith_finance_immutable_backup_v1');
      if (finBakRaw) {
        var finBak = JSON.parse(finBakRaw);
        if (finBak && finBak.monthlyHistory) {
          Object.keys(finBak.monthlyHistory).forEach(function(mk) {
            if (!appState.finance.monthlyHistory[mk]) {
              appState.finance.monthlyHistory[mk] = finBak.monthlyHistory[mk];
            }
          });
        }
        if (finBak && finBak.lastActiveMonthKey && (!appState.finance.lastActiveMonthKey || finBak.lastActiveMonthKey > appState.finance.lastActiveMonthKey)) {
          appState.finance.lastActiveMonthKey = finBak.lastActiveMonthKey;
        }
      }
      if (window.ETHITH_INITIAL_STORE && window.ETHITH_INITIAL_STORE.finance) {
        if (!appState.finance.lastActiveMonthKey && window.ETHITH_INITIAL_STORE.finance.lastActiveMonthKey) {
          appState.finance.lastActiveMonthKey = window.ETHITH_INITIAL_STORE.finance.lastActiveMonthKey;
        }
        if (window.ETHITH_INITIAL_STORE.finance.monthlyHistory) {
          var initFinHist = window.ETHITH_INITIAL_STORE.finance.monthlyHistory;
          Object.keys(initFinHist).forEach(function(mk) {
            if (!appState.finance.monthlyHistory[mk]) {
              appState.finance.monthlyHistory[mk] = JSON.parse(JSON.stringify(initFinHist[mk]));
            }
          });
        }
      }
    } catch(e) {}
    if (Array.isArray(appState.teachers)) {
      appState.teachers.forEach(function(t) {
        if (!t) return;
        if (t.teachingHours === undefined) t.teachingHours = 0;
        if (t.monthlySalary === undefined) t.monthlySalary = 0;
        if (t.paidThisMonth === undefined) t.paidThisMonth = false;
        if (t.unpaidMonths === undefined) t.unpaidMonths = 0;
      });
    }
    if (!appState.classes || appState.classes.length === 0) {
      if (window.EthithAttendance && window.EthithAttendance.classes && window.EthithAttendance.classes.length > 0) {
        appState.classes = window.EthithAttendance.classes;
      }
    }
    if (Array.isArray(appState.classes)) {
      appState.classes.forEach(function(c) {
        if (!c) return;
        try {
          var durStr = localStorage.getItem('ethith_class_duration_' + c.id);
          if (durStr) {
            var durObj = JSON.parse(durStr);
            if (durObj) {
              if (durObj.learningMonths !== undefined) c.learningMonths = Number(durObj.learningMonths) || 0;
              if (durObj.learningDays !== undefined) c.learningDays = Number(durObj.learningDays) || 0;
            }
          }
        } catch(e) {}
      });
    }
    if (!appState.customCurriculumTests) {
      appState.customCurriculumTests = {};
      try {
        var localC = localStorage.getItem('ethith_custom_curriculum_tests');
        if (localC) appState.customCurriculumTests = JSON.parse(localC);
      } catch(e) {}
      if (window.ETHITH_INITIAL_STORE && window.ETHITH_INITIAL_STORE.customCurriculumTests) {
        appState.customCurriculumTests = Object.assign({}, window.ETHITH_INITIAL_STORE.customCurriculumTests, appState.customCurriculumTests);
      }
      if (window.ETHITH_BUILTIN_CURRICULUM_TESTS) {
        appState.customCurriculumTests = Object.assign({}, window.ETHITH_BUILTIN_CURRICULUM_TESTS, appState.customCurriculumTests);
      }
    } else if (window.ETHITH_BUILTIN_CURRICULUM_TESTS && !appState._builtinCurMerged) {
      Object.keys(window.ETHITH_BUILTIN_CURRICULUM_TESTS).forEach(function(bk) {
        if (!appState.customCurriculumTests[bk]) appState.customCurriculumTests[bk] = window.ETHITH_BUILTIN_CURRICULUM_TESTS[bk];
      });
      appState._builtinCurMerged = true;
    }
    if (!appState.allCurriculumTests) {
      appState.allCurriculumTests = [];
      try {
        var localAllC = localStorage.getItem('ethith_all_curriculum_tests');
        if (localAllC) appState.allCurriculumTests = JSON.parse(localAllC);
      } catch(e) {}
      if (Array.isArray(window.ETHITH_BUILTIN_CURRICULUM_LIST) && appState.allCurriculumTests.length === 0) {
        appState.allCurriculumTests = window.ETHITH_BUILTIN_CURRICULUM_LIST.slice();
      }
    } else if (Array.isArray(window.ETHITH_BUILTIN_CURRICULUM_LIST) && appState.allCurriculumTests.length < window.ETHITH_BUILTIN_CURRICULUM_LIST.length && !appState._builtinListMerged) {
      var existAllMap = {};
      appState.allCurriculumTests.forEach(function(x) { if (x && x.id) existAllMap[x.id] = true; });
      window.ETHITH_BUILTIN_CURRICULUM_LIST.forEach(function(bt) {
        if (bt && bt.id && !existAllMap[bt.id]) appState.allCurriculumTests.push(bt);
      });
      appState._builtinListMerged = true;
    }
    return appState;
  }

  // IndexedDB Persistent Storage for Tests and Heavy Assets (Unlimited Quota)
  var IDB_NAME = 'ethith_enterprise_db';
  var IDB_STORE = 'app_data';
  function openIdb(callback) {
    if (!window.indexedDB) return callback(null);
    try {
      var req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = function(e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'key' });
        }
      };
      req.onsuccess = function(e) { callback(e.target.result); };
      req.onerror = function() { callback(null); };
    } catch(e) { callback(null); }
  }

  function idbSet(key, val) {
    openIdb(function(db) {
      if (!db) return;
      try {
        var tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put({ key: key, value: val });
      } catch(e) {}
    });
  }

  function idbGet(key, callback) {
    openIdb(function(db) {
      if (!db) return callback(null);
      try {
        var tx = db.transaction(IDB_STORE, 'readonly');
        var req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = function(e) {
          callback(e.target.result ? e.target.result.value : null);
        };
        req.onerror = function() { callback(null); };
      } catch(e) { callback(null); }
    });
  }

  // Boot-time IndexedDB restoration for finance backup (protects against any localStorage eviction)
  (function restoreFinanceFromIdbOnBoot() {
    setTimeout(function() {
      idbGet('financeArchiveBackup', function(bak) {
        if (!bak || typeof bak !== 'object') return;
        var st = getStore();
        if (!st) return;
        if (!st.finance) st.finance = { studentFees: {}, expenses: [], lastActiveMonthKey: '', monthlyHistory: {} };
        var changed = false;
        if (bak.lastActiveMonthKey && (!st.finance.lastActiveMonthKey || bak.lastActiveMonthKey > st.finance.lastActiveMonthKey)) {
          st.finance.lastActiveMonthKey = bak.lastActiveMonthKey;
          changed = true;
        }
        if (bak.monthlyHistory && typeof bak.monthlyHistory === 'object') {
          if (!st.finance.monthlyHistory) st.finance.monthlyHistory = {};
          Object.keys(bak.monthlyHistory).forEach(function(mk) {
            if (!st.finance.monthlyHistory[mk]) {
              st.finance.monthlyHistory[mk] = bak.monthlyHistory[mk];
              changed = true;
            }
          });
        }
        var delExpMap = {};
        try {
          var delArr = JSON.parse(localStorage.getItem('ethith_deleted_expense_ids') || '[]');
          if (Array.isArray(delArr)) delArr.forEach(function(id) { delExpMap[id] = true; });
        } catch(e) {}
        if (Array.isArray(bak.expenses) && bak.expenses.length > 0 && (!Array.isArray(st.finance.expenses) || st.finance.expenses.length === 0)) {
          st.finance.expenses = bak.expenses.filter(function(ex) { return ex && ex.id && !delExpMap[ex.id]; });
          changed = true;
        }
        if (bak.studentFees && typeof bak.studentFees === 'object') {
          if (!st.finance.studentFees) st.finance.studentFees = {};
          Object.keys(bak.studentFees).forEach(function(sid) {
            var bp = bak.studentFees[sid];
            var cur = st.finance.studentFees[sid];
            if (bp && (!cur || (bp.updatedAt || 0) > (cur.updatedAt || 0) || (Number(cur.paid || 0) === 0 && Number(bp.paid || 0) > 0))) {
              st.finance.studentFees[sid] = bp;
              changed = true;
            }
          });
        }
        if (bak.classPayments && Array.isArray(st.classes)) {
          st.classes.forEach(function(c) {
            if (!c || !c.id || !bak.classPayments[c.id]) return;
            if (!c.studentPayments) c.studentPayments = {};
            var cp = bak.classPayments[c.id];
            Object.keys(cp).forEach(function(sid) {
              var bp = cp[sid];
              var cur = c.studentPayments[sid];
              if (bp && (!cur || (bp.updatedAt || 0) > (cur.updatedAt || 0) || (Number(cur.paid || 0) === 0 && Number(bp.paid || 0) > 0))) {
                c.studentPayments[sid] = bp;
                changed = true;
              }
            });
          });
        }
        if (changed) {
          persistCompactActiveFinance(st);
          var finWrap = document.querySelector('.ee-fin-wrap');
          if (finWrap && finWrap.parentElement && typeof EE.renderFinanceUnifiedView === 'function') {
            EE.renderFinanceUnifiedView(finWrap.parentElement, EE._activeFinTab || 'overview', EE._selectedMonthKey || 'current');
          }
        }
      });
    }, 350);
  })();

  // Real-time Cross-Tab BroadcastChannel listener (0.1ms sync)
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      if (!window._eeChannel) window._eeChannel = new BroadcastChannel('ethith_cloud_channel');
      window._eeChannel.onmessage = function(ev) {
        if (!ev.data) return;
        if ((ev.data.type === 'ENTERPRISE_SYNC' || ev.data.type === 'TEST_SAVED') && (ev.data.state || ev.data.test)) {
          var S = getStore();
          if (ev.data.state) {
            var st = ev.data.state;
            if (st.customCurriculumTests) S.customCurriculumTests = Object.assign(S.customCurriculumTests || {}, st.customCurriculumTests);
            if (st.allCurriculumTests) S.allCurriculumTests = st.allCurriculumTests;
            if (st.fileExplorer) S.fileExplorer = st.fileExplorer;
            if (st.quizzes) S.quizzes = st.quizzes;
            if (st.finance) S.finance = st.finance;
            if (Array.isArray(st.classes) && st.classes.length > 0) S.classes = st.classes;
            if (Array.isArray(st.teachers) && st.teachers.length > 0) S.teachers = st.teachers;
            if (Array.isArray(st.timetable)) S.timetable = st.timetable;
            if (Array.isArray(st.contests)) S.contests = st.contests;
          }
          if (ev.data.test) {
            var t = ev.data.test;
            if (!S.customCurriculumTests) S.customCurriculumTests = {};
            if (t.testKey) S.customCurriculumTests[t.testKey] = t;
            if (t.id) S.customCurriculumTests[t.id] = t;
            if (!S.allCurriculumTests) S.allCurriculumTests = [];
            var ex = S.allCurriculumTests.findIndex(function(x) { return x.id === t.id || x.testKey === t.testKey; });
            if (ex !== -1) S.allCurriculumTests[ex] = t;
            else S.allCurriculumTests.push(t);
          }
          // Auto re-render views in other tabs instantly
          var navContainer = document.getElementById('eaNavigateRoot') || document.querySelector('.ea-curriculum-container');
          if (navContainer && typeof window.renderNavigateView === 'function' && window._activeNavLevel && window._activeNavTab) {
            window.renderNavigateView(navContainer, window._activeNavLevel, window._activeNavTab);
          }
          var expContainer = document.getElementById('eeExplorerContainer');
          if (expContainer && window.EthithEnterprise && typeof window.EthithEnterprise.renderExplorerView === 'function') {
            window.EthithEnterprise.renderExplorerView(expContainer);
          }
          var finWrap = document.querySelector('.ee-fin-wrap');
          if (finWrap && finWrap.parentElement && typeof EE.renderFinanceUnifiedView === 'function') {
            EE.renderFinanceUnifiedView(finWrap.parentElement, EE._activeFinTab || 'overview', EE._selectedMonthKey || 'current');
          }
        }
      };
    }
  } catch(e) {}

  function saveStore() {
    var st = getStore();
    if (st.finance) {
      persistImmutableFinanceBackup(st.finance);
    }
    persistCompactActiveFinance(st);

    // Strip bulky built-in curriculum tests before localStorage write to prevent 5MB QuotaExceededError
    var leanStore = {};
    try {
      Object.keys(st).forEach(function(k) {
        if (k === 'customCurriculumTests' || k === 'allCurriculumTests' || k === 'workbookOverrides' || k === 'workbookOverridesTs') return;
        leanStore[k] = st[k];
      });
    } catch(e) { leanStore = st; }

    try {
      localStorage.setItem('ethith_enterprise_store', JSON.stringify(leanStore));
    } catch(e) {
      console.warn('ethith_enterprise_store quota fallback:', e);
    }
    try {
      if (st.fileExplorer) {
        var compactFe = {
          folders: Array.isArray(st.fileExplorer.folders) ? st.fileExplorer.folders : [],
          tests: Array.isArray(st.fileExplorer.tests) ? st.fileExplorer.tests.filter(function(ct) {
            return ct && (!ct.isCurriculum || ct.isUserModified === true);
          }) : []
        };
        localStorage.setItem('ethith_file_explorer', JSON.stringify(compactFe));
      }
    } catch(e) {}
    try {
      if (st.customCurriculumTests) {
        var userCustomTests = {};
        Object.keys(st.customCurriculumTests).forEach(function(tk) {
          var ct = st.customCurriculumTests[tk];
          if (ct && (!ct.isCurriculum || ct.isUserModified === true)) {
            userCustomTests[tk] = ct;
          }
        });
        localStorage.setItem('ethith_custom_curriculum_tests', JSON.stringify(userCustomTests));
      }
    } catch(e) {}

    // Permanent IndexedDB backup (unlimited quota)
    idbSet('customCurriculumTests', st.customCurriculumTests);
    idbSet('allCurriculumTests', st.allCurriculumTests);
    idbSet('fileExplorer', st.fileExplorer);
    if (st.finance) {
      var idbClassPays = {};
      (st.classes || []).forEach(function(c) {
        if (c && c.id && c.studentPayments) idbClassPays[c.id] = c.studentPayments;
      });
      idbSet('financeArchiveBackup', {
        lastActiveMonthKey: st.finance.lastActiveMonthKey || '',
        monthlyHistory: st.finance.monthlyHistory || {},
        expenses: st.finance.expenses || [],
        studentFees: st.finance.studentFees || {},
        classPayments: idbClassPays,
        updatedAt: Date.now()
      });
    }

    // 1. In-memory instant update (0.01ms)
    if (window.EthithApp && window.EthithApp.state) {
      if (st.finance) window.EthithApp.state.finance = st.finance;
      if (st.teachers) window.EthithApp.state.teachers = st.teachers;
      if (st.classes) window.EthithApp.state.classes = st.classes;
      if (st.timetable) window.EthithApp.state.timetable = st.timetable;
      if (st.contests) window.EthithApp.state.contests = st.contests;
      if (st.fileExplorer) window.EthithApp.state.fileExplorer = st.fileExplorer;
      if (st.customCurriculumTests) window.EthithApp.state.customCurriculumTests = st.customCurriculumTests;
      if (typeof window.EthithApp.saveState === 'function') {
        window.EthithApp.saveState();
      }
    }
    // 2. Cross-tab real-time BroadcastChannel relay (0.1ms)
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        if (!window._eeChannel) window._eeChannel = new BroadcastChannel('ethith_cloud_channel');
        window._eeChannel.postMessage({ type: 'ENTERPRISE_SYNC', state: leanStore });
      }
    } catch(e) {}
    // 3. Asynchronous non-blocking background GitHub persistence via token
    if (window.EthithSync && typeof window.EthithSync.pushRemoteStore === 'function') {
      window.EthithSync.pushRemoteStore();
    }
  }

  function esc(s) {
    if (s === null || s === undefined) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtMoney(n) {
    return Number(n || 0).toLocaleString('uz-UZ') + " so'm";
  }

  function getCurrentUser() {
    if (window.EthithApp && window.EthithApp.state && window.EthithApp.state.user) {
      return window.EthithApp.state.user;
    }
    if (window.S && window.S.user) {
      return window.S.user;
    }
    return null;
  }

  function isAdminOrTeacher() {
    var u = getCurrentUser();
    return u && (u.role === 'teacher' || u.role === 'admin');
  }

  function isTeacher() {
    var u = getCurrentUser();
    return u && (u.role === 'teacher');
  }

  function getActiveMonthKey() {
    var offset = (typeof window._internetTimeOffset === 'number') ? window._internetTimeOffset : 0;
    var d = new Date(Date.now() + offset);
    if (d.getFullYear() < 2026) d.setFullYear(2026);
    var m = String(d.getMonth() + 1).padStart(2, '0');
    return d.getFullYear() + '-' + m;
  }
  EE.getActiveMonthKey = getActiveMonthKey;

  EE.getPrevMonthKey = function(mk) {
    var parts = (mk || getActiveMonthKey()).split('-');
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    m--;
    if (m < 1) { m = 12; y--; }
    return y + '-' + String(m).padStart(2, '0');
  };

  EE.getNextMonthKey = function(mk) {
    var parts = (mk || getActiveMonthKey()).split('-');
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    m++;
    if (m > 12) { m = 1; y++; }
    return y + '-' + String(m).padStart(2, '0');
  };

  EE.getMonthDisplayName = function(mk) {
    if (!mk) mk = getActiveMonthKey();
    var parts = mk.split('-');
    var y = parts[0];
    var m = parseInt(parts[1], 10);
    var names = ['', 'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktyabr', 'Noyabr', 'Dekabr'];
    return (names[m] || 'Oy') + ' ' + y;
  };

  // Automatic 1st of month transition & continuous cycle
  EE.checkAndEnforceMonthlyCycle = function(S) {
    if (!S) S = getStore();
    if (!S.finance) S.finance = {};
    if (!S.finance.monthlyHistory) S.finance.monthlyHistory = {};

    // Restore any missing immutable archived months before evaluating transition
    try {
      var bakRaw = localStorage.getItem('ethith_finance_immutable_backup_v1');
      if (bakRaw) {
        var bak = JSON.parse(bakRaw);
        if (bak && bak.monthlyHistory) {
          Object.keys(bak.monthlyHistory).forEach(function(mk) {
            if (!S.finance.monthlyHistory[mk]) {
              S.finance.monthlyHistory[mk] = JSON.parse(JSON.stringify(bak.monthlyHistory[mk]));
            }
          });
        }
      }
    } catch(e) {}

    var curCalendarMonth = getActiveMonthKey();
    var lastMonth = S.finance.lastActiveMonthKey;

    if (!lastMonth) {
      S.finance.lastActiveMonthKey = curCalendarMonth;
      saveStore();
      return;
    }

    // Advance sequentially month-by-month if one or more calendar months elapsed (100% lossless archive)
    var safetyCounter = 0;
    while (S.finance.lastActiveMonthKey && S.finance.lastActiveMonthKey < curCalendarMonth && safetyCounter < 24) {
      var nextMk = EE.getNextMonthKey(S.finance.lastActiveMonthKey);
      if (!nextMk || nextMk <= S.finance.lastActiveMonthKey) break;
      console.log('=== AUTO MONTH CYCLE: Archiving ' + S.finance.lastActiveMonthKey + ' -> ' + nextMk + ' ===');
      EE.advanceToNewMonth(S, nextMk);
      safetyCounter++;
    }
  };

  // Master advance month execution (creates immutable undeletable archive snapshot)
  EE.advanceToNewMonth = function(S, targetMonthKey) {
    if (!S) S = getStore();
    if (!S.finance) S.finance = {};
    if (!S.finance.monthlyHistory) S.finance.monthlyHistory = {};

    var oldMonthKey = S.finance.lastActiveMonthKey || EE.getPrevMonthKey(targetMonthKey || getActiveMonthKey());
    if (!targetMonthKey) targetMonthKey = EE.getNextMonthKey(oldMonthKey);

    // 1. Snapshot closing month accurately (never overwrite an already-locked archive)
    var octPayments = {};
    var octSalaries = {};
    var rev = 0;
    var payout = 0;

    var seenArchSt = {};
    (S.classes || []).forEach(function(cls) {
      (cls.students || []).forEach(function(st) {
        if (!st || st.isTester || String(st.name || '').toLowerCase().indexOf('tester_') === 0) return;
        var stId = st.id || st.email;
        if (!stId || seenArchSt[stId]) return;
        seenArchSt[stId] = true;
        var sf = S.finance.studentFees && S.finance.studentFees[stId];
        var validSf = (sf && (!sf.classId || sf.classId === cls.id)) ? sf : null;
        var p = (cls.studentPayments && cls.studentPayments[stId]) || validSf ||
                { fee: Number(cls.studentMonthlyFee) || 300000, paid: 0, status: 'unpaid', method: '—', date: 'To‘lanmagan' };
        if (p.status === 'paid' || Number(p.paid) > 0) rev += (Number(p.paid) || 0);
        octPayments[stId] = Object.assign({}, p, { classId: cls.id, className: cls.name, teacherId: cls.teacherId || '', studentName: st.name });
      });
    });

    (S.teachers || []).forEach(function(t) {
      var share = (t.salarySharePercent !== undefined && t.salarySharePercent !== null && t.salarySharePercent !== '') ? Number(t.salarySharePercent) : 50;
      var coll = 0;
      Object.keys(octPayments).forEach(function(sid) {
        var op = octPayments[sid];
        if (op && op.teacherId === t.id && Number(op.paid) > 0) coll += Number(op.paid);
      });
      var sal = Math.round(coll * (share / 100));
      var retain = coll - sal;
      if (t.paidThisMonth === true) payout += sal;
      octSalaries[t.id] = {
        name: t.name,
        email: t.email || '',
        salarySharePercent: share,
        paidThisMonth: (t.paidThisMonth === true),
        amount: sal,
        collectedRevenue: coll,
        centerRetainedShare: retain,
        unpaidMonths: Number(t.unpaidMonths) || 0
      };
    });

    var expenses = JSON.parse(JSON.stringify(S.finance.expenses || []));
    var expTotal = expenses.reduce(function(a, b) { return a + (Number(b.amount) || 0); }, 0);

    var existingArch = S.finance.monthlyHistory[oldMonthKey];
    if (!existingArch || (!existingArch.immutable && !existingArch.closedAt)) {
      S.finance.monthlyHistory[oldMonthKey] = {
        monthKey: oldMonthKey,
        monthName: EE.getMonthDisplayName(oldMonthKey),
        grossRevenue: rev,
        paidTeacherPayout: payout,
        expensesTotal: expTotal,
        netProfit: rev - payout - expTotal,
        studentPayments: octPayments,
        teacherSalaries: octSalaries,
        expenses: expenses,
        immutable: true,
        closedAt: new Date().toISOString()
      };
    }

    var resetNow = Date.now();
    // 2. Reset active student payments & expenses for new month (archive snapshot is safely locked above)
    (S.classes || []).forEach(function(cls) {
      if (!cls.studentPayments) cls.studentPayments = {};
      (cls.students || []).forEach(function(st) {
        var stId = st.id || st.email;
        var prevP = octPayments[stId];
        var wasUnpaid = !prevP || (prevP.status !== 'paid' && Number(prevP.paid) < Number(prevP.fee));
        if (wasUnpaid) {
          st.unpaidMonths = (Number(st.unpaidMonths) || 1) + 1;
        } else {
          st.unpaidMonths = 1; // 1st month unpaid in new cycle
        }
        cls.studentPayments[stId] = {
          fee: (prevP && prevP.fee) || 300000,
          paid: 0,
          status: 'unpaid',
          method: '—',
          date: 'To‘lanmagan',
          updatedAt: resetNow
        };
      });
    });

    S.finance.expenses = [];
    S.finance.deletedExpenseIds = [];
    try { localStorage.setItem('ethith_deleted_expense_ids', '[]'); } catch(e) {}

    if (S.finance.studentFees) {
      Object.keys(S.finance.studentFees).forEach(function(sid) {
        S.finance.studentFees[sid].paid = 0;
        S.finance.studentFees[sid].status = 'unpaid';
        S.finance.studentFees[sid].date = 'To‘lanmagan';
        S.finance.studentFees[sid].method = '—';
        S.finance.studentFees[sid].updatedAt = resetNow;
      });
    }

    // 3. Reset teachers for new month
    var tMap = {};
    try { tMap = JSON.parse(localStorage.getItem('ethith_teacher_settings') || '{}'); } catch(e) {}

    (S.teachers || []).forEach(function(t) {
      if (t.paidThisMonth !== true) {
        t.unpaidMonths = (Number(t.unpaidMonths) || 0) + 1;
      } else {
        t.unpaidMonths = 0;
      }
      t.paidThisMonth = false;
      t.updatedAt = resetNow;
      if (!tMap[t.id]) tMap[t.id] = {};
      tMap[t.id].paidThisMonth = false;
      tMap[t.id].unpaidMonths = t.unpaidMonths;
      tMap[t.id].updatedAt = resetNow;
    });
    try { localStorage.setItem('ethith_teacher_settings', JSON.stringify(tMap)); } catch(e) {}

    // 4. Update lastActiveMonthKey
    S.finance.lastActiveMonthKey = targetMonthKey;
    saveStore();
    if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
      var advClassPays = {};
      (S.classes || []).forEach(function(c) { if (c && c.id && c.studentPayments) advClassPays[c.id] = c.studentPayments; });
      window.EthithSync.publishLive({
        type: 'MONTH_ADVANCED',
        finance: S.finance,
        classPayments: advClassPays,
        teachers: (S.teachers || []).map(function(t) { return { id: t.id, paidThisMonth: t.paidThisMonth, unpaidMonths: t.unpaidMonths, updatedAt: t.updatedAt }; })
      });
    }
    console.log('✓ Advanced to month: ' + targetMonthKey + ' (Old: ' + oldMonthKey + ')');
  };

  // Helper to get debt info for student (checks 2+ months overdue for Yellow Neon)
  EE.getStudentDebtInfo = function(stId, cls, S, monthKey) {
    if (!S) S = getStore();
    if (!monthKey || monthKey === 'current') monthKey = S.finance.lastActiveMonthKey || getActiveMonthKey();

    // If viewing archived month
    if (monthKey !== (S.finance.lastActiveMonthKey || getActiveMonthKey())) {
      var hist = S.finance && S.finance.monthlyHistory && S.finance.monthlyHistory[monthKey];
      var ap = hist && hist.studentPayments && hist.studentPayments[stId];
      if (ap && (ap.status === 'paid' || (Number(ap.paid) >= Number(ap.fee) && Number(ap.fee) > 0))) {
        return { isPaid: true, isYellowNeon: false, unpaidMonths: 0, label: 'To‘langan', color: '#4ade80' };
      }
      return { isPaid: false, isYellowNeon: false, unpaidMonths: 1, label: 'To‘lanmagan', color: '#f87171' };
    }

    // Current month check
    var curP = (cls && cls.studentPayments && cls.studentPayments[stId]) ||
               (S.finance && S.finance.studentFees && S.finance.studentFees[stId]);
    var isCurPaid = curP && (curP.status === 'paid' || (Number(curP.paid) >= Number(curP.fee) && Number(curP.fee) > 0));

    if (isCurPaid) {
      return { isPaid: true, isYellowNeon: false, unpaidMonths: 0, label: 'To‘langan', color: '#4ade80' };
    }

    // Unpaid this month: check if also unpaid in previous month(s)
    var st = (cls && cls.students && cls.students.find(function(x) { return x.id === stId || x.email === stId; })) || {};
    var unpaidCount = (st.unpaidMonths !== undefined) ? Number(st.unpaidMonths) : 0;
    var isYellowNeon = (unpaidCount >= 2);
    return {
      isPaid: false,
      isYellowNeon: isYellowNeon,
      unpaidMonths: unpaidCount,
      label: isYellowNeon ? (unpaidCount + ' oy to‘lanmagan (Sariq Neon)') : 'To‘lanmagan',
      color: isYellowNeon ? '#facc15' : '#f87171'
    };
  };

  // Generate unique deterministric offset (e.g. 200,014 so'm)
  EE.getStudentOffsetAmount = function(studentId, base) {
    base = Number(base) || 200000;
    var hash = 0;
    var str = String(studentId || 'std');
    for (var i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    var offset = (Math.abs(hash) % 89) + 11; // between 11 and 99
    return base + offset;
  };

  // Toast Notification
  function showToast(msg, isErr) {
    var old = document.getElementById('eeToast');
    if (old) old.remove();
    var icoFn = window.ethIcon ? window.ethIcon : function() { return ''; };
    var t = document.createElement('div');
    t.id = 'eeToast';
    t.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:2147483647;padding:12px 20px;border-radius:12px;font-weight:800;font-size:13.5px;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,0.5);display:flex;align-items:center;gap:10px;animation:eeFadeIn 0.25s ease;background:' + 
      (isErr ? 'linear-gradient(135deg,#ef4444,#dc2626)' : 'linear-gradient(135deg,#10b981,#059669)') + ';';
    t.innerHTML = icoFn(isErr ? 'warning' : 'check') + '<span>' + esc(msg) + '</span>';
    document.body.appendChild(t);
    setTimeout(function() { if (t && t.parentNode) t.remove(); }, 3500);
  }

  // ============================================================================
  // 1. PC FILE & FOLDER EXPLORER ("Qo'shimcha Testlar va Papkalar")
  // ============================================================================
  var currentFolderId = 'f_root';
  var explorerViewMode = 'grid'; // 'grid' | 'list'
  var explorerSearchQuery = '';

  EE.renderExplorerView = function(container) {
    if (!container) return;
    var S = getStore();
    var fe = S.fileExplorer || { folders: [], tests: [] };
    var isStaff = isTeacher();
    var curUser = getCurrentUser();
    var isAdmin = curUser && (curUser.role === 'admin' || (curUser.email && curUser.email.toLowerCase().includes('admin')));
    var selectedFolderId = null;

    // Ensure system root folder exists
    if (!fe.folders.find(function(f) { return f.id === 'f_root'; })) {
      fe.folders.unshift({ id: 'f_root', name: 'Bosh Papka', parentId: null, createdAt: Date.now() });
      saveStore();
    }

    // Teacher Workspace Isolation ("alohida alohida uy kabi boshqa boshqa bo'lsin"):
    var userRootId = 'f_root';
    if (!isAdmin && curUser && curUser.role === 'teacher') {
      userRootId = 'f_root_' + curUser.id;
      var tRoot = fe.folders.find(function(f) { return f.id === userRootId; });
      if (!tRoot) {
        tRoot = {
          id: userRootId,
          name: (curUser.name || 'Ustoz') + ' (Shaxsiy Papka)',
          ownerId: curUser.id,
          parentId: null,
          createdAt: Date.now()
        };
        fe.folders.push(tRoot);
        saveStore();
      }
      if (currentFolderId === 'f_root') {
        currentFolderId = userRootId;
      } else {
        var curFCheck = fe.folders.find(function(f) { return f.id === currentFolderId; });
        if (!curFCheck || (curFCheck.ownerId && curFCheck.ownerId !== curUser.id)) {
          currentFolderId = userRootId;
        }
      }
    }

    var curFolder = fe.folders.find(function(f) { return f.id === currentFolderId; }) || fe.folders.find(function(f) { return f.id === userRootId; }) || fe.folders[0];

    // Compute breadcrumb path
    var breadcrumbs = [];
    var fIter = curFolder;
    while (fIter) {
      breadcrumbs.unshift(fIter);
      if (!isAdmin && fIter.id === userRootId) break;
      if (!fIter.parentId) break;
      fIter = fe.folders.find(function(f) { return f.id === fIter.parentId; });
    }

    // Student's Teachers Identification
    var myTeacherIds = [];
    if (curUser && curUser.role === 'student') {
      (S.classes || []).forEach(function(cls) {
        var inClass = (cls.students || []).some(function(s) {
          return s.id === curUser.id || s.email === curUser.email || (curUser.phone && s.phone === curUser.phone);
        });
        if (inClass && cls.teacherId) {
          myTeacherIds.push(cls.teacherId);
        }
      });
    }

    // Filter contents by current folder and search
    var subFolders = fe.folders.filter(function(f) {
      if (f.id === 'f_root' || f.id === userRootId || (f.id.indexOf('f_root_') === 0 && !isAdmin)) return false;
      if (!isAdmin && curUser && curUser.role === 'teacher') {
        if (f.ownerId && f.ownerId !== curUser.id) return false;
      }
      if (curUser && curUser.role === 'student') {
        if (myTeacherIds.length === 0) return false;
        if (f.ownerId && !myTeacherIds.includes(f.ownerId)) return false;
      }
      return f.parentId === curFolder.id;
    });
    var subTests = fe.tests.filter(function(t) {
      if (!isAdmin && curUser && curUser.role === 'teacher') {
        var isOwner = (t.authorId === curUser.id || t.teacherId === curUser.id || t.creatorId === curUser.id);
        if (!isOwner) return false;
      }
      if (curUser && curUser.role === 'student') {
        if (myTeacherIds.length === 0) return false;
        var belongsToMyTeacher = myTeacherIds.includes(t.authorId) || myTeacherIds.includes(t.teacherId) || myTeacherIds.includes(t.creatorId);
        if (!belongsToMyTeacher) return false;
      }
      return (t.folderId || userRootId) === curFolder.id;
    });

    if (explorerSearchQuery.trim()) {
      var q = explorerSearchQuery.toLowerCase().trim();
      subFolders = fe.folders.filter(function(f) {
        if (f.id === 'f_root' || f.id === userRootId || (f.id.indexOf('f_root_') === 0 && !isAdmin)) return false;
        if (!isAdmin && curUser && curUser.role === 'teacher') {
          if (f.ownerId !== curUser.id) return false;
        }
        if (curUser && curUser.role === 'student') {
          if (myTeacherIds.length === 0) return false;
          if (f.ownerId && !myTeacherIds.includes(f.ownerId)) return false;
        }
        return f.name.toLowerCase().includes(q);
      });
      subTests = fe.tests.filter(function(t) {
        if (!isAdmin && curUser && curUser.role === 'teacher') {
          var isOwner = (t.authorId === curUser.id || t.teacherId === curUser.id || t.creatorId === curUser.id);
          if (!isOwner) return false;
        }
        if (curUser && curUser.role === 'student') {
          if (myTeacherIds.length === 0) return false;
          var belongsToMyTeacher = myTeacherIds.includes(t.authorId) || myTeacherIds.includes(t.teacherId) || myTeacherIds.includes(t.creatorId);
          if (!belongsToMyTeacher) return false;
        }
        return (t.title && t.title.toLowerCase().includes(q)) || (t.id && t.id.toLowerCase().includes(q));
      });
    }

    var h = '<div class="ee-explorer-wrap" tabindex="0" style="outline:none;">' +
      // Header
      '<div style="background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.08);border-radius:20px;padding:22px;margin-bottom:20px;box-shadow:0 8px 32px rgba(0,0,0,0.4);">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">' +
          '<div style="display:flex;align-items:center;gap:12px;">' +
            '<div style="width:48px;height:48px;border-radius:14px;background:linear-gradient(135deg,rgba(56,189,248,0.2),rgba(37,99,235,0.2));border:1px solid rgba(56,189,248,0.4);display:flex;align-items:center;justify-content:center;font-size:24px;">💻</div>' +
            '<div>' +
              '<h2 style="margin:0;font-size:22px;font-weight:900;color:#f8fafc;letter-spacing:-0.4px;">💻 Qo‘shimcha testlar va Savollar Banki</h2>' +
              '<p style="margin:4px 0 0;font-size:13px;color:#94a3b8;">Kompyuter fayl tizimidek: papkalarni bosib turib sudrang (Drag & Drop), F2 bilan nomini o‘zgartiring va o‘ng tugma bilan boshqaring.</p>' +
            '</div>' +
          '</div>' +
          (isStaff ? (
            '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
              '<button id="eeNewFolderBtn" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);color:#f1f5f9;border-radius:12px;padding:9px 16px;font-size:13px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:8px;">📁 Yangi Papka</button>' +
              '<button id="eeNewVisualBtn" style="background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;border-radius:12px;padding:9px 18px;font-size:13px;font-weight:900;cursor:pointer;display:flex;align-items:center;gap:8px;box-shadow:0 4px 16px rgba(2,132,199,0.4);">🎨 Interaktiv Rasm/PDF Test</button>' +
              '<button id="eeNewTestBtn" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.3);border-radius:12px;padding:9px 16px;font-size:13px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:8px;">📝 Standart Test</button>' +
            '</div>'
          ) : '') +
        '</div>' +

        // Breadcrumbs & Search Bar
        '<div style="margin-top:20px;padding-top:16px;border-top:1px solid rgba(255,255,255,0.06);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">' +
          '<div style="display:flex;align-items:center;gap:8px;font-size:13px;flex-wrap:wrap;">';
            breadcrumbs.forEach(function(b, idx) {
              var isLast = idx === breadcrumbs.length - 1;
              h += '<button class="ee-breadcrumb-item" data-fid="' + b.id + '" ' +
                'ondragover="event.preventDefault();this.style.color=\'#00c0ff\';this.style.background=\'rgba(0,192,255,0.2)\';" ' +
                'ondragleave="this.style.color=\'' + (isLast ? '#38bdf8' : '#94a3b8') + '\';this.style.background=\'none\';" ' +
                'ondrop="window.EthithEnterprise.handleDropItem(event, \'' + b.id + '\');" ' +
                'style="background:none;border:none;color:' + (isLast ? '#38bdf8' : '#94a3b8') + ';font-weight:' + (isLast ? '800' : '600') + ';cursor:pointer;padding:4px 8px;border-radius:6px;transition:all 0.15s ease;">' +
                (idx === 0 ? '🏠 ' : '📁 ') + esc(b.name) + 
              '</button>';
              if (!isLast) h += '<span style="color:#475569;">/</span>';
            });
    h += '</div>' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<input type="text" id="eeExplorerSearch" placeholder="🔍 Test yoki papka qidirish..." value="' + esc(explorerSearchQuery) + '" style="background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.12);border-radius:10px;padding:7px 14px;color:#f8fafc;font-size:12.5px;font-weight:600;outline:none;width:220px;" />' +
            '<button id="eeToggleViewMode" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);color:#cbd5e1;border-radius:10px;padding:7px 12px;font-size:12px;font-weight:800;cursor:pointer;">' +
              (explorerViewMode === 'grid' ? '📑 Jadval' : '🔲 Grid') +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    // Empty state
    if (subFolders.length === 0 && subTests.length === 0) {
      h += '<div style="background:rgba(15,23,42,0.6);border:2px dashed rgba(255,255,255,0.1);border-radius:20px;padding:60px 20px;text-align:center;color:#94a3b8;">' +
        '<div style="font-size:48px;margin-bottom:12px;">📂</div>' +
        '<h3 style="margin:0 0 6px;color:#f8fafc;font-size:16px;">Ushbu papka bo‘sh</h3>' +
        '<p style="margin:0;font-size:13px;">O‘ng tugmani bosing yoki yuqoridagi tugmalar orqali yangi papka yoki test qo‘shing.</p>' +
      '</div>';
    } else if (explorerViewMode === 'grid') {
      // Grid Mode
      h += '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;">';

      // Render Folders
      subFolders.forEach(function(f) {
        var itemsCount = fe.tests.filter(function(t) { return t.folderId === f.id; }).length;
        h += '<div class="ee-folder-card" data-fid="' + f.id + '" draggable="true" ' +
          'ondragstart="window.EthithEnterprise.handleFolderDragStart(event, \'' + f.id + '\');" ' +
          'ondragover="window.EthithEnterprise.handleFolderDragOver(event, this);" ' +
          'ondragleave="window.EthithEnterprise.handleFolderDragLeave(event, this);" ' +
          'ondrop="window.EthithEnterprise.handleFolderDrop(event, \'' + f.id + '\');" ' +
          'style="background:rgba(15,23,42,0.7);border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:16px;cursor:pointer;transition:all 0.15s ease;display:flex;flex-direction:column;align-items:center;text-align:center;position:relative;user-select:none;">' +
          '<div style="font-size:44px;margin-bottom:8px;line-height:1;pointer-events:none;">📁</div>' +
          '<div class="ee-folder-name" data-fid="' + f.id + '" style="font-size:13.5px;font-weight:800;color:#f8fafc;word-break:break-word;width:100%;min-height:22px;display:flex;align-items:center;justify-content:center;padding:2px 4px;border-radius:6px;" title="Double-click bilan nomini o‘zgartiring">' + esc(f.name) + '</div>' +
          '<div style="font-size:11.5px;color:#64748b;margin-top:4px;pointer-events:none;">' + itemsCount + ' ta test</div>' +
          (isStaff ? '<button class="ee-del-folder-btn" data-fid="' + f.id + '" style="position:absolute;top:8px;right:8px;background:none;border:none;color:#64748b;cursor:pointer;font-size:12px;" title="Papkani o‘chirish">✕</button>' : '') +
        '</div>';
      });

      // Render Tests
      subTests.forEach(function(t) {
        var qCount = (t.questions || []).length;
        h += '<div class="ee-test-card" data-tid="' + t.id + '" draggable="true" ' +
          'ondragstart="event.dataTransfer.setData(\'text/plain\', \'' + t.id + '\');" ' +
          'style="background:rgba(30,41,59,0.7);border:1px solid rgba(56,189,248,0.25);border-radius:16px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;cursor:grab;transition:all 0.2s ease;box-shadow:0 4px 16px rgba(0,0,0,0.25);">' +
          '<div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">' +
              '<span style="font-size:24px;">' + (t.type === 'visual_overlay' ? '🎨' : '📝') + '</span>' +
              '<span style="background:rgba(56,189,248,0.15);color:#38bdf8;font-size:10.5px;font-weight:900;padding:2px 8px;border-radius:6px;border:1px solid rgba(56,189,248,0.3);">' + esc(t.id) + '</span>' +
            '</div>' +
            '<div style="font-size:13.5px;font-weight:800;color:#f8fafc;line-height:1.3;margin-bottom:6px;">' + esc(t.title) + '</div>' +
            '<div style="font-size:11.5px;color:#94a3b8;display:flex;align-items:center;gap:6px;">' +
              '<span>' + qCount + ' ta savol</span> • <span>' + esc(t.authorName || 'Ustoz') + '</span>' +
            '</div>' +
          '</div>' +
          '<div style="margin-top:14px;display:flex;gap:6px;flex-wrap:wrap;">' +
            (isStaff ? '<button class="ee-edit-visual-test-btn" data-tid="' + t.id + '" style="background:rgba(56,189,248,0.18);color:#38bdf8;border:1px solid rgba(56,189,248,0.35);border-radius:8px;padding:6px 8px;font-size:11px;font-weight:800;cursor:pointer;">🎨 Tahrir</button>' : '') +
            (isStaff ? '<button class="ee-assign-hw-btn" data-tid="' + t.id + '" style="flex:1;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:800;cursor:pointer;">📤 Guruhga</button>' : '') +
            '<button class="ee-take-test-btn" data-tid="' + t.id + '" style="background:rgba(16,185,129,0.2);color:#34d399;border:1px solid rgba(16,185,129,0.4);border-radius:8px;padding:6px 10px;font-size:11px;font-weight:800;cursor:pointer;">✍️ Ishlash</button>' +
            (isStaff ? '<button class="ee-del-test-btn" data-tid="' + t.id + '" style="background:rgba(239,68,68,0.15);color:#f87171;border:none;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:800;cursor:pointer;">🗑</button>' : '') +
          '</div>' +
        '</div>';
      });
      h += '</div>';
    } else {
      // List Mode
      h += '<div style="background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.1);border-radius:16px;overflow:hidden;">' +
        '<table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">' +
          '<thead>' +
            '<tr style="background:rgba(30,41,59,0.8);color:#94a3b8;font-size:11.5px;text-transform:uppercase;letter-spacing:0.5px;">' +
              '<th style="padding:12px 16px;">Nomi</th>' +
              '<th style="padding:12px 16px;">Test ID</th>' +
              '<th style="padding:12px 16px;">Savollar</th>' +
              '<th style="padding:12px 16px;">Muallif</th>' +
              '<th style="padding:12px 16px;text-align:right;">Amallar</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody>';
          subFolders.forEach(function(f) {
            h += '<tr style="border-top:1px solid rgba(255,255,255,0.06);cursor:pointer;user-select:none;" class="ee-folder-row" data-fid="' + f.id + '" draggable="true" ' +
              'ondragstart="window.EthithEnterprise.handleFolderDragStart(event, \'' + f.id + '\');" ' +
              'ondragover="window.EthithEnterprise.handleFolderDragOver(event, this);" ' +
              'ondragleave="window.EthithEnterprise.handleFolderDragLeave(event, this);" ' +
              'ondrop="window.EthithEnterprise.handleFolderDrop(event, \'' + f.id + '\');">' +
              '<td style="padding:12px 16px;font-weight:800;color:#f8fafc;display:flex;align-items:center;gap:8px;">' +
                '<span style="font-size:18px;">📁</span> <span class="ee-folder-name" data-fid="' + f.id + '">' + esc(f.name) + '</span>' +
              '</td>' +
              '<td style="padding:12px 16px;color:#64748b;">—</td>' +
              '<td style="padding:12px 16px;color:#64748b;">Papka</td>' +
              '<td style="padding:12px 16px;color:#64748b;">—</td>' +
              '<td style="padding:12px 16px;text-align:right;">' +
                (isStaff ? '<button class="ee-del-folder-btn" data-fid="' + f.id + '" style="background:none;border:none;color:#ef4444;font-weight:700;cursor:pointer;">O‘chirish</button>' : '') +
              '</td>' +
            '</tr>';
          });
          subTests.forEach(function(t) {
            h += '<tr style="border-top:1px solid rgba(255,255,255,0.06);">' +
              '<td style="padding:12px 16px;font-weight:800;color:#f8fafc;">' +
                '<span style="font-size:16px;margin-right:6px;">' + (t.type === 'visual_overlay' ? '🎨' : '📝') + '</span> ' + esc(t.title) +
              '</td>' +
              '<td style="padding:12px 16px;color:#38bdf8;font-weight:800;">' + esc(t.id) + '</td>' +
              '<td style="padding:12px 16px;color:#94a3b8;">' + (t.questions || []).length + ' ta</td>' +
              '<td style="padding:12px 16px;color:#94a3b8;">' + esc(t.authorName || 'Ustoz') + '</td>' +
              '<td style="padding:12px 16px;text-align:right;">' +
                (isStaff ? '<button class="ee-edit-visual-test-btn" data-tid="' + t.id + '" style="background:rgba(56,189,248,0.18);border:1px solid rgba(56,189,248,0.35);color:#38bdf8;border-radius:6px;padding:4px 10px;font-size:11px;font-weight:800;cursor:pointer;margin-right:6px;">🎨 Visual Tahrir</button>' : '') +
                (isStaff ? '<button class="ee-assign-hw-btn" data-tid="' + t.id + '" style="background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;border-radius:6px;padding:4px 10px;font-size:11px;font-weight:800;cursor:pointer;margin-right:6px;">Guruhga</button>' : '') +
                '<button class="ee-take-test-btn" data-tid="' + t.id + '" style="background:rgba(16,185,129,0.2);color:#34d399;border:1px solid rgba(16,185,129,0.4);border-radius:6px;padding:4px 10px;font-size:11px;font-weight:800;cursor:pointer;margin-right:6px;">Ishlash</button>' +
                (isStaff ? '<button class="ee-del-test-btn" data-tid="' + t.id + '" style="background:none;border:none;color:#ef4444;font-weight:700;cursor:pointer;">O‘chirish</button>' : '') +
              '</td>' +
            '</tr>';
          });
      h += '</tbody></table></div>';
    }

    h += '</div>';

    container.innerHTML = h;

    // Attach Event Handlers
    container.querySelectorAll('.ee-breadcrumb-item').forEach(function(b) {
      b.onclick = function() {
        currentFolderId = b.getAttribute('data-fid');
        EE.renderExplorerView(container);
      };
    });

    // PC Folder Interactions: Single Click (Select), Double Click (Open), Double Click Name (Rename)
    container.querySelectorAll('.ee-folder-card, .ee-folder-row').forEach(function(el) {
      var fid = el.getAttribute('data-fid');

      // Dragend restore opacity
      el.ondragend = function() { el.style.opacity = '1'; };

      // Single click selects card
      el.onclick = function(e) {
        if (e.target.closest('.ee-del-folder-btn, .ee-inline-rename-input')) return;
        container.querySelectorAll('.ee-folder-card, .ee-folder-row').forEach(function(o) {
          o.classList.remove('ee-selected');
          o.style.borderColor = 'rgba(255,255,255,0.1)';
          o.style.background = 'rgba(15,23,42,0.7)';
          o.style.boxShadow = '';
        });
        el.classList.add('ee-selected');
        el.style.borderColor = '#00c0ff';
        el.style.background = 'rgba(0,192,255,0.15)';
        el.style.boxShadow = '0 0 16px rgba(0,192,255,0.35)';
        selectedFolderId = fid;
      };

      // Double click opens folder
      el.ondblclick = function(e) {
        if (e.target.closest('.ee-del-folder-btn, .ee-inline-rename-input')) return;
        currentFolderId = fid;
        EE.renderExplorerView(container);
      };

      // Double click on folder name triggers inline rename
      var nameEl = el.querySelector('.ee-folder-name');
      if (nameEl) {
        nameEl.ondblclick = function(e) {
          e.stopPropagation();
          EE.startInlineRenameFolder(fid, container);
        };
      }
    });

    // Keyboard F2 support for inline rename
    var wrap = container.querySelector('.ee-explorer-wrap');
    if (wrap) {
      wrap.onkeydown = function(e) {
        if (e.key === 'F2' && selectedFolderId) {
          e.preventDefault();
          EE.startInlineRenameFolder(selectedFolderId, container);
        }
      };

      wrap.oncontextmenu = function(e) {
        if (!isStaff) return;
        if (e.target.closest('button, input, select, a, textarea, .ee-folder-card, .ee-folder-row')) return;
        e.preventDefault();
        EE.showExplorerContextMenu(e.clientX, e.clientY, container, currentFolderId);
      };
    }

    var viewBtn = container.querySelector('#eeToggleViewMode');
    if (viewBtn) {
      viewBtn.onclick = function() {
        explorerViewMode = (explorerViewMode === 'grid' ? 'list' : 'grid');
        EE.renderExplorerView(container);
      };
    }

    var searchInp = container.querySelector('#eeExplorerSearch');
    if (searchInp) {
      searchInp.oninput = function() {
        var selStart = searchInp.selectionStart;
        var selEnd = searchInp.selectionEnd;
        explorerSearchQuery = searchInp.value;
        EE.renderExplorerView(container);
        var curInp = container.querySelector('#eeExplorerSearch');
        if (curInp) {
          curInp.focus();
          try { curInp.setSelectionRange(selStart, selEnd); } catch(e) {}
        }
      };
    }

    var newFolderBtn = container.querySelector('#eeNewFolderBtn');
    if (newFolderBtn) {
      newFolderBtn.onclick = function() {
        var newFid = 'f_' + Date.now();
        var curU = getCurrentUser();
        fe.folders.push({
          id: newFid,
          name: "Yangi Papka",
          parentId: currentFolderId,
          ownerId: curU.id,
          createdAt: Date.now()
        });
        saveStore();
        EE.renderExplorerView(container);
        setTimeout(function() {
          EE.startInlineRenameFolder(newFid, container);
        }, 80);
      };
    }

    var newVisualBtn = container.querySelector('#eeNewVisualBtn');
    if (newVisualBtn) {
      newVisualBtn.onclick = function() {
        EE.openVisualTestBuilderModal(container, currentFolderId);
      };
    }

    var newTestBtn = container.querySelector('#eeNewTestBtn');
    if (newTestBtn) {
      newTestBtn.onclick = function() {
        EE.openCreateTestModal(container, currentFolderId);
      };
    }

    // Folder context menu (right click)
    container.querySelectorAll('.ee-folder-card, .ee-folder-row').forEach(function(el) {
      el.oncontextmenu = function(e) {
        if (!isStaff) return;
        e.preventDefault();
        e.stopPropagation();
        var fid = el.getAttribute('data-fid');
        EE.showFolderContextMenu(e.clientX, e.clientY, container, fid);
      };
    });

    // Delete folder
    container.querySelectorAll('.ee-del-folder-btn').forEach(function(btn) {
      btn.onclick = function(e) {
        e.stopPropagation();
        var fid = btn.getAttribute('data-fid');
        if (confirm("Ushbu papkani va uning ichidagi bog‘langan fayllarni o‘chirishni xohlaysizmi?")) {
          var S_cur = getStore();
          var delF = S_cur.deletedFolderIds || [];
          try {
            var lsDelF = JSON.parse(localStorage.getItem('ethith_deleted_folder_ids') || '[]');
            if (Array.isArray(lsDelF)) lsDelF.forEach(function(id) { if (delF.indexOf(id) === -1) delF.push(id); });
          } catch(e) {}
          if (delF.indexOf(fid) === -1) delF.push(fid);
          S_cur.deletedFolderIds = delF;
          try {
            localStorage.setItem('ethith_deleted_folder_ids', JSON.stringify(delF));
          } catch(e) {}

          fe.folders = fe.folders.filter(function(f) { return f.id !== fid; });
          if (S_cur.fileExplorer) S_cur.fileExplorer.folders = fe.folders;
          if (window.EthithApp && window.EthithApp.state && window.EthithApp.state.fileExplorer) {
            window.EthithApp.state.fileExplorer.folders = fe.folders;
          }
          fe.tests.forEach(function(t) { if (t.folderId === fid) t.folderId = 'f_root'; });

          try {
            localStorage.setItem('ethith_file_explorer', JSON.stringify(fe));
          } catch(e) {}

          saveStore();
          showToast("✓ Papka o‘chirildi");
          EE.renderExplorerView(container);
        }
      };
    });

    // Delete test
    container.querySelectorAll('.ee-del-test-btn').forEach(function(btn) {
      btn.onclick = function(e) {
        if (e) e.stopPropagation();
        var tid = btn.getAttribute('data-tid');
        if (confirm("Rostdan ham ushbu testni o‘chirmoqchimisiz?")) {
          var S_cur = getStore();
          var delT = S_cur.deletedTestIds || [];
          try {
            var lsDelT = JSON.parse(localStorage.getItem('ethith_deleted_test_ids') || '[]');
            if (Array.isArray(lsDelT)) lsDelT.forEach(function(id) { if (delT.indexOf(id) === -1) delT.push(id); });
          } catch(e) {}
          if (delT.indexOf(tid) === -1) delT.push(tid);
          S_cur.deletedTestIds = delT;
          try {
            localStorage.setItem('ethith_deleted_test_ids', JSON.stringify(delT));
          } catch(e) {}

          fe.tests = fe.tests.filter(function(t) { return t.id !== tid; });
          if (S_cur.fileExplorer) S_cur.fileExplorer.tests = fe.tests;
          if (window.EthithApp && window.EthithApp.state && window.EthithApp.state.fileExplorer) {
            window.EthithApp.state.fileExplorer.tests = fe.tests;
          }
          try {
            localStorage.setItem('ethith_file_explorer', JSON.stringify(fe));
          } catch(e) {}

          saveStore();
          showToast("✓ Test o‘chirildi");
          EE.renderExplorerView(container);
        }
      };
    });

    // Edit visual test button
    container.querySelectorAll('.ee-edit-visual-test-btn').forEach(function(btn) {
      btn.onclick = function(e) {
        e.stopPropagation();
        var tid = btn.getAttribute('data-tid');
        var tObj = fe.tests.find(function(item) { return item.id === tid; });
        if (tObj) {
          EE.openVisualTestBuilderModal(container, currentFolderId, tObj);
        }
      };
    });

    // Assign homework button
    container.querySelectorAll('.ee-assign-hw-btn').forEach(function(btn) {
      btn.onclick = function() {
        var tid = btn.getAttribute('data-tid');
        EE.openAssignHomeworkModal(tid);
      };
    });

    // Take test button
    container.querySelectorAll('.ee-take-test-btn').forEach(function(btn) {
      btn.onclick = function() {
        var tid = btn.getAttribute('data-tid');
        EE.openTakeTestModal(tid);
      };
    });
  };

  // PC-Style Drag and Drop Handlers for Folders
  EE.handleFolderDragStart = function(e, folderId) {
    e.dataTransfer.setData('text/folder-id', folderId);
    e.dataTransfer.effectAllowed = 'move';
    var el = e.currentTarget;
    setTimeout(function() { if (el) el.style.opacity = '0.35'; }, 0);
  };

  EE.handleFolderDragOver = function(e, el) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    el.style.borderColor = '#00c0ff';
    el.style.background = 'rgba(0,192,255,0.22)';
    el.style.transform = 'translateY(-3px) scale(1.03)';
    el.style.boxShadow = '0 10px 30px rgba(0,192,255,0.4)';
  };

  EE.handleFolderDragLeave = function(e, el) {
    el.style.borderColor = '';
    el.style.background = '';
    el.style.transform = '';
    el.style.boxShadow = '';
  };

  EE.handleFolderDrop = function(e, targetFolderId) {
    e.preventDefault();
    e.currentTarget.style.borderColor = '';
    e.currentTarget.style.background = '';
    e.currentTarget.style.transform = '';
    e.currentTarget.style.boxShadow = '';
    EE.handleDropItem(e, targetFolderId);
  };

  // PC-Style Inline Rename on Card
  EE.startInlineRenameFolder = function(folderId, container) {
    var S = getStore();
    var fe = S.fileExplorer || { folders: [] };
    var f = fe.folders.find(function(item) { return item.id === folderId; });
    if (!f) return;

    var nameEl = container.querySelector('.ee-folder-name[data-fid="' + folderId + '"]');
    if (!nameEl) return;

    var origName = f.name;
    nameEl.innerHTML = '<input type="text" class="ee-inline-rename-input" value="' + esc(origName) + '" style="width:96%;background:#020617;border:2px solid #00c0ff;border-radius:6px;color:#fff;padding:3px 6px;font-size:13px;font-weight:800;text-align:center;outline:none;box-shadow:0 0 14px rgba(0,192,255,0.6);" />';

    var inp = nameEl.querySelector('.ee-inline-rename-input');
    inp.focus();
    inp.select();

    var committed = false;
    function commitRename() {
      if (committed) return;
      committed = true;
      var val = inp.value.trim();
      if (val && val !== origName) {
        f.name = val;
        saveStore();
        showToast("✓ Papka nomi o‘zgartirildi: " + val);
      }
      EE.renderExplorerView(container);
    }

    inp.onkeydown = function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        commitRename();
      } else if (e.key === 'Escape') {
        committed = true;
        EE.renderExplorerView(container);
      }
    };

    inp.onblur = function() {
      commitRename();
    };
  };

  // Drag & drop test or folder into folder
  EE.handleDropItem = function(e, targetFolderId) {
    e.preventDefault();
    e.stopPropagation();
    var S = getStore();
    var folderId = e.dataTransfer.getData('text/folder-id');
    var testId = e.dataTransfer.getData('text/plain');

    if (folderId) {
      if (folderId === targetFolderId) return;
      var movingF = S.fileExplorer.folders.find(function(f) { return f.id === folderId; });
      if (!movingF) return;

      // Prevent moving folder into its own subfolder
      var check = targetFolderId;
      var isCycle = false;
      while (check && check !== 'f_root') {
        if (check === folderId) { isCycle = true; break; }
        var parentF = S.fileExplorer.folders.find(function(f) { return f.id === check; });
        check = parentF ? parentF.parentId : null;
      }
      if (isCycle) {
        alert("Papkani o‘zining ichidagi papkaga ko‘chirib bo‘lmaydi!");
        return;
      }

      movingF.parentId = targetFolderId;
      saveStore();
      showToast("✓ Papka muvaffaqiyatli ko‘chirildi!");
      var c = document.getElementById('apView');
      if (c) EE.renderExplorerView(c);
      return;
    }

    if (testId) {
      var test = (S.fileExplorer.tests || []).find(function(t) { return t.id === testId; });
      if (test) {
        test.folderId = targetFolderId;
        saveStore();
        showToast("✓ Test muvaffaqiyatli ko‘chirildi!");
        var c = document.getElementById('apView');
        if (c) EE.renderExplorerView(c);
      }
    }
  };
  EE.handleDropTest = EE.handleDropItem;

  // Folder Context Menu
  EE.showFolderContextMenu = function(x, y, container, folderId) {
    var old = document.getElementById('eeContextMenu');
    if (old) old.remove();

    var S = getStore();
    var fe = S.fileExplorer || { folders: [] };
    var f = fe.folders.find(function(item) { return item.id === folderId; });
    var folderName = f ? f.name : 'Papka';

    var menu = document.createElement('div');
    menu.id = 'eeContextMenu';
    menu.style.cssText = 'position:fixed;top:' + y + 'px;left:' + x + 'px;z-index:2147483647;background:rgba(15,23,42,0.96);backdrop-filter:blur(16px);border:1.5px solid #00c0ff;border-radius:14px;padding:6px;min-width:240px;box-shadow:0 16px 40px rgba(0,0,0,0.7);';

    menu.innerHTML = '' +
      '<div style="padding:6px 10px;font-size:11px;font-weight:900;color:#64748b;text-transform:uppercase;letter-spacing:0.05em;border-bottom:1px solid rgba(255,255,255,0.06);margin-bottom:4px;">📁 ' + esc(folderName) + '</div>' +
      '<div class="ee-ctx-item" id="eeCtxOpenFolder" style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;color:#f1f5f9;font-size:13px;font-weight:700;cursor:pointer;">' +
        '<span style="font-size:16px;">📂</span> <span>Papkani Ochish</span>' +
      '</div>' +
      '<div class="ee-ctx-item" id="eeCtxRenameFolder" style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;color:#38bdf8;font-size:13px;font-weight:800;cursor:pointer;">' +
        '<span style="font-size:16px;">✏️</span> <span>Nomini O‘zgartirish (F2)</span>' +
      '</div>' +
      '<div class="ee-ctx-item" id="eeCtxMoveFolder" style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;color:#f1f5f9;font-size:13px;font-weight:700;cursor:pointer;">' +
        '<span style="font-size:16px;">📦</span> <span>Boshqa Papkaga Ko‘chirish...</span>' +
      '</div>' +
      '<div style="height:1px;background:rgba(255,255,255,0.06);margin:4px 0;"></div>' +
      '<div class="ee-ctx-item" id="eeCtxDelFolder" style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;color:#ef4444;font-size:13px;font-weight:700;cursor:pointer;">' +
        '<span style="font-size:16px;">🗑</span> <span>Papkani O‘chirish</span>' +
      '</div>';

    document.body.appendChild(menu);

    var close = function() { if (menu) menu.remove(); document.removeEventListener('click', close); };
    setTimeout(function() { document.addEventListener('click', close); }, 20);

    menu.querySelector('#eeCtxOpenFolder').onclick = function() {
      currentFolderId = folderId;
      EE.renderExplorerView(container);
    };

    menu.querySelector('#eeCtxRenameFolder').onclick = function() {
      EE.startInlineRenameFolder(folderId, container);
    };

    menu.querySelector('#eeCtxMoveFolder').onclick = function() {
      EE.openMoveFolderModal(folderId, container);
    };

    menu.querySelector('#eeCtxDelFolder').onclick = function() {
      if (confirm("Ushbu papkani o‘chirishni xohlaysizmi?")) {
        var S_cur = getStore();
        var delF = S_cur.deletedFolderIds || [];
        try {
          var lsDelF = JSON.parse(localStorage.getItem('ethith_deleted_folder_ids') || '[]');
          if (Array.isArray(lsDelF)) lsDelF.forEach(function(id) { if (delF.indexOf(id) === -1) delF.push(id); });
        } catch(e) {}
        if (delF.indexOf(folderId) === -1) delF.push(folderId);
        S_cur.deletedFolderIds = delF;
        try {
          localStorage.setItem('ethith_deleted_folder_ids', JSON.stringify(delF));
        } catch(e) {}

        fe.folders = fe.folders.filter(function(item) { return item.id !== folderId; });
        if (S_cur.fileExplorer) S_cur.fileExplorer.folders = fe.folders;
        if (window.EthithApp && window.EthithApp.state && window.EthithApp.state.fileExplorer) {
          window.EthithApp.state.fileExplorer.folders = fe.folders;
        }
        fe.tests.forEach(function(t) { if (t.folderId === folderId) t.folderId = 'f_root'; });

        try {
          localStorage.setItem('ethith_file_explorer', JSON.stringify(fe));
        } catch(e) {}

        saveStore();
        showToast("✓ Papka o‘chirildi");
        EE.renderExplorerView(container);
      }
    };
  };

  EE.openMoveFolderModal = function(folderId, container) {
    var modalRoot = document.getElementById('eaGlobalModalRoot') || document.body;
    var S = getStore();
    var fe = S.fileExplorer || { folders: [] };
    var currentF = fe.folders.find(function(f) { return f.id === folderId; });
    if (!currentF) return;

    function isDescendant(checkId, ancestorId) {
      var cur = checkId;
      while (cur && cur !== 'f_root') {
        if (cur === ancestorId) return true;
        var p = fe.folders.find(function(item) { return item.id === cur; });
        cur = p ? p.parentId : null;
      }
      return false;
    }

    var validTargets = [{ id: 'f_root', name: '🏠 Asosiy Bo‘lim (Bosh sahifa)' }];
    fe.folders.forEach(function(f) {
      if (f.id !== folderId && !isDescendant(f.id, folderId)) {
        validTargets.push(f);
      }
    });

    var m = document.createElement('div');
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(10px);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;';
    var h = '<div style="background:#0f172a;border:1.5px solid #00c0ff;border-radius:18px;max-width:440px;width:100%;padding:22px;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,0.8);">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">' +
        '<h3 style="margin:0;font-size:16px;font-weight:900;color:#00c0ff;">📦 Papkani Ko‘chirish: ' + esc(currentF.name) + '</h3>' +
        '<button id="eeCloseMoveF" style="background:none;border:none;color:#94a3b8;font-size:20px;cursor:pointer;">✕</button>' +
      '</div>' +
      '<p style="font-size:12.5px;color:#94a3b8;margin:0 0 14px;">Qaysi manzil papkasiga ko‘chirmoqchisiz?</p>' +
      '<div style="display:flex;flex-direction:column;gap:8px;max-height:280px;overflow-y:auto;margin-bottom:16px;">';

    validTargets.forEach(function(target) {
      var isCurrentParent = (currentF.parentId === target.id) || (!currentF.parentId && target.id === 'f_root');
      h += '<button class="ee-target-folder-btn" data-tid="' + target.id + '" style="display:flex;align-items:center;gap:10px;background:' + (isCurrentParent ? 'rgba(56,189,248,0.15)' : 'rgba(30,41,59,0.7)') + ';border:1px solid ' + (isCurrentParent ? '#38bdf8' : 'rgba(255,255,255,0.08)') + ';padding:11px 14px;border-radius:10px;color:#f8fafc;font-weight:700;font-size:13px;cursor:pointer;text-align:left;transition:all 0.15s ease;">' +
        '<span style="font-size:18px;">' + (target.id === 'f_root' ? '🏠' : '📁') + '</span> ' +
        '<span>' + esc(target.name) + '</span>' +
        (isCurrentParent ? '<span style="margin-left:auto;font-size:11px;color:#38bdf8;font-weight:900;">Hozirgi joyi</span>' : '') +
      '</button>';
    });

    h += '</div>' +
      '<div style="display:flex;justify-content:flex-end;">' +
        '<button id="eeCancelMoveF" style="background:rgba(255,255,255,0.08);border:none;color:#cbd5e1;padding:8px 16px;border-radius:8px;font-weight:700;cursor:pointer;">Bekor qilish</button>' +
      '</div>' +
    '</div>';

    m.innerHTML = h;
    modalRoot.appendChild(m);

    var close = function() { m.remove(); };
    m.querySelector('#eeCloseMoveF').onclick = close;
    m.querySelector('#eeCancelMoveF').onclick = close;

    m.querySelectorAll('.ee-target-folder-btn').forEach(function(btn) {
      btn.onclick = function() {
        var tid = btn.getAttribute('data-tid');
        currentF.parentId = tid;
        saveStore();
        close();
        showToast("✓ Papka muvaffaqiyatli ko‘chirildi!");
        if (container) EE.renderExplorerView(container);
      };
    });
  };

  // ============================================================================
  // RIGHT-CLICK CONTEXT MENU (Sichqonchaning o'ng tugmasi)
  // ============================================================================
  EE.showExplorerContextMenu = function(x, y, container, folderId) {
    var old = document.getElementById('eeContextMenu');
    if (old) old.remove();

    var menu = document.createElement('div');
    menu.id = 'eeContextMenu';
    menu.style.cssText = 'position:fixed;top:' + y + 'px;left:' + x + 'px;z-index:2147483647;background:rgba(15,23,42,0.96);backdrop-filter:blur(16px);border:1px solid rgba(56,189,248,0.35);border-radius:14px;padding:6px;min-width:230px;box-shadow:0 16px 40px rgba(0,0,0,0.65);';

    menu.innerHTML = '' +
      '<div style="padding:6px 10px;font-size:11px;font-weight:900;color:#64748b;text-transform:uppercase;letter-spacing:0.05em;border-bottom:1px solid rgba(255,255,255,0.06);margin-bottom:4px;">Qo‘shimcha Testlar Menyusi</div>' +
      '<div class="ee-ctx-item" id="eeCtxNewFolder" style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;color:#f1f5f9;font-size:13px;font-weight:700;cursor:pointer;">' +
        '<span style="font-size:16px;">📁</span> <span>Yangi Papka Ochish</span>' +
      '</div>' +
      '<div class="ee-ctx-item" id="eeCtxNewVisual" style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;color:#38bdf8;font-size:13px;font-weight:800;cursor:pointer;">' +
        '<span style="font-size:16px;">🎨</span> <span>Interaktiv Rasm/PDF Test</span>' +
      '</div>' +
      '<div class="ee-ctx-item" id="eeCtxNewTest" style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;color:#f1f5f9;font-size:13px;font-weight:700;cursor:pointer;">' +
        '<span style="font-size:16px;">📝</span> <span>Standart Test Yaratish</span>' +
      '</div>' +
      '<div style="height:1px;background:rgba(255,255,255,0.06);margin:4px 0;"></div>' +
      '<div class="ee-ctx-item" id="eeCtxRefresh" style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;color:#94a3b8;font-size:12.5px;font-weight:700;cursor:pointer;">' +
        '<span style="font-size:15px;">🔄</span> <span>Sahifani Yangilash</span>' +
      '</div>';

    document.body.appendChild(menu);

    var rect = menu.getBoundingClientRect();
    if (rect.right > window.innerWidth - 10) menu.style.left = (window.innerWidth - rect.width - 12) + 'px';
    if (rect.bottom > window.innerHeight - 10) menu.style.top = (window.innerHeight - rect.height - 12) + 'px';

    menu.querySelectorAll('.ee-ctx-item').forEach(function(it) {
      it.onmouseenter = function() { it.style.background = 'rgba(56,189,248,0.18)'; };
      it.onmouseleave = function() { it.style.background = 'transparent'; };
    });

    var close = function() { if (menu && menu.parentNode) menu.remove(); };

    menu.querySelector('#eeCtxNewFolder').onclick = function() {
      close();
      var n = prompt("Yangi papka nomini kiriting:", "Yangi Papka");
      if (n && n.trim()) {
        var S = getStore();
        var curU = getCurrentUser();
        S.fileExplorer.folders.push({
          id: 'f_' + Date.now(),
          name: n.trim(),
          parentId: folderId,
          ownerId: curU.id,
          createdAt: Date.now()
        });
        saveStore();
        showToast("Papka yaratildi");
        EE.renderExplorerView(container);
      }
    };

    menu.querySelector('#eeCtxNewVisual').onclick = function() {
      close();
      EE.openVisualTestBuilderModal(container, folderId);
    };

    menu.querySelector('#eeCtxNewTest').onclick = function() {
      close();
      EE.openCreateTestModal(container, folderId);
    };

    menu.querySelector('#eeCtxRefresh').onclick = function() {
      close();
      EE.renderExplorerView(container);
    };

    setTimeout(function() {
      var onDocClick = function(e) {
        if (!menu.contains(e.target)) {
          close();
          document.removeEventListener('click', onDocClick);
        }
      };
      document.addEventListener('click', onDocClick);
    }, 10);
  };

  // ============================================================================
  // VISUAL OVERLAY INTERACTIVE TEST BUILDER (Rasm / PDF ustida shaffof tahrirlash)
  // ============================================================================
  EE.openVisualTestBuilderModal = function(container, folderId, prefillTest, curriculumContext) {
    var modalRoot = document.getElementById('eaGlobalModalRoot') || document.body;
    var randCode = (prefillTest && prefillTest.id) ? prefillTest.id : ('TST-' + Math.random().toString(36).substring(2, 6).toUpperCase() + Math.floor(Math.random() * 9 + 1));

    var m = document.createElement('div');
    m.id = 'eeVisualBuilderOverlay';
    m.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;background:#070b14;z-index:2147483640;display:flex;flex-direction:column;overflow:hidden;margin:0;padding:0;box-sizing:border-box;color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;';

    // Array of pages: [ { pageNum: 1, imageUrl: '...', elements: [] }, ... ]
    var pagesData = (prefillTest && prefillTest.pages && prefillTest.pages.length > 0) ?
      JSON.parse(JSON.stringify(prefillTest.pages)) :
      ((prefillTest && prefillTest.imageUrl) ? [{ pageNum: 1, imageUrl: prefillTest.imageUrl, elements: prefillTest.elements || [] }] : []);

    var currentWidthPx = Math.min(1000, Math.max(760, Math.floor((window.innerWidth || 1000) * 0.94)));
    var activeTool = 'draw'; // 'draw' | 'lasso'
    var selectedPinKeys = new Set(); // set of "pIndex_elIndex"
    var uploadedAudio = (prefillTest && prefillTest.audioUrl) ?
      { url: prefillTest.audioUrl, name: prefillTest.audioName || 'audio.mp3', size: 0, limit: prefillTest.audioLimit || 2 } :
      null;

    var prefillTitle = (curriculumContext && curriculumContext.title) || (prefillTest ? prefillTest.title : '');
    var prefillAttempts = (prefillTest && prefillTest.maxAttempts) || 1;

    m.innerHTML = '' +
      // Topbar
      '<div style="height:64px;padding:0 16px;background:#0f172a;border-bottom:1px solid rgba(56,189,248,0.25);display:flex;align-items:center;justify-content:space-between;gap:10px;box-shadow:0 4px 20px rgba(0,0,0,0.5);flex-shrink:0;z-index:50;flex-wrap:wrap;">' +
        '<div style="display:flex;align-items:center;gap:10px;max-width:380px;flex:1;">' +
          '<div style="font-size:22px;line-height:1;">🎨</div>' +
          '<input type="text" id="eeVisualTitle" placeholder="Test Nomi (masalan: Unit 1 Test B2)" value="' + esc(prefillTitle) + '" style="width:100%;padding:7px 12px;background:#1e293b;border:1.5px solid rgba(56,189,248,0.3);border-radius:10px;color:#fff;font-weight:800;font-size:13px;outline:none;" />' +
          (curriculumContext ? '<span style="background:rgba(56,189,248,0.18);border:1px solid #38bdf8;padding:4px 8px;border-radius:8px;font-size:10.5px;font-weight:900;color:#38bdf8;white-space:nowrap;">Oxford</span>' : '') +
          '<div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">' +
            '<span style="font-size:11px;color:#94a3b8;font-weight:700;">Urinish:</span>' +
            '<input type="number" id="eeVisualAttempts" min="1" max="50" value="' + prefillAttempts + '" style="width:46px;padding:5px;background:#1e293b;border:1px solid rgba(255,255,255,0.15);border-radius:8px;color:#fff;font-weight:900;font-size:12px;text-align:center;outline:none;" title="O‘quvchi necha marta ishlay oladi" />' +
          '</div>' +
        '</div>' +

        // Center Tools & Audio
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          // Tool Toggle: Draw vs Lasso Selection
          '<div style="display:flex;align-items:center;gap:2px;background:#1e293b;padding:3px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);">' +
            '<button id="eeToolDrawBtn" style="background:#0284c7;border:none;color:#fff;padding:5px 10px;border-radius:7px;font-size:11.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:4px;" title="Katakcha chizish rejimi">✏️ Chizish</button>' +
            '<button id="eeToolLassoBtn" style="background:transparent;border:none;color:#94a3b8;padding:5px 10px;border-radius:7px;font-size:11.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:4px;" title="Sichqoncha bilan to‘rtburchak tortib belgilash (Lasso)">📐 Lasso Tanlash</button>' +
          '</div>' +

          // Audio Upload (Max 25MB)
          '<label id="eeAudioUploadBtn" style="background:linear-gradient(135deg,rgba(168,85,247,0.2),rgba(147,51,234,0.2));color:#c084fc;border:1.5px solid #a855f7;padding:6px 12px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 0 10px rgba(168,85,247,0.2);" title="Maksimal 25 MB audio fayl">' +
            '🎧 Listening Yuklash (Maks 25MB) <input type="file" id="eeAudioFileInput" accept="audio/*" style="display:none;" />' +
          '</label>' +

          // Audio Limit (Necha marta eshita oladi)
          '<div style="display:flex;align-items:center;gap:4px;background:#1e293b;padding:4px 8px;border-radius:10px;border:1px solid rgba(168,85,247,0.4);" title="O‘quvchi ushbu audioni necha marta eshita olishini belgilash">' +
            '<span style="font-size:11px;color:#c084fc;font-weight:800;">Limit:</span>' +
            '<input type="number" id="eeAudioLimitInp" min="1" max="10" value="2" style="width:42px;padding:3px;background:#0f172a;border:1px solid rgba(168,85,247,0.5);border-radius:6px;color:#fff;font-weight:900;font-size:12px;text-align:center;outline:none;" />' +
            '<span style="font-size:10.5px;color:#94a3b8;">marta</span>' +
          '</div>' +

          // Audio status pill
          '<div id="eeAudioStatusPill" style="display:none;align-items:center;gap:6px;background:rgba(16,185,129,0.18);border:1px solid #10b981;color:#10b981;padding:4px 10px;border-radius:8px;font-size:11.5px;font-weight:800;">' +
            '<span id="eeAudioStatusText">Audio yuklandi</span>' +
            '<button id="eeRemoveAudioBtn" style="background:none;border:none;color:#ef4444;font-size:14px;cursor:pointer;line-height:1;font-weight:900;" title="Audioni o‘chirish">✕</button>' +
          '</div>' +

          '<label style="background:linear-gradient(135deg,rgba(56,189,248,0.2),rgba(37,99,235,0.2));color:#38bdf8;border:1.5px solid #38bdf8;padding:6px 12px;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">' +
            '📁 PDF / Rasm Yuklash <input type="file" id="eeVisualFileInput" accept="image/*,application/pdf,.pdf" style="display:none;" />' +
          '</label>' +
          '<button id="eeAddNewPinBtn" style="background:linear-gradient(135deg,#38bdf8,#0284c7);color:#fff;border:none;padding:6px 14px;border-radius:10px;font-size:12px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px rgba(2,132,199,0.4);" title="Yangi katakcha qo‘shish"><span>➕</span> Yangi Katakcha</button>' +

          // Zoom Controls
          '<div style="display:flex;align-items:center;gap:3px;background:#1e293b;padding:3px 6px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);">' +
            '<button id="eeZoomOutBtn" style="background:#334155;border:none;color:#cbd5e1;padding:4px 8px;border-radius:6px;font-size:11.5px;font-weight:900;cursor:pointer;">🔍−</button>' +
            '<button id="eeZoom100Btn" style="background:none;border:none;color:#38bdf8;padding:4px 6px;font-size:11px;font-weight:800;cursor:pointer;">100%</button>' +
            '<button id="eeZoomInBtn" style="background:#334155;border:none;color:#cbd5e1;padding:4px 8px;border-radius:6px;font-size:11.5px;font-weight:900;cursor:pointer;">🔍+</button>' +
            '<button id="eeFitWidthBtn" style="background:rgba(56,189,248,0.15);border:1px solid rgba(56,189,248,0.3);color:#38bdf8;padding:4px 8px;border-radius:6px;font-size:11px;font-weight:800;cursor:pointer;">↔️ Moslash</button>' +
          '</div>' +
        '</div>' +

        // Right Action Buttons
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<button id="eeDelSelectedBtn" style="display:none;background:rgba(239,68,68,0.2);border:1px solid #ef4444;color:#ef4444;padding:7px 12px;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;">🗑️ Tanlanganlarni o‘chirish (0)</button>' +
          '<div id="eeVisualCounter" style="font-size:12px;font-weight:800;color:#10b981;background:rgba(16,185,129,0.12);padding:5px 10px;border-radius:8px;border:1px solid rgba(16,185,129,0.25);">0 ta katakcha</div>' +
          '<button id="eeSaveVisualBtn" style="background:linear-gradient(135deg,#0284c7,#2563eb);border:none;color:#fff;padding:8px 20px;border-radius:10px;font-weight:900;font-size:13px;cursor:pointer;box-shadow:0 4px 18px rgba(2,132,199,0.5);">💾 Testni Saqlash</button>' +
          '<button id="eeCloseVisualModal" style="background:rgba(255,255,255,0.08);border:none;color:#94a3b8;font-size:18px;font-weight:900;cursor:pointer;padding:6px 10px;border-radius:10px;">✕</button>' +
        '</div>' +
      '</div>' +

      // Continuous Multi-Page Workspace
      '<div id="eeVisualWorkspace" style="flex:1;overflow-y:scroll;overflow-x:auto;padding:24px 20px 140px 20px;display:flex;flex-direction:column;align-items:center;background:#070b14;position:relative;">' +
        '<div id="eePagesStreamWrap" style="display:flex;flex-direction:column;align-items:center;gap:32px;width:100%;"></div>' +
        '<div style="margin-top:20px;font-size:12.5px;color:#94a3b8;text-align:center;">' +
          '💡 <b>Katakcha Chizish:</b> Sichqoncha chap tugmasini bosib to‘rtburchak chizing. | <b>Lasso Tanlash:</b> Yuqoridagi "Lasso Tanlash"ni bosing yoki <b>Shift</b> / <b>O‘ng tugma</b> bilan tortib bir nechta katakchani birga belgilang va baravar suring!' +
        '</div>' +
      '</div>';

    modalRoot.appendChild(m);

    var streamWrap = m.querySelector('#eePagesStreamWrap');
    var fileInp = m.querySelector('#eeVisualFileInput');
    var counterEl = m.querySelector('#eeVisualCounter');
    var delSelectedBtn = m.querySelector('#eeDelSelectedBtn');
    var toolDrawBtn = m.querySelector('#eeToolDrawBtn');
    var toolLassoBtn = m.querySelector('#eeToolLassoBtn');
    var audioInp = m.querySelector('#eeAudioFileInput');
    var audioLimitInp = m.querySelector('#eeAudioLimitInp');
    var audioStatusPill = m.querySelector('#eeAudioStatusPill');
    var audioStatusText = m.querySelector('#eeAudioStatusText');
    var removeAudioBtn = m.querySelector('#eeRemoveAudioBtn');

    // Tool toggle logic
    function setTool(t) {
      activeTool = t;
      if (t === 'draw') {
        toolDrawBtn.style.background = '#0284c7';
        toolDrawBtn.style.color = '#fff';
        toolLassoBtn.style.background = 'transparent';
        toolLassoBtn.style.color = '#94a3b8';
      } else {
        toolLassoBtn.style.background = '#0284c7';
        toolLassoBtn.style.color = '#fff';
        toolDrawBtn.style.background = 'transparent';
        toolDrawBtn.style.color = '#94a3b8';
      }
    }
    var addNewPinBtn = m.querySelector('#eeAddNewPinBtn');
    if (addNewPinBtn) {
      addNewPinBtn.onclick = function() {
        var pIdx = 0;
        var p = pagesData[pIdx] || pagesData[0];
        var ov = streamWrap.querySelector('.ee-page-overlay[data-page-idx="' + pIdx + '"]');
        var newEl = {
          id: 'inp_' + Date.now() + '_' + Math.floor(Math.random() * 999),
          type: 'fill',
          top: 25,
          left: 25,
          width: 14,
          height: 3.5,
          correct: '',
          label: '' + ((p.elements || []).length + 1)
        };
        openKatakchaModal(true, newEl, null, p, ov, pIdx);
      };
    }

    toolDrawBtn.onclick = function() { setTool('draw'); };
    toolLassoBtn.onclick = function() { setTool('lasso'); };

    // Audio Upload Handler (Strict max 25MB validation)
    audioInp.onchange = function(e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var maxBytes = 25 * 1024 * 1024; // 25 MB
      if (f.size > maxBytes) {
        alert("⚠️ Audio fayl hajmi 25 MB dan oshmasligi kerak! \nSiz yuklamoqchi bo‘lgan fayl: " + (f.size / (1024 * 1024)).toFixed(1) + " MB.");
        audioInp.value = '';
        return;
      }
      var r = new FileReader();
      r.onload = function(ev) {
        uploadedAudio = {
          url: ev.target.result,
          name: f.name,
          size: f.size,
          limit: parseInt(audioLimitInp.value, 10) || 2
        };
        audioStatusText.textContent = "🎧 " + f.name.substring(0, 16) + "... (" + (f.size / (1024*1024)).toFixed(1) + "MB) ✓";
        audioStatusPill.style.display = 'inline-flex';
        showToast("✓ Listening audio yuklandi (Maks 25MB qabul qilindi)");
      };
      r.readAsDataURL(f);
    };

    removeAudioBtn.onclick = function() {
      uploadedAudio = null;
      audioInp.value = '';
      audioStatusPill.style.display = 'none';
      showToast("Audio o‘chirildi");
    };

    function updateSelectionVisuals() {
      m.querySelectorAll('.ee-visual-pin').forEach(function(pin) {
        var key = pin.getAttribute('data-pin-key');
        if (key && selectedPinKeys.has(key)) {
          pin.style.outline = '3px solid #38bdf8';
          pin.style.boxShadow = '0 0 16px rgba(56,189,248,0.95), inset 0 0 10px rgba(56,189,248,0.5)';
          pin.style.background = 'rgba(56,189,248,0.35)';
        } else {
          pin.style.outline = 'none';
          pin.style.boxShadow = '0 0 10px rgba(0,192,255,0.45)';
          pin.style.background = 'rgba(0,192,255,0.22)';
        }
      });
      if (selectedPinKeys.size > 0) {
        delSelectedBtn.style.display = 'inline-block';
        delSelectedBtn.textContent = '🗑️ Tanlanganlarni o‘chirish (' + selectedPinKeys.size + ')';
      } else {
        delSelectedBtn.style.display = 'none';
      }
    }

    delSelectedBtn.onclick = function() {
      if (selectedPinKeys.size === 0) return;
      if (confirm(selectedPinKeys.size + " ta tanlangan katakchani o‘chirishni tasdiqlaysizmi?")) {
        pagesData.forEach(function(p, pIdx) {
          p.elements = (p.elements || []).filter(function(el, elIdx) {
            var k = pIdx + '_' + elIdx;
            return !selectedPinKeys.has(k);
          });
        });
        selectedPinKeys.clear();
        renderAllPages();
        updateCounter();
        showToast("Tanlangan katakchalar o‘chirildi");
      }
    };

    function getTotalElementsCount() {
      var total = 0;
      pagesData.forEach(function(p) { total += (p.elements || []).length; });
      return total;
    }

    function updateCounter() {
      counterEl.textContent = getTotalElementsCount() + " ta katakcha";
    }

    function applyWrapWidth(w) {
      currentWidthPx = Math.max(650, Math.min(2200, w));
      streamWrap.querySelectorAll('.ee-page-box').forEach(function(box) {
        box.style.width = currentWidthPx + 'px';
      });
    }

    m.querySelector('#eeZoomInBtn').onclick = function() { applyWrapWidth(currentWidthPx + 150); };
    m.querySelector('#eeZoomOutBtn').onclick = function() { applyWrapWidth(currentWidthPx - 150); };
    m.querySelector('#eeZoom100Btn').onclick = function() { applyWrapWidth(1000); };
    m.querySelector('#eeFitWidthBtn').onclick = function() {
      var wsW = m.querySelector('#eeVisualWorkspace').clientWidth;
      applyWrapWidth(Math.floor(wsW * 0.94));
    };

    function renderAllPages() {
      streamWrap.innerHTML = '';
      if (pagesData.length === 0) {
        var emptyZone = document.createElement('div');
        emptyZone.id = 'eeVisualEmptyDropzone';
        emptyZone.style.cssText = 'max-width:740px;width:100%;margin:40px auto;border:2.5px dashed rgba(56,189,248,0.45);border-radius:20px;background:rgba(15,23,42,0.75);padding:50px 30px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:16px;box-shadow:0 16px 50px rgba(0,0,0,0.6);';
        emptyZone.innerHTML = '<div style="font-size:52px;line-height:1;filter:drop-shadow(0 4px 12px rgba(56,189,248,0.4));">📑</div>' +
          '<h3 style="margin:0;font-size:20px;font-weight:900;color:#f8fafc;">PDF yoki Rasm test varag‘ini yuklang</h3>' +
          '<p style="margin:0;font-size:13.5px;color:#94a3b8;max-width:480px;line-height:1.5;">Navigate oraliq testi, progress test yoki o‘zingizning maxsus listening/reading varag‘ingizni (PDF yoki rasm) yuklang. Barcha sahifalar to‘liq ekranga chiqadi.</p>' +
          '<label style="background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;padding:12px 28px;border-radius:12px;font-weight:900;font-size:13.5px;cursor:pointer;display:inline-flex;align-items:center;gap:8px;box-shadow:0 6px 20px rgba(2,132,199,0.4);margin-top:6px;">' +
            '📁 PDF / Rasm Tanlash <input type="file" class="ee-drop-file-inp" accept="image/*,application/pdf,.pdf" style="display:none;" />' +
          '</label>';
        streamWrap.appendChild(emptyZone);
        var dropInp = emptyZone.querySelector('.ee-drop-file-inp');
        if (dropInp) {
          dropInp.onchange = function(e) { handleFileSelect(e.target.files && e.target.files[0]); };
        }
        return;
      }
      pagesData.forEach(function(p, pIdx) {
        var pageBox = document.createElement('div');
        pageBox.className = 'ee-page-box';
        pageBox.setAttribute('data-page-idx', pIdx);
        pageBox.style.cssText = 'position:relative;width:' + currentWidthPx + 'px;background:#ffffff;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,0.7);overflow:hidden;border:1px solid rgba(255,255,255,0.15);user-select:none;';

        var pageHead = document.createElement('div');
        pageHead.style.cssText = 'background:#1e293b;padding:8px 16px;border-bottom:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:space-between;color:#94a3b8;font-size:12px;font-weight:800;';
        pageHead.innerHTML = '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span style="background:#0284c7;color:#fff;padding:2px 8px;border-radius:6px;">Sahifa ' + p.pageNum + '</span>' +
            '<span class="ee-page-subcounter">' + (p.elements || []).length + ' ta topshiriq</span>' +
          '</div>' +
          (pagesData.length > 1 ? '<button class="ee-del-page-btn" data-idx="' + pIdx + '" style="background:rgba(239,68,68,0.15);border:1px solid rgba(239,68,68,0.4);color:#ef4444;padding:3px 8px;border-radius:6px;font-size:11px;font-weight:800;cursor:pointer;">Sahifani o‘chirish</button>' : '');

        var pageBody = document.createElement('div');
        pageBody.style.cssText = 'position:relative;width:100%;line-height:0;';

        var img = document.createElement('img');
        img.src = p.imageUrl;
        img.style.cssText = 'width:100%;display:block;pointer-events:none;';

        var overlay = document.createElement('div');
        overlay.className = 'ee-page-overlay';
        overlay.setAttribute('data-page-idx', pIdx);
        overlay.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:crosshair;touch-action:none;line-height:normal;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;';

        // Marquee selection rectangle element
        var marqueeBox = document.createElement('div');
        marqueeBox.className = 'ee-marquee-box';
        marqueeBox.style.cssText = 'position:absolute;display:none;border:2px solid #38bdf8;background:rgba(56,189,248,0.25);box-shadow:0 0 16px rgba(56,189,248,0.5);pointer-events:none;z-index:100;border-radius:4px;';
        overlay.appendChild(marqueeBox);

        // Drawing creation rectangle element
        var drawBox = document.createElement('div');
        drawBox.className = 'ee-draw-box';
        drawBox.style.cssText = 'position:absolute;display:none;border:2px dashed #00c0ff;background:rgba(0,192,255,0.25);box-shadow:0 0 16px rgba(0,192,255,0.5);pointer-events:none;z-index:90;border-radius:4px;';
        overlay.appendChild(drawBox);

        pageBody.appendChild(img);
        pageBody.appendChild(overlay);
        pageBox.appendChild(pageHead);
        pageBox.appendChild(pageBody);
        streamWrap.appendChild(pageBox);

        renderPagePins(overlay, p, pIdx);
        attachPageOverlayEvents(overlay, p, pIdx, marqueeBox, drawBox);
      });

      streamWrap.querySelectorAll('.ee-del-page-btn').forEach(function(btn) {
        btn.onclick = function() {
          var idx = parseInt(btn.getAttribute('data-idx'), 10);
          if (confirm((idx + 1) + "-sahifani o‘chirmoqchimisiz?")) {
            pagesData.splice(idx, 1);
            pagesData.forEach(function(pg, i) { pg.pageNum = i + 1; });
            selectedPinKeys.clear();
            renderAllPages();
            updateCounter();
          }
        };
      });

      updateSelectionVisuals();
    }

    function renderPagePins(overlay, p, pIdx) {
      overlay.querySelectorAll('.ee-visual-pin').forEach(function(el) { el.remove(); });
      (p.elements || []).forEach(function(el, idx) {
        var pinKey = pIdx + '_' + idx;
        var pin = document.createElement('div');
        pin.className = 'ee-visual-pin';
        pin.setAttribute('data-pin-key', pinKey);
        pin.setAttribute('data-idx', idx);

        var curType = el.type || 'fill';
        var labelStr = el.label ? String(el.label) : String(idx + 1);
        var correctStr = el.correct !== undefined ? String(el.correct) : '';
        var isChooseCorrect = (el.correct === true || el.correct === 'true' || el.correct === '1');

        // Styles and colors matching Oxford Navigate Workbook authentic teacher view
        var boxBg = 'rgba(16, 185, 129, 0.18)';
        var boxBorder = '1.5px solid #10b981';
        var innerContent = '';

        if (curType === 'choose') {
          if (isChooseCorrect) {
            boxBg = 'rgba(16, 185, 129, 0.16)';
            boxBorder = '2px solid #10b981';
            innerContent = '<span style="background:#10b981;color:#ffffff;font-size:11px;font-weight:900;padding:2px 7px;border-radius:4px;flex-shrink:0;line-height:1.2;">✓ ' + esc(labelStr) + '</span>';
          } else {
            boxBg = 'rgba(239, 68, 68, 0.12)';
            boxBorder = '2px dashed rgba(239, 68, 68, 0.55)';
            innerContent = '<span style="background:#ef4444;color:#ffffff;font-size:11px;font-weight:900;padding:2px 7px;border-radius:4px;flex-shrink:0;line-height:1.2;">✕ ' + esc(labelStr) + '</span>';
          }
          if (correctStr && correctStr !== 'true' && correctStr !== 'false' && correctStr !== '1' && correctStr !== '0') {
            innerContent += '<span style="margin-left:6px;font-size:13.5px;font-weight:800;color:' + (isChooseCorrect ? '#065f46' : '#991b1b') + ';line-height:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(correctStr) + '</span>';
          }
        } else if (curType === 'select') {
          boxBg = 'rgba(2, 132, 199, 0.18)';
          boxBorder = '1.5px solid #0284c7';
          innerContent = '<span style="background:#0284c7;color:#ffffff;font-size:11px;font-weight:900;padding:2px 6px;border-radius:4px;flex-shrink:0;margin-right:6px;line-height:1.2;">' + esc(labelStr) + '</span><span style="font-size:13.5px;font-weight:800;color:#0284c7;line-height:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(correctStr || (Array.isArray(el.options) ? el.options.join('/') : 'Select')) + ' ▾</span>';
        } else if (curType === 'cross') {
          boxBg = 'rgba(239, 68, 68, 0.16)';
          boxBorder = '1.5px solid #ef4444';
          innerContent = '<span style="background:#ef4444;color:#ffffff;font-size:11px;font-weight:900;padding:2px 6px;border-radius:4px;flex-shrink:0;margin-right:6px;line-height:1.2;">' + esc(labelStr) + '</span><span style="font-size:13.5px;font-weight:800;color:#ef4444;text-decoration:line-through;line-height:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(correctStr || 'O‘chirish') + '</span>';
        } else if (curType === 'match') {
          boxBg = 'rgba(16, 185, 129, 0.18)';
          boxBorder = '1.5px solid #10b981';
          innerContent = '<span style="background:#10b981;color:#ffffff;font-size:11px;font-weight:900;padding:2px 6px;border-radius:4px;flex-shrink:0;margin-right:6px;line-height:1.2;">' + esc(labelStr) + '</span><span style="font-size:13.5px;font-weight:900;color:#047857;line-height:normal;">' + esc(correctStr.toUpperCase() || '?') + '</span>';
        } else if (curType === 'insert') {
          boxBg = 'rgba(168, 85, 247, 0.18)';
          boxBorder = '1.5px solid #a855f7';
          innerContent = '<span style="background:#a855f7;color:#ffffff;font-size:11px;font-weight:900;padding:2px 6px;border-radius:4px;flex-shrink:0;margin-right:6px;line-height:1.2;">' + esc(labelStr) + '</span><span style="font-size:13.5px;font-weight:800;color:#7e22ce;line-height:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(correctStr || '^') + '</span>';
        } else {
          // Fill (standard blank line)
          boxBg = 'rgba(16, 185, 129, 0.18)';
          boxBorder = '1.5px solid #10b981';
          innerContent = '<span style="background:#10b981;color:#ffffff;font-size:11px;font-weight:900;padding:2px 6px;border-radius:4px;flex-shrink:0;margin-right:6px;line-height:1.2;">' + esc(labelStr) + '</span><span style="font-size:13.5px;font-weight:800;color:#047857;line-height:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(correctStr || 'Javob...') + '</span>';
        }

        pin.style.cssText = 'position:absolute;top:' + el.top + '%;left:' + el.left + '%;width:' + el.width + '%;height:' + el.height + '%;min-height:24px;min-width:36px;line-height:normal;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:' + boxBg + ';border:' + boxBorder + ';border-radius:6px;display:flex;align-items:center;padding:0 6px;box-sizing:border-box;pointer-events:auto;cursor:move;box-shadow:0 0 8px rgba(0,0,0,0.12);transition:border-color 0.15s,box-shadow 0.15s;z-index:20;';
        pin.title = 'Tahrirlash uchun bosing | O‘ng tugma: O‘chirish | ' + labelStr + ': ' + (correctStr || curType);

        pin.innerHTML = '<div style="flex:1;min-width:0;display:flex;align-items:center;pointer-events:none;overflow:hidden;line-height:normal;">' + innerContent + '</div>' +
          // Subtle delete button that appears on hover only (no ugly full-answer badge!)
          '<button class="ee-quick-del-pin" data-idx="' + idx + '" style="position:absolute;top:-11px;right:-11px;background:#ef4444;color:#fff;border:1.5px solid #ffffff;border-radius:50%;width:20px;height:20px;font-size:11px;font-weight:900;cursor:pointer;display:none;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.4);z-index:80;line-height:1;" title="Katakchani o‘chirish">✕</button>' +
          // Window resize handle
          '<div class="ee-pin-resize-handle ee-pin-resize-se" data-type="se" data-idx="' + idx + '" style="position:absolute;right:-4px;bottom:-4px;width:10px;height:10px;background:#38bdf8;border:1.5px solid #ffffff;border-radius:2px;cursor:nwse-resize;z-index:70;opacity:0;transition:opacity 0.15s;" title="O‘lchamni o‘zgartirish"></div>';

        // Hover events for delete button and resize handle
        var delBtn = pin.querySelector('.ee-quick-del-pin');
        var rHandle = pin.querySelector('.ee-pin-resize-handle');

        pin.onmouseenter = function() {
          if (delBtn) delBtn.style.display = 'flex';
          if (rHandle) rHandle.style.opacity = '1';
          pin.style.boxShadow = '0 0 12px rgba(56,189,248,0.5)';
        };
        pin.onmouseleave = function() {
          if (delBtn) delBtn.style.display = 'none';
          if (rHandle) rHandle.style.opacity = '0';
          pin.style.boxShadow = '0 0 8px rgba(0,0,0,0.12)';
        };

        // Right click directly deletes pin
        pin.oncontextmenu = function(e) {
          e.preventDefault();
          e.stopPropagation();
          if (confirm(labelStr + "-katakchani o‘chirmoqchimisiz?")) {
            p.elements = (p.elements || []).filter(function(x) { return x.id !== el.id; });
            selectedPinKeys.delete(pinKey);
            renderPagePins(overlay, p, pIdx);
            updateCounter();
          }
        };

        // Dragging & Moving Pins (Individual OR Multi-Drag if part of selected pins!)
        attachPinDrag(pin, el, idx, p, pIdx, overlay);
        attachPinResize(pin, el, idx, p, overlay);

        // Click to edit (if not dragged)
        pin.onclick = function(e) {
          if (e.target.closest('.ee-quick-del-pin') || e.target.closest('.ee-pin-resize-handle')) return;
          if (pin._wasDragged) { pin._wasDragged = false; return; }
          e.stopPropagation();
          if (e.shiftKey || activeTool === 'lasso') {
            if (selectedPinKeys.has(pinKey)) selectedPinKeys.delete(pinKey);
            else selectedPinKeys.add(pinKey);
            updatePinSelectionStyles();
          } else {
            eeOpenPinModal(el, p, pIdx, false, function() {
              renderPagePins(overlay, p, pIdx);
              updateCounter();
            });
          }
        };

        overlay.appendChild(pin);
      });
    }

    // Drag pin handler supporting UNISON GROUP DRAG of all selected pins
    function attachPinDrag(pin, el, idx, p, pIdx, overlay) {
      var pinKey = pIdx + '_' + idx;

      function onPinStart(e) {
        if (e.target.closest('.ee-quick-del-pin') || e.target.closest('.ee-pin-resize-handle')) return;
        var isTouch = !!e.touches;
        if (!isTouch && e.button !== 0) return; // Only left click for drag
        if (isTouch && e.touches.length > 1) return;
        if (e.cancelable) e.preventDefault();
        var pt = isTouch ? e.touches[0] : e;
        e.stopPropagation();

        if (!selectedPinKeys.has(pinKey) && !e.shiftKey) {
          selectedPinKeys.clear();
          selectedPinKeys.add(pinKey);
          updateSelectionVisuals();
        }

        var startX = pt.clientX;
        var startY = pt.clientY;
        var rect = overlay.getBoundingClientRect();
        var moved = false;

        // Record start positions of all currently selected pins on this page
        var draggedGroup = [];
        selectedPinKeys.forEach(function(k) {
          var parts = k.split('_');
          var pgI = parseInt(parts[0], 10);
          var elI = parseInt(parts[1], 10);
          if (pgI === pIdx && p.elements[elI]) {
            var itemEl = p.elements[elI];
            var domPin = overlay.querySelector('.ee-visual-pin[data-pin-key="' + k + '"]');
            if (domPin) {
              draggedGroup.push({
                element: itemEl,
                dom: domPin,
                startLeft: itemEl.left,
                startTop: itemEl.top
              });
            }
          }
        });

        function onPinMove(ev) {
          if (ev.touches && ev.touches.length > 1) return;
          if (ev.cancelable) ev.preventDefault();
          var pPt = ev.touches ? ev.touches[0] : ev;
          var dx = pPt.clientX - startX;
          var dy = pPt.clientY - startY;
          if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
            moved = true;
            pin._wasDragged = true;
          }

          var dxPct = (dx / rect.width) * 100;
          var dyPct = (dy / rect.height) * 100;

          draggedGroup.forEach(function(item) {
            var nL = Math.max(0, Math.min(95, item.startLeft + dxPct));
            var nT = Math.max(0, Math.min(98, item.startTop + dyPct));
            item.dom.style.left = nL.toFixed(2) + '%';
            item.dom.style.top = nT.toFixed(2) + '%';
          });
        }

        function onPinUp(ev) {
          window.removeEventListener('mousemove', onPinMove);
          window.removeEventListener('mouseup', onPinUp);
          window.removeEventListener('touchmove', onPinMove);
          window.removeEventListener('touchend', onPinUp);

          if (moved) {
            var pPt = (ev.changedTouches && ev.changedTouches[0]) ? ev.changedTouches[0] : (ev.touches ? ev.touches[0] : ev);
            var dx = pPt.clientX - startX;
            var dy = pPt.clientY - startY;
            var dxPct = (dx / rect.width) * 100;
            var dyPct = (dy / rect.height) * 100;

            draggedGroup.forEach(function(item) {
              item.element.left = parseFloat(Math.max(0, Math.min(95, item.startLeft + dxPct)).toFixed(2));
              item.element.top = parseFloat(Math.max(0, Math.min(98, item.startTop + dyPct)).toFixed(2));
            });
            showToast("✓ " + draggedGroup.length + " ta katakcha yangi joyga ko‘chirildi");
          }
        }

        window.addEventListener('mousemove', onPinMove);
        window.addEventListener('mouseup', onPinUp);
        window.addEventListener('touchmove', onPinMove, { passive: false });
        window.addEventListener('touchend', onPinUp);
      }

      pin.addEventListener('mousedown', onPinStart);
      pin.addEventListener('touchstart', onPinStart, { passive: false });
    }

    // Overlay Drawing & Lasso Marquee Handlers
    function attachPageOverlayEvents(overlay, p, pIdx, marqueeBox, drawBox) {
      var isOperating = false;
      var isLassoMode = false;
      var startX = 0, startY = 0;

      overlay.addEventListener('contextmenu', function(e) {
        if (!e.target.closest('.ee-visual-pin')) {
          e.preventDefault(); // allow right-click drag lasso
        }
      });

      function onStart(e) {
        if (e.target.closest('.ee-visual-pin')) return;
        var isTouch = !!e.touches;
        if (isTouch && e.touches.length > 1) return;
        var pt = isTouch ? e.touches[0] : e;
        if (e.cancelable) e.preventDefault();

        var rect = overlay.getBoundingClientRect();
        startX = pt.clientX - rect.left;
        startY = pt.clientY - rect.top;
        isOperating = true;

        // Lasso triggered if: tool is 'lasso', or e.button === 2 (right-click), or e.shiftKey
        isLassoMode = (activeTool === 'lasso' || e.button === 2 || e.shiftKey);

        if (isLassoMode) {
          if (!e.ctrlKey && !e.shiftKey) {
            selectedPinKeys.clear();
            updateSelectionVisuals();
          }
          marqueeBox.style.left = startX + 'px';
          marqueeBox.style.top = startY + 'px';
          marqueeBox.style.width = '0px';
          marqueeBox.style.height = '0px';
          marqueeBox.style.display = 'block';
        } else {
          drawBox.style.left = startX + 'px';
          drawBox.style.top = startY + 'px';
          drawBox.style.width = '0px';
          drawBox.style.height = '0px';
          drawBox.style.display = 'block';
        }
      }

      function onMove(e) {
        if (!isOperating) return;
        var isTouch = !!e.touches;
        if (isTouch && e.touches.length > 1) return;
        if (e.cancelable) e.preventDefault();
        var pt = isTouch ? e.touches[0] : e;
        var rect = overlay.getBoundingClientRect();
        var curX = Math.max(0, Math.min(rect.width, pt.clientX - rect.left));
        var curY = Math.max(0, Math.min(rect.height, pt.clientY - rect.top));
        var left = Math.min(startX, curX);
        var top = Math.min(startY, curY);
        var width = Math.abs(curX - startX);
        var height = Math.abs(curY - startY);

        if (isLassoMode) {
          marqueeBox.style.left = left + 'px';
          marqueeBox.style.top = top + 'px';
          marqueeBox.style.width = width + 'px';
          marqueeBox.style.height = height + 'px';

          // Real-time highlight pins whose center is within marquee rectangle
          var mLeftPct = (left / rect.width) * 100;
          var mTopPct = (top / rect.height) * 100;
          var mRightPct = ((left + width) / rect.width) * 100;
          var mBottomPct = ((top + height) / rect.height) * 100;

          (p.elements || []).forEach(function(el, elIdx) {
            var cX = el.left + (el.width / 2);
            var cY = el.top + (el.height / 2);
            var k = pIdx + '_' + elIdx;
            if (cX >= mLeftPct && cX <= mRightPct && cY >= mTopPct && cY <= mBottomPct) {
              selectedPinKeys.add(k);
            } else if (!e.ctrlKey) {
              selectedPinKeys.delete(k);
            }
          });
          updateSelectionVisuals();
        } else {
          drawBox.style.left = left + 'px';
          drawBox.style.top = top + 'px';
          drawBox.style.width = width + 'px';
          drawBox.style.height = height + 'px';
        }
      }

      function onEnd(e) {
        if (!isOperating) return;
        isOperating = false;
        var wasLasso = isLassoMode;
        marqueeBox.style.display = 'none';
        drawBox.style.display = 'none';

        if (wasLasso) {
          updateSelectionVisuals();
          if (selectedPinKeys.size > 0) {
            showToast("✓ " + selectedPinKeys.size + " ta katakcha belgilandi. Istalgan birini sudrab hammasini ko‘chirishingiz mumkin!");
          }
          return;
        }

        var pt = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0] : e;
        var rect = overlay.getBoundingClientRect();
        var endX = Math.max(0, Math.min(rect.width, pt.clientX - rect.left));
        var endY = Math.max(0, Math.min(rect.height, pt.clientY - rect.top));
        var wPx = Math.abs(endX - startX);
        var hPx = Math.abs(endY - startY);

        if (wPx > 8 && hPx > 6) {
          var topPct = parseFloat(((Math.min(startY, endY) / rect.height) * 100).toFixed(2));
          var leftPct = parseFloat(((Math.min(startX, endX) / rect.width) * 100).toFixed(2));
          var widthPct = parseFloat((Math.max(4.0, (wPx / rect.width) * 100)).toFixed(2));
          var heightPct = parseFloat((Math.max(2.4, (hPx / rect.height) * 100)).toFixed(2));

          openKatakchaModal(true, {
            id: 'inp_' + Date.now() + '_' + Math.floor(Math.random() * 999),
            type: 'fill',
            top: topPct,
            left: leftPct,
            width: widthPct,
            height: heightPct,
            correct: '',
            label: '' + ((p.elements || []).length + 1)
          }, null, p, overlay, pIdx);
        }
      }

      overlay.addEventListener('mousedown', onStart);
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onEnd);
      overlay.addEventListener('touchstart', onStart, { passive: false });
      window.addEventListener('touchmove', onMove, { passive: false });
      window.addEventListener('touchend', onEnd);
    }

    // Modal to define Katakcha type and answer
    function openKatakchaModal(isNew, elData, editIdx, p, overlay, pIdx) {
      var om = document.createElement('div');
      om.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(10px);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,sans-serif;';

      var curType = elData.type || 'fill';
      if (curType === 'choice') curType = 'choose';
      var isChooseType = (curType === 'choose');
      var isChooseVal = (elData.correct === true || elData.correct === 'true' || elData.correct === '1');

      om.innerHTML = '<div style="background:#0f172a;border:1.5px solid #38bdf8;border-radius:18px;max-width:380px;width:100%;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,0.85);color:#f8fafc;box-sizing:border-box;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;border-bottom:1px solid #334155;padding-bottom:10px;">' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#38bdf8;box-shadow:0 0 8px #38bdf8;"></span>' +
            '<h3 style="margin:0;font-size:15px;font-weight:900;color:#38bdf8;">' + (isNew ? '+ Yangi Katakcha' : 'Katakchani Tahrirlash') + '</h3>' +
          '</div>' +
          '<button id="eeCloseKatakchaModal" style="background:none;border:none;color:#94a3b8;font-size:18px;cursor:pointer;font-weight:900;line-height:1;">✕</button>' +
        '</div>' +

        '<div style="display:flex;flex-direction:column;gap:12px;">' +
          '<div style="background:rgba(56,189,248,0.08);padding:8px 10px;border-radius:10px;border:1px solid rgba(56,189,248,0.2);">' +
            '<label style="display:block;font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:6px;">📄 Sahifa raqami (istalgan sahifaga o\'tkazish):</label>' +
            '<div style="display:flex;gap:6px;align-items:center;">' +
              '<button type="button" id="eeKatakchaPrevPageBtn" style="padding:6px 12px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#38bdf8;font-weight:900;cursor:pointer;font-size:13px;" title="Oldingi sahifa">←</button>' +
              '<input type="number" id="eeKatakchaPageInput" value="' + (p.pageNum || (pIdx + 1)) + '" min="1" max="' + Math.max(1, pagesData.length) + '" style="flex:1;padding:7px 10px;border-radius:8px;border:1.5px solid #38bdf8;background:#1e293b;color:#38bdf8;font-weight:900;font-size:14px;text-align:center;box-sizing:border-box;outline:none;" />' +
              '<button type="button" id="eeKatakchaNextPageBtn" style="padding:6px 12px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#38bdf8;font-weight:900;cursor:pointer;font-size:13px;" title="Keyingi sahifa">→</button>' +
            '</div>' +
          '</div>' +

          '<div>' +
            '<label style="display:block;font-size:11.5px;font-weight:800;color:#94a3b8;margin-bottom:5px;">Turi (interaction type):</label>' +
            '<select id="eeKatakchaType" style="width:100%;padding:9px 12px;background:#1e293b;border:1px solid #334155;border-radius:10px;color:#f8fafc;font-weight:700;font-size:12.5px;outline:none;">' +
              '<option value="fill"' + (curType === 'fill' ? ' selected' : '') + '>Fill (O‘qib yozish)</option>' +
              '<option value="select"' + (curType === 'select' ? ' selected' : '') + '>Select (Dropdown - Tanlash)</option>' +
              '<option value="cross"' + (curType === 'cross' ? ' selected' : '') + '>Cross (Chizib o‘chirish)</option>' +
              '<option value="choose"' + (curType === 'choose' ? ' selected' : '') + '>Choose (Variant tanlash)</option>' +
              '<option value="match"' + (curType === 'match' ? ' selected' : '') + '>Match (Harf bilan bog‘lash)</option>' +
              '<option value="insert"' + (curType === 'insert' ? ' selected' : '') + '>Insert (Prepozitsiya kiritish)</option>' +
            '</select>' +
          '</div>' +

          '<div id="eeKatakchaOptionsWrap" style="' + (curType === 'select' ? 'display:block;' : 'display:none;') + '">' +
            '<label style="display:block;font-size:11px;font-weight:800;color:#94a3b8;margin-bottom:4px;">Variantlar (vergul yoki slash bilan: at / in / on):</label>' +
            '<input type="text" id="eeKatakchaOptions" value="' + esc(Array.isArray(elData.options) ? elData.options.join(' / ') : (elData.options || '')) + '" placeholder="masalan: at / on / in yoki coast / river" style="width:100%;padding:8px 12px;background:#1e293b;border:1px solid #334155;border-radius:8px;color:#fff;font-weight:700;font-size:12px;outline:none;box-sizing:border-box;" />' +
          '</div>' +

          '<div>' +
            '<label style="display:block;font-size:11px;font-weight:800;color:#94a3b8;margin-bottom:4px;">Guruh / Belgisi (Label / Group):</label>' +
            '<input type="text" id="eeKatakchaLabel" value="' + esc(elData.label || '') + '" placeholder="masalan: 2 yoki 3a" style="width:100%;padding:8px 12px;background:#1e293b;border:1px solid #334155;border-radius:8px;color:#fff;font-weight:700;font-size:12px;outline:none;box-sizing:border-box;" />' +
          '</div>' +

          // Choose type specific UI (Matches Screenshot 2)
          '<div id="eeKatakchaChooseWrap" style="' + (isChooseType ? 'display:block;' : 'display:none;') + '">' +
            '<label style="display:block;font-size:11px;font-weight:800;color:#94a3b8;margin-bottom:6px;">Ushbu variant to‘g‘riligini tanlang:</label>' +
            '<input type="hidden" id="eeKatakchaChooseInput" value="' + (isChooseVal ? 'true' : '') + '" />' +
            '<div style="display:flex;gap:10px;">' +
              '<button type="button" id="eeChooseTrueBtn" style="flex:1;background:' + (isChooseVal ? '#10b981' : 'rgba(16,185,129,0.12)') + ';border:2px solid #10b981;color:' + (isChooseVal ? '#ffffff' : '#10b981') + ';padding:10px 12px;border-radius:10px;font-weight:900;font-size:12.5px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;box-shadow:' + (isChooseVal ? '0 0 16px rgba(16,185,129,0.45)' : 'none') + ';transition:all 0.15s;">' +
                (isChooseVal ? '✓ To‘g‘ri Variant (Tanlangan)' : '○ To‘g‘ri Variant') +
              '</button>' +
              '<button type="button" id="eeChooseFalseBtn" style="flex:1;background:' + (!isChooseVal ? '#ef4444' : 'rgba(239,68,68,0.12)') + ';border:2px solid #ef4444;color:' + (!isChooseVal ? '#ffffff' : '#f87171') + ';padding:10px 12px;border-radius:10px;font-weight:900;font-size:12.5px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;box-shadow:' + (!isChooseVal ? '0 0 16px rgba(239,68,68,0.45)' : 'none') + ';transition:all 0.15s;">' +
                (!isChooseVal ? '✕ Noto‘g‘ri Variant (Tanlangan)' : '○ Noto‘g‘ri Variant') +
              '</button>' +
            '</div>' +
          '</div>' +

          // Standard types UI
          '<div id="eeKatakchaStandardWrap" style="' + (isChooseType ? 'display:none;' : 'display:block;') + '">' +
            '<label style="display:block;font-size:11px;font-weight:800;color:#94a3b8;margin-bottom:4px;">To‘g‘ri Javob ("or" bilan variantlar):</label>' +
            '<input type="text" id="eeKatakchaCorrect" value="' + esc(elData.correct || '') + '" placeholder="masalan: coast yoki a" style="width:100%;padding:8px 12px;background:#1e293b;border:1px solid #10b981;border-radius:8px;color:#10b981;font-weight:900;font-size:12.5px;outline:none;box-sizing:border-box;" />' +
          '</div>' +
        '</div>' +

        '<div style="display:flex;justify-content:space-between;gap:8px;margin-top:18px;border-top:1px solid rgba(255,255,255,0.08);padding-top:14px;">' +
          (isNew ? '' : '<button id="eeDeleteKatakcha" style="background:#ef4444;color:#fff;border:none;padding:7px 12px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer;">O‘chirish</button>') +
          '<div style="display:flex;gap:8px;margin-left:auto;">' +
            '<button id="eeCancelKatakcha" style="background:#334155;border:none;color:#f8fafc;padding:7px 14px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer;">Bekor qilish</button>' +
            '<button id="eeSaveKatakcha" style="background:#0284c7;border:none;color:#fff;padding:7px 18px;border-radius:8px;font-size:11.5px;font-weight:900;cursor:pointer;">Saqlash</button>' +
          '</div>' +
        '</div>' +
      '</div>';

      modalRoot.appendChild(om);

      var typeSel = om.querySelector('#eeKatakchaType');
      var optWrap = om.querySelector('#eeKatakchaOptionsWrap');
      var chooseWrap = om.querySelector('#eeKatakchaChooseWrap');
      var standardWrap = om.querySelector('#eeKatakchaStandardWrap');
      var chooseInp = om.querySelector('#eeKatakchaChooseInput');
      var trueBtn = om.querySelector('#eeChooseTrueBtn');
      var falseBtn = om.querySelector('#eeChooseFalseBtn');
      var pageInp = om.querySelector('#eeKatakchaPageInput');
      var prevBtn = om.querySelector('#eeKatakchaPrevPageBtn');
      var nextBtn = om.querySelector('#eeKatakchaNextPageBtn');

      function updateChooseButtons(isVal) {
        if (!trueBtn || !falseBtn || !chooseInp) return;
        chooseInp.value = isVal ? 'true' : '';
        if (isVal) {
          trueBtn.style.background = '#10b981';
          trueBtn.style.color = '#ffffff';
          trueBtn.style.boxShadow = '0 0 16px rgba(16,185,129,0.45)';
          trueBtn.innerHTML = '✓ To‘g‘ri Variant (Tanlangan)';
          falseBtn.style.background = 'rgba(239,68,68,0.12)';
          falseBtn.style.color = '#f87171';
          falseBtn.style.boxShadow = 'none';
          falseBtn.innerHTML = '○ Noto‘g‘ri Variant';
        } else {
          trueBtn.style.background = 'rgba(16,185,129,0.12)';
          trueBtn.style.color = '#10b981';
          trueBtn.style.boxShadow = 'none';
          trueBtn.innerHTML = '○ To‘g‘ri Variant';
          falseBtn.style.background = '#ef4444';
          falseBtn.style.color = '#ffffff';
          falseBtn.style.boxShadow = '0 0 16px rgba(239,68,68,0.45)';
          falseBtn.innerHTML = '✕ Noto‘g‘ri Variant (Tanlangan)';
        }
      }
      if (trueBtn) {
        trueBtn.onclick = function() { updateChooseButtons(true); };
      }
      if (falseBtn) {
        falseBtn.onclick = function() { updateChooseButtons(false); };
      }

      if (prevBtn && pageInp) {
        prevBtn.onclick = function() {
          var val = Math.max(1, (parseInt(pageInp.value, 10) || 1) - 1);
          pageInp.value = val;
        };
      }
      if (nextBtn && pageInp) {
        nextBtn.onclick = function() {
          var val = Math.min(Math.max(1, pagesData.length), (parseInt(pageInp.value, 10) || 1) + 1);
          pageInp.value = val;
        };
      }

      typeSel.onchange = function() {
        var v = typeSel.value;
        var isCh = (v === 'choose');
        chooseWrap.style.display = isCh ? 'block' : 'none';
        standardWrap.style.display = isCh ? 'none' : 'block';
        optWrap.style.display = (v === 'select') ? 'block' : 'none';
      };

      var delBtn = om.querySelector('#eeDeleteKatakcha');
      if (delBtn) {
        delBtn.onclick = function() {
          p.elements = (p.elements || []).filter(function(x) { return x.id !== elData.id; });
          om.remove();
          renderPagesStream();
        };
      }

      om.querySelector('#eeCloseKatakchaModal').onclick = om.querySelector('#eeCancelKatakcha').onclick = function() {
        om.remove();
      };

      om.querySelector('#eeSaveKatakcha').onclick = function() {
        var tVal = typeSel.value;
        var correctVal = (tVal === 'choose') ?
          (chooseInp ? chooseInp.value.trim() : '') :
          (om.querySelector('#eeKatakchaCorrect') ? om.querySelector('#eeKatakchaCorrect').value.trim() : '');
        var labelVal = om.querySelector('#eeKatakchaLabel').value.trim() || ((p.elements || []).length + 1);
        var opts = [];
        if (tVal === 'select') {
          var rawOpts = om.querySelector('#eeKatakchaOptions').value;
          opts = rawOpts.split(/[\/,]/).map(function(s) { return s.trim(); }).filter(Boolean);
        }

        elData.type = tVal;
        elData.correct = correctVal;
        elData.label = labelVal;
        if (opts.length > 0) elData.options = opts;

        var targetPageNum = parseInt(pageInp ? pageInp.value : (pIdx + 1), 10) || (pIdx + 1);
        var targetPageIdx = Math.max(0, Math.min(pagesData.length - 1, targetPageNum - 1));
        if (targetPageIdx !== pIdx) {
          p.elements = (p.elements || []).filter(function(x) { return x.id !== elData.id; });
          var targetPage = pagesData[targetPageIdx];
          if (!targetPage.elements) targetPage.elements = [];
          targetPage.elements.push(elData);
        }

        var targetPIdx = (pIdx !== undefined && pIdx !== null) ? pIdx : 0;
        var pageSel = om.querySelector('#eeKatakchaPageSelect');
        if (pageSel) targetPIdx = parseInt(pageSel.value, 10);
        var targetPage = pagesData[targetPIdx] || p;
        var targetOverlay = streamWrap.querySelector('.ee-page-overlay[data-page-idx="' + targetPIdx + '"]') || overlay;

        if (isNew) {
          targetPage.elements = targetPage.elements || [];
          targetPage.elements.push(elData);
        } else if (targetPIdx !== pIdx) {
          p.elements.splice(editIdx, 1);
          targetPage.elements = targetPage.elements || [];
          targetPage.elements.push(elData);
          renderPagePins(overlay, p, pIdx);
        } else {
          p.elements[editIdx] = elData;
        }

        om.remove();
        renderPagePins(targetOverlay, targetPage, targetPIdx);
        updateCounter();
        showToast("✓ Katakcha saqlandi!");
      };
    }

    // Robust PDF / Image Upload Function
    function handleFileSelect(file) {
      if (!file) return;

      var loadPill = document.createElement('div');
      loadPill.id = 'eePdfLoadingIndicator';
      loadPill.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#0f172a;border:2px solid #38bdf8;padding:22px 34px;border-radius:16px;color:#fff;font-weight:900;font-size:14px;z-index:2147483647;box-shadow:0 20px 60px rgba(0,0,0,0.85);display:flex;align-items:center;gap:12px;';
      loadPill.innerHTML = '<span style="font-size:24px;">⏳</span> <span>Fayl sahifalari qayta ishlanmoqda, iltimos kuting...</span>';
      document.body.appendChild(loadPill);

      function removeLoading() {
        var el = document.getElementById('eePdfLoadingIndicator');
        if (el) el.remove();
      }

      if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
        var fr = new FileReader();
        fr.onload = function(ev) {
          var typedarray = new Uint8Array(ev.target.result);
          if (window.pdfjsLib) {
            try {
              if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
                window.pdfjsLib.GlobalWorkerOptions.workerSrc = (window.location.protocol === 'file:') ?
                  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js' :
                  'pdf.worker.min.js';
              }
            } catch(e) {
              window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            }

            window.pdfjsLib.getDocument({
              data: typedarray,
              cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/',
              cMapPacked: true
            }).promise.then(function(pdf) {
              pagesData = [];
              var numPages = pdf.numPages;
              var loaded = 0;
              for (var i = 1; i <= numPages; i++) {
                (function(pageNumber) {
                  pdf.getPage(pageNumber).then(function(page) {
                    var viewport = page.getViewport({ scale: 1.5 });
                    var canvas = document.createElement('canvas');
                    canvas.width = viewport.width;
                    canvas.height = viewport.height;
                    var ctx = canvas.getContext('2d');
                    page.render({ canvasContext: ctx, viewport: viewport }).promise.then(function() {
                      var dataUrl = canvas.toDataURL('image/jpeg', 0.82);
                      pagesData[pageNumber - 1] = { pageNum: pageNumber, imageUrl: dataUrl, elements: [] };
                      loaded++;
                      if (loaded === numPages) {
                        removeLoading();
                        renderAllPages();
                        updateCounter();
                        showToast("PDF muvaffaqiyatli yuklandi: " + numPages + " ta sahifa tayyor!");
                      }
                    }).catch(function(rErr) {
                      console.error('Render err:', rErr);
                      loaded++;
                      if (loaded === numPages) {
                        removeLoading();
                        renderAllPages();
                        updateCounter();
                      }
                    });
                  }).catch(function(pErr) {
                    console.error('Page err:', pErr);
                    loaded++;
                    if (loaded === numPages) {
                      removeLoading();
                      renderAllPages();
                      updateCounter();
                    }
                  });
                })(i);
              }
            }).catch(function(err) {
              removeLoading();
              console.error("PDF yuklashda xatolik:", err);
              alert("PDF faylni ochishda xatolik: " + (err.message || err));
            });
          } else {
            removeLoading();
            alert("PDF kutubxonasi topilmadi. Iltimos rasm shaklida (JPG/PNG) yuklang.");
          }
        };
        fr.onerror = function() {
          removeLoading();
          alert("Faylni o‘qishda xatolik yuz berdi!");
        };
        fr.readAsArrayBuffer(file);
      } else {
        var frImg = new FileReader();
        frImg.onload = function(ev) {
          removeLoading();
          pagesData = [{ pageNum: 1, imageUrl: ev.target.result, elements: [] }];
          renderAllPages();
          updateCounter();
          showToast("Rasm muvaffaqiyatli yuklandi!");
        };
        frImg.onerror = function() {
          removeLoading();
          alert("Rasm faylini o‘qishda xatolik!");
        };
        frImg.readAsDataURL(file);
      }
    }

    fileInp.onchange = function(e) {
      handleFileSelect(e.target.files && e.target.files[0]);
    };

    var wsEl = m.querySelector('#eeVisualWorkspace');
    if (wsEl) {
      wsEl.ondragover = function(e) {
        e.preventDefault();
        wsEl.style.outline = '2px dashed #38bdf8';
      };
      wsEl.ondragleave = function(e) {
        e.preventDefault();
        wsEl.style.outline = 'none';
      };
      wsEl.ondrop = function(e) {
        e.preventDefault();
        wsEl.style.outline = 'none';
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          handleFileSelect(e.dataTransfer.files[0]);
        }
      };
    }

    function closeAll() {
      m.remove();
    }
    m.querySelector('#eeCloseVisualModal').onclick = closeAll;

    renderAllPages();
    updateCounter();

    // Save Test Handler
    m.querySelector('#eeSaveVisualBtn').onclick = function() {
      var title = m.querySelector('#eeVisualTitle').value.trim();
      var attempts = parseInt(m.querySelector('#eeVisualAttempts').value, 10) || 1;
      var audioLimit = parseInt(m.querySelector('#eeAudioLimitInp').value, 10) || 2;
      if (!title) { alert("Iltimos, test nomini kiriting!"); return; }

      if (pagesData.length === 0) {
        alert("Iltimos, avval PDF yoki rasm test varag‘ini yuklang!");
        return;
      }

      var allElements = [];
      pagesData.forEach(function(p) {
        (p.elements || []).forEach(function(el) {
          el.pageNumber = p.pageNum;
          allElements.push(el);
        });
      });

      if (allElements.length === 0) {
        alert("Iltimos, sahifa ustiga kamida 1 ta javob katakchasi belgilang!");
        return;
      }

      var S = getStore();
      var curU = getCurrentUser() || { id: 'admin', role: 'teacher', name: 'Ustoz' };

      if (curriculumContext) {
        var tMatchCur = (S.teachers || []).find(function(t) {
          return (t.id && curU && t.id === curU.id) ||
                 (t.email && curU && t.email && curU.email && t.email.toLowerCase() === curU.email.toLowerCase()) ||
                 (t.login && curU && t.login && curU.login && t.login.toLowerCase() === curU.login.toLowerCase());
        });
        var realAuthorNameCur = (tMatchCur && tMatchCur.name) ? tMatchCur.name : (curU ? (curU.name || 'Ustoz') : 'Ustoz');
        var testCode = (prefillTest && prefillTest.id && prefillTest.id !== curriculumContext.testKey) ? prefillTest.id : ('TST-' + curriculumContext.testKey.toUpperCase() + '-' + Math.floor(Math.random() * 900 + 100));

        var newCurTest = {
          id: testCode,
          testKey: curriculumContext.testKey,
          title: title,
          type: 'visual_overlay',
          isCurriculum: true,
          isPublic: true,
          level: curriculumContext.level,
          testType: curriculumContext.testType,
          unitOrProgressNum: curriculumContext.num,
          createdAt: (prefillTest && prefillTest.createdAt) ? prefillTest.createdAt : Date.now(),
          authorId: curU ? curU.id : 'admin',
          teacherId: curU ? curU.id : 'admin',
          creatorId: curU ? curU.id : 'admin',
          authorName: realAuthorNameCur,
          maxAttempts: attempts,
          pages: pagesData,
          imageUrl: (pagesData[0] && pagesData[0].imageUrl) ? pagesData[0].imageUrl : null,
          elements: allElements,
          audioUrl: uploadedAudio ? uploadedAudio.url : null,
          audioName: uploadedAudio ? uploadedAudio.name : null,
          audioLimit: audioLimit,
          questions: allElements.map(function(el, i) {
            return { id: el.id, q: (el.label || (i + 1)) + "-savol", correct: el.correct, points: 1 };
          })
        };

        S.customCurriculumTests = S.customCurriculumTests || {};
        S.customCurriculumTests[curriculumContext.testKey] = newCurTest;
        S.customCurriculumTests[testCode] = newCurTest;
        var altKey = (curriculumContext.level === 'beginner' ? 'a1' :
                      curriculumContext.level === 'elementary' ? 'a2' :
                      curriculumContext.level === 'pre_intermediate' ? 'b1_pre' :
                      (curriculumContext.level === 'upper_intermediate' || curriculumContext.level === 'upperIntermediate') ? 'b2' :
                      (curriculumContext.level === 'intermediate' ? 'b1' : curriculumContext.level)) + '_' + curriculumContext.testType + '_' + curriculumContext.num;
        S.customCurriculumTests[altKey] = newCurTest;

        S.allCurriculumTests = S.allCurriculumTests || [];
        var exIdx = S.allCurriculumTests.findIndex(function(t) { return t.id === testCode || (t.testKey === curriculumContext.testKey && t.authorId === (curU ? curU.id : 'admin')); });
        if (exIdx !== -1) S.allCurriculumTests[exIdx] = newCurTest;
        else S.allCurriculumTests.push(newCurTest);

        if (!S.fileExplorer) S.fileExplorer = { tests: [], folders: [] };
        if (!Array.isArray(S.fileExplorer.tests)) S.fileExplorer.tests = [];
        var exTIdx = S.fileExplorer.tests.findIndex(function(t) { return t.id === testCode || t.id === curriculumContext.testKey; });
        if (exTIdx !== -1) S.fileExplorer.tests[exTIdx] = newCurTest;
        else S.fileExplorer.tests.push(newCurTest);

        if (!S.quizzes) S.quizzes = [];
        var exQIdx = S.quizzes.findIndex(function(q) { return q.id === testCode || q.id === curriculumContext.testKey; });
        if (exQIdx !== -1) S.quizzes[exQIdx] = newCurTest;
        else S.quizzes.push(newCurTest);

        try {
          localStorage.setItem('ethith_custom_curriculum_tests', JSON.stringify(S.customCurriculumTests));
          localStorage.setItem('ethith_all_curriculum_tests', JSON.stringify(S.allCurriculumTests));
        } catch(e) {}
        saveStore();
        if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
          window.EthithSync.publishLive({
            type: 'TEST_SAVED',
            test: newCurTest,
            ts: Date.now()
          });
        }
        closeAll();
        showToast("✓ " + title + " muvaffaqiyatli saqlandi!");
        if (typeof curriculumContext.onSaved === 'function') {
          curriculumContext.onSaved(newCurTest);
        }
        return;
      }

      var defaultFid = (curU.role === 'teacher' && !isAdminOrTeacher() ? ('f_root_' + curU.id) : (curU.role === 'teacher' ? ('f_root_' + curU.id) : 'f_root'));
      
      var newTest = {
        id: randCode,
        title: title,
        type: 'visual_overlay',
        folderId: folderId || defaultFid,
        createdAt: (prefillTest && prefillTest.createdAt) ? prefillTest.createdAt : Date.now(),
        authorId: curU.id,
        teacherId: curU.id,
        creatorId: curU.id,
        authorName: curU.name || 'Ustoz',
        maxAttempts: attempts,
        pages: pagesData,
        imageUrl: (pagesData[0] && pagesData[0].imageUrl) ? pagesData[0].imageUrl : null,
        elements: allElements,
        audioUrl: uploadedAudio ? uploadedAudio.url : null,
        audioName: uploadedAudio ? uploadedAudio.name : null,
        audioLimit: audioLimit,
        questions: allElements.map(function(el, i) {
          return { id: el.id, q: (el.label || (i + 1)) + "-savol", correct: el.correct, points: 1 };
        })
      };

      if (!S.fileExplorer) S.fileExplorer = { tests: [], folders: [] };
      if (!Array.isArray(S.fileExplorer.tests)) S.fileExplorer.tests = [];
      var exTIndex = S.fileExplorer.tests.findIndex(function(x) { return x.id === randCode; });
      if (exTIndex !== -1) {
        S.fileExplorer.tests[exTIndex] = newTest;
      } else {
        S.fileExplorer.tests.push(newTest);
      }

      if (!S.quizzes) S.quizzes = [];
      var exQIndex = S.quizzes.findIndex(function(x) { return x.id === randCode; });
      if (exQIndex !== -1) S.quizzes[exQIndex] = newTest;
      else S.quizzes.push(newTest);

      saveStore();
      if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
        window.EthithSync.publishLive({
          type: 'TEST_SAVED',
          test: newTest,
          ts: Date.now()
        });
      }
      closeAll();
      showToast("✓ Interaktiv test saqlandi! Test ID: " + randCode);
      if (container) EE.renderExplorerView(container);
    };
  };

  // Dedicated Oxford Navigate Unit Test & Progress Test Visual PDF Builder
  EE.openCurriculumVisualTestBuilder = function(level, testType, num, onSaved, existingTestObj) {
    var S = getStore();
    var testKey = level + '_' + testType + '_' + num;
    var altKey = (level === 'beginner' ? 'a1' :
                  level === 'elementary' ? 'a2' :
                  level === 'pre_intermediate' ? 'b1_pre' :
                  (level === 'upper_intermediate' || level === 'upperIntermediate' || level === 'b2') ? 'b2' :
                  (level === 'intermediate' || level === 'b1') ? 'b1' : level) + '_' + testType + '_' + num;
    var existingTest = existingTestObj || (S.customCurriculumTests && (S.customCurriculumTests[testKey] || S.customCurriculumTests[altKey])) || null;
    if (!existingTest && S.allCurriculumTests) {
      existingTest = S.allCurriculumTests.find(function(t) { return t.testKey === testKey || t.testKey === altKey || (t.level === level && t.testType === testType && t.unitOrProgressNum == num); });
    }
    var levelLabel = (level === 'intermediate' || level === 'b1') ? 'B1+ Intermediate' :
                     (level === 'upper_intermediate' || level === 'upperIntermediate' || level === 'b2') ? 'B2 Upper-Intermediate' :
                     (level === 'beginner' || level === 'a1') ? 'A1 Beginner' :
                     (level === 'elementary' || level === 'a2') ? 'A2 Elementary' :
                     (level === 'pre_intermediate' || level === 'b1_pre') ? 'B1 Pre-Intermediate' : level;
    var defTitle = (testType === 'unit') ?
      ('Unit ' + num + ' Oraliq Test (' + levelLabel + ')') :
      ('Progress Test ' + num + ': Units ' + (num === 1 ? '1–3' : num === 2 ? '4–6' : num === 3 ? '7–9' : '10–12') + ' (' + levelLabel + ')');

    var curriculumContext = {
      level: level,
      testType: testType,
      num: num,
      testKey: testKey,
      title: (existingTest && existingTest.title) || defTitle,
      onSaved: onSaved
    };

    EE.openVisualTestBuilderModal(null, null, existingTest, curriculumContext);
  };

  EE.openCreateTestModal = function(container, folderId, onSaved) {
    var modalRoot = document.getElementById('eaGlobalModalRoot') || document.body;
    var randCode = 'TST-' + Math.random().toString(36).substring(2, 6).toUpperCase() + Math.floor(Math.random() * 9 + 1);

    var m = document.createElement('div');
    m.id = 'eeCreateTestOverlay';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(10px);z-index:2147483640;display:flex;align-items:center;justify-content:center;padding:16px;';
    
    var uploadedAudio = null;

    m.innerHTML = '<div style="background:#0f172a;border:1px solid rgba(56,189,248,0.3);border-radius:20px;max-width:680px;width:100%;max-height:90vh;overflow-y:auto;padding:26px;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,0.6);">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">' +
        '<div style="display:flex;align-items:center;gap:10px;">' +
          '<span style="font-size:24px;">📝</span>' +
          '<h3 style="margin:0;font-size:18px;font-weight:900;">Yangi Interaktiv Test Yaratish</h3>' +
        '</div>' +
        '<button id="eeCloseTestModal" style="background:none;border:none;color:#94a3b8;font-size:20px;cursor:pointer;">✕</button>' +
      '</div>' +

      '<div style="margin-bottom:14px;">' +
        '<label style="display:block;font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:6px;">Test Nomi:</label>' +
        '<input type="text" id="eeNewTestTitle" placeholder="Masalan: Unit 7 Modals of Deduction..." style="width:100%;padding:10px 14px;background:#1e293b;border:1px solid rgba(255,255,255,0.12);border-radius:10px;color:#fff;font-weight:700;box-sizing:border-box;outline:none;" />' +
      '</div>' +

      '<div style="display:flex;gap:12px;margin-bottom:16px;flex-wrap:wrap;">' +
        '<div style="flex:1;min-width:140px;">' +
          '<label style="display:block;font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:6px;">Test ID:</label>' +
          '<input type="text" id="eeNewTestId" value="' + randCode + '" readonly style="width:100%;padding:10px 14px;background:#1e293b;border:1px solid rgba(56,189,248,0.3);border-radius:10px;color:#38bdf8;font-weight:900;box-sizing:border-box;outline:none;" />' +
        '</div>' +
        '<div style="flex:1;min-width:140px;">' +
          '<label style="display:block;font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:6px;">🎧 Tinglash Limiti:</label>' +
          '<input type="number" id="eeStandardAudioLimit" min="1" max="10" value="2" style="width:100%;padding:10px 14px;background:#1e293b;border:1px solid rgba(168,85,247,0.4);border-radius:10px;color:#c084fc;font-weight:900;box-sizing:border-box;outline:none;" />' +
        '</div>' +
      '</div>' +

      // Audio Upload Bar
      '<div style="background:#1e293b;border:1px dashed rgba(168,85,247,0.4);border-radius:12px;padding:12px 16px;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<span style="font-size:20px;">🎧</span>' +
          '<div>' +
            '<div style="font-size:12.5px;font-weight:800;color:#f8fafc;">Listening Audio Biriktirish (Ixtiyoriy)</div>' +
            '<div style="font-size:11px;color:#94a3b8;">Maksimal hajm: 25 MB</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<span id="eeStdAudioLabel" style="display:none;font-size:11px;color:#10b981;font-weight:800;">Audio yuklandi ✓</span>' +
          '<label style="background:linear-gradient(135deg,rgba(168,85,247,0.2),rgba(147,51,234,0.2));color:#c084fc;border:1.5px solid #a855f7;padding:6px 14px;border-radius:8px;font-size:11.5px;font-weight:800;cursor:pointer;">' +
            'Audio Tanlash <input type="file" id="eeStdAudioInput" accept="audio/*" style="display:none;" />' +
          '</label>' +
        '</div>' +
      '</div>' +

      '<div style="margin-bottom:14px;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">' +
          '<label style="font-size:13px;font-weight:800;color:#38bdf8;">Savollar Ro‘yxati:</label>' +
          '<button type="button" id="eeAddQBtn" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.4);border-radius:8px;padding:4px 10px;font-size:11.5px;font-weight:800;cursor:pointer;">+ Savol qo‘shish</button>' +
        '</div>' +
        '<div id="eeQuestionsContainer" style="display:flex;flex-direction:column;gap:12px;"></div>' +
      '</div>' +

      '<div style="display:flex;justify-content:flex-end;gap:10px;margin-top:20px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.1);">' +
        '<button type="button" id="eeCancelTestBtn" style="background:rgba(255,255,255,0.08);border:none;color:#94a3b8;padding:9px 18px;border-radius:10px;font-weight:700;cursor:pointer;">Bekor qilish</button>' +
        '<button type="button" id="eeSaveTestBtn" style="background:linear-gradient(135deg,#0284c7,#2563eb);border:none;color:#fff;padding:9px 24px;border-radius:10px;font-weight:800;cursor:pointer;box-shadow:0 4px 14px rgba(2,132,199,0.4);">Testni Saqlash</button>' +
      '</div>' +
    '</div>';

    modalRoot.appendChild(m);

    var stdAudioInp = m.querySelector('#eeStdAudioInput');
    var stdAudioLabel = m.querySelector('#eeStdAudioLabel');
    stdAudioInp.onchange = function(e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      if (f.size > 25 * 1024 * 1024) {
        alert("Audio fayl hajmi 25 MB dan oshmasligi kerak!");
        stdAudioInp.value = '';
        return;
      }
      var fr = new FileReader();
      fr.onload = function(ev) {
        uploadedAudio = { url: ev.target.result, name: f.name, size: f.size };
        stdAudioLabel.textContent = "🎧 " + f.name.substring(0, 15) + "... (" + (f.size/(1024*1024)).toFixed(1) + "MB) ✓";
        stdAudioLabel.style.display = 'inline';
      };
      fr.readAsDataURL(f);
    };

    var qList = [];
    var qContainer = m.querySelector('#eeQuestionsContainer');

    function renderQuestions() {
      qContainer.innerHTML = '';
      if (qList.length === 0) {
        qContainer.innerHTML = '<div style="font-size:12.5px;color:#64748b;text-align:center;padding:20px;background:#1e293b;border-radius:10px;">Hali savol qo‘shilmadi. "+ Savol qo‘shish" tugmasini bosing.</div>';
        return;
      }
      qList.forEach(function(q, idx) {
        var card = document.createElement('div');
        card.style.cssText = 'background:#1e293b;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;width:100%;';
        
        var optLetters = ['A', 'B', 'C', 'D'];
        var optGrid = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;box-sizing:border-box;">';
        for (var o = 0; o < 4; o++) {
          var isCor = (q.correct === o);
          optGrid += '<div class="ee-opt-box" data-idx="' + idx + '" data-opt="' + o + '" style="display:flex;align-items:center;gap:8px;background:#0f172a;border:1.5px solid ' + (isCor ? '#10b981' : '#334155') + ';border-radius:10px;padding:7px 10px;box-sizing:border-box;' + (isCor ? 'box-shadow:0 0 12px rgba(16,185,129,0.35);' : '') + '">' +
              '<button type="button" class="ee-opt-check-btn" data-idx="' + idx + '" data-opt="' + o + '" style="background:' + (isCor ? '#10b981' : 'rgba(255,255,255,0.06)') + ';color:' + (isCor ? '#ffffff' : '#94a3b8') + ';border:1px solid ' + (isCor ? '#10b981' : '#475569') + ';border-radius:7px;padding:5px 9px;font-size:12px;font-weight:900;cursor:pointer;line-height:1;display:flex;align-items:center;gap:4px;flex-shrink:0;" title="To‘g‘ri javob deb belgilash">' +
                (isCor ? '✓ ' : '○ ') + optLetters[o] +
              '</button>' +
              '<input type="text" class="ee-q-opt" data-idx="' + idx + '" data-opt="' + o + '" value="' + esc(q.options[o] || '') + '" placeholder="' + optLetters[o] + ' varianti..." style="flex:1;min-width:0;background:transparent;border:none;color:#ffffff;font-size:12.5px;font-weight:600;outline:none;" />' +
            '</div>';
        }
        optGrid += '</div>';

        card.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;">' +
            '<span style="font-size:13px;font-weight:900;color:#38bdf8;">' + (idx + 1) + '-Savol</span>' +
            '<button type="button" class="ee-del-q-btn" data-idx="' + idx + '" style="background:none;border:none;color:#ef4444;font-size:14px;font-weight:900;cursor:pointer;">✕</button>' +
          '</div>' +
          '<input type="text" class="ee-q-text" data-idx="' + idx + '" value="' + esc(q.q || '') + '" placeholder="Savol matnini kiriting..." style="width:100%;padding:9px 12px;background:#0f172a;border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-weight:700;font-size:13px;box-sizing:border-box;outline:none;" />' +
          optGrid;
        qContainer.appendChild(card);
      });

      qContainer.querySelectorAll('.ee-del-q-btn').forEach(function(b) {
        b.onclick = function() {
          var i = parseInt(b.getAttribute('data-idx'), 10);
          qList.splice(i, 1);
          renderQuestions();
        };
      });

      qContainer.querySelectorAll('.ee-opt-check-btn').forEach(function(b) {
        b.onclick = function() {
          var i = parseInt(b.getAttribute('data-idx'), 10);
          var o = parseInt(b.getAttribute('data-opt'), 10);
          qList[i].correct = o;
          renderQuestions();
        };
      });

      qContainer.querySelectorAll('.ee-q-text').forEach(function(inp) {
        inp.oninput = function() {
          var i = parseInt(inp.getAttribute('data-idx'), 10);
          qList[i].q = inp.value;
        };
      });

      qContainer.querySelectorAll('.ee-q-opt').forEach(function(inp) {
        inp.oninput = function() {
          var i = parseInt(inp.getAttribute('data-idx'), 10);
          var o = parseInt(inp.getAttribute('data-opt'), 10);
          qList[i].options[o] = inp.value;
        };
      });
    }

    m.querySelector('#eeAddQBtn').onclick = function() {
      qList.push({
        id: 'q_' + Date.now() + '_' + Math.floor(Math.random() * 999),
        q: '',
        options: ['', '', '', ''],
        correct: 0,
        points: 1
      });
      renderQuestions();
    };

    m.querySelector('#eeCloseTestModal').onclick = m.querySelector('#eeCancelTestBtn').onclick = function() {
      m.remove();
    };

    m.querySelector('#eeSaveTestBtn').onclick = function() {
      var title = m.querySelector('#eeNewTestTitle').value.trim();
      var audioLimit = parseInt(m.querySelector('#eeStandardAudioLimit').value, 10) || 2;
      if (!title) { alert("Iltimos, test nomini kiriting!"); return; }
      if (qList.length === 0) { alert("Iltimos, kamida 1 ta savol qo‘shing!"); return; }

      var S = getStore();
      var curU = getCurrentUser() || { id: 'admin', role: 'teacher', name: 'Ustoz' };
      var defaultFid = (curU.role === 'teacher' && !isAdminOrTeacher() ? ('f_root_' + curU.id) : (curU.role === 'teacher' ? ('f_root_' + curU.id) : 'f_root'));

      var newTest = {
        id: randCode,
        title: title,
        type: 'standard_quiz',
        folderId: folderId || defaultFid,
        createdAt: Date.now(),
        authorId: curU.id,
        teacherId: curU.id,
        creatorId: curU.id,
        authorName: curU.name || 'Ustoz',
        maxAttempts: 1,
        questions: qList,
        audioUrl: uploadedAudio ? uploadedAudio.url : null,
        audioName: uploadedAudio ? uploadedAudio.name : null,
        audioLimit: audioLimit
      };

      if (!S.fileExplorer) S.fileExplorer = { tests: [], folders: [] };
      if (!Array.isArray(S.fileExplorer.tests)) S.fileExplorer.tests = [];
      var exTIndex = S.fileExplorer.tests.findIndex(function(x) { return x.id === randCode; });
      if (exTIndex !== -1) {
        S.fileExplorer.tests[exTIndex] = newTest;
      } else {
        S.fileExplorer.tests.push(newTest);
      }

      if (!S.quizzes) S.quizzes = [];
      var exQIndex = S.quizzes.findIndex(function(x) { return x.id === randCode; });
      if (exQIndex !== -1) {
        S.quizzes[exQIndex] = newTest;
      } else {
        S.quizzes.push(newTest);
      }

      saveStore();
      if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
        window.EthithSync.publishLive({
          type: 'TEST_SAVED',
          test: newTest,
          ts: Date.now()
        });
      }
      m.remove();
      showToast("✓ Test muvaffaqiyatli saqlandi! Test ID: " + randCode);
      if (typeof onSaved === 'function') onSaved(newTest);
      if (container && typeof EE.renderExplorerView === 'function') EE.renderExplorerView(container);
    };

    renderQuestions();
  };

  EE.openTakeTestModal = function(testIdOrObj, contestId) {
    window._contestTestStartTime = Date.now();
    var S = getStore();
    var test = null;
    if (typeof testIdOrObj === 'object' && testIdOrObj !== null) {
      test = testIdOrObj;
    } else {
      test = (S.fileExplorer.tests || []).find(function(t) { return t.id === testIdOrObj; }) ||
             ((S.customCurriculumTests || {})[testIdOrObj]) ||
             ((S.allCurriculumTests || []).find(function(t) { return t.id === testIdOrObj; }));
    }
    if (!test) { alert("Test topilmadi!"); return; }

    var user = getCurrentUser();
    var isStaff = (user && (user.role === 'teacher' || user.role === 'admin'));

    // Check if this test is taken as an online contest
    var S_c = getStore();
    var contestObj = null;
    if (contestId) {
      contestObj = (S_c.contests || []).find(function(c) { return c.id === contestId; });
    } else {
      contestObj = (S_c.contests || []).find(function(c) { return test && c.testId === test.id; });
    }

    if (contestObj && user && user.role === 'student') {
      // ANY student can take ANY teacher's contest without restriction!
      // But only ONCE (bir marta):
      var uKey = (user.id || user.email || user.login || '').toLowerCase().trim();
      var alreadyParticipated = Object.values(contestObj.participants || {}).some(function(p) {
        return (p.id && p.id.toLowerCase().trim() === uKey) ||
               (p.email && p.email.toLowerCase().trim() === uKey) ||
               (p.login && p.login.toLowerCase().trim() === uKey) ||
               (p.name && user.name && p.name.toLowerCase().trim() === user.name.toLowerCase().trim());
      });
      if (alreadyParticipated) {
        alert("⚠️ Siz ushbu musobaqa testini allaqachon topshirgansiz! Musobaqa faqat 1 marta yechiladi.");
        return;
      }
    } else if (user && user.role === 'student' && !test.isCurriculum && !test.isPublic) {
      var myTeacherIds = [];
      (S.classes || []).forEach(function(cls) {
        var inClass = (cls.students || []).some(function(s) {
          return s.id === user.id || s.email === user.email || (user.phone && s.phone === user.phone);
        });
        if (inClass && cls.teacherId) myTeacherIds.push(cls.teacherId);
      });
      var isMyTeacher = myTeacherIds.includes(test.authorId) || myTeacherIds.includes(test.teacherId) || myTeacherIds.includes(test.creatorId);
      if (!isMyTeacher) {
        alert("🔒 Ushbu test sizning o‘qituvchingiz tomonidan biriktirilmagan. Siz faqat o‘z ustozingiz yaratgan testlarni yechishingiz mumkin!");
        return;
      }
    }

    var modalRoot = document.getElementById('eaGlobalModalRoot') || document.body;

    // Check user past submissions and allowed attempts
    var hwMatch = null;
    var pastSub = null;
    (S.classes || []).forEach(function(c) {
      (c.extraHomework || []).forEach(function(hw) {
        if (hw.testId === testId) {
          hwMatch = hw;
          if (hw.submissions && hw.submissions[user.id]) {
            pastSub = hw.submissions[user.id];
          }
        }
      });
    });

    var maxAttempts = (hwMatch && hwMatch.maxAttempts) || test.maxAttempts || 1;
    var attemptsDone = (pastSub && pastSub.attemptsCount) || (pastSub ? 1 : 0);

    if (attemptsDone >= maxAttempts && !isStaff) {
      alert("⚠️ Ushbu topshiriq uchun berilgan barcha " + maxAttempts + " ta urinishdan foydalangansiz! \nEng yuqori natijangiz: " + (pastSub.bestScore || pastSub.score) + "%.");
      return;
    }

    // Audio Listening Tracker: per-user per-test listen count stored in localStorage
    var audioListenStorageKey = 'ethith_listen_' + test.id + '_' + (user ? user.id : 'anon');
    var audioListenCount = parseInt(localStorage.getItem(audioListenStorageKey) || '0', 10);
    var audioLimit = test.audioLimit || 2;

    // Helper to generate Listening Audio Player HTML bar
    function createListeningBannerHtml() {
      if (!test.audioUrl) return '';
      var remListens = Math.max(0, audioLimit - audioListenCount);
      var trackName = test.audioName || 'IELTS / Oxford Listening Audio';

      return '<div id="eeAudioPlayerBanner" style="background:linear-gradient(135deg,#1e1b4b,#0f172a);border-bottom:1.5px solid #818cf8;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;box-shadow:0 6px 20px rgba(0,0,0,0.5);position:sticky;top:0;z-index:45;">' +
        '<div style="display:flex;align-items:center;gap:12px;">' +
          '<div style="font-size:26px;">🎧</div>' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
              '<span style="background:rgba(129,140,248,0.2);color:#c7d2fe;font-size:11px;font-weight:900;padding:2px 8px;border-radius:6px;border:1px solid rgba(129,140,248,0.4);text-transform:uppercase;">LISTENING AUDIO</span>' +
              '<h4 style="margin:0;font-size:14.5px;font-weight:900;color:#fff;">' + esc(trackName) + '</h4>' +
            '</div>' +
            '<div style="font-size:11.5px;color:#94a3b8;margin-top:2px;">' +
              (isStaff ? '👑 Ustoz rejimi: to‘liq audio boshqaruvi va erkin pauza' : '⚠️ Qat‘iy qoida: audio boshlangach to‘xtatib (pauza) bo‘lmaydi. Oxirigacha tinglang!') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div style="display:flex;align-items:center;gap:14px;">' +
          '<div style="background:rgba(0,0,0,0.4);padding:6px 14px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);text-align:center;">' +
            '<span style="font-size:11px;color:#94a3b8;font-weight:700;">Tinglash Limiti: </span>' +
            '<span id="eeAudioCountBadge" style="font-size:13px;font-weight:900;color:#38bdf8;">' + (isStaff ? 'Cheksiz' : (audioListenCount + ' / ' + audioLimit + ' marta')) + '</span>' +
          '</div>' +

          (isStaff ? 
            // Teacher gets standard audio player with play/pause/seek controls
            '<audio id="eeTakeAudioEl" src="' + test.audioUrl + '" controls style="height:36px;outline:none;border-radius:8px;"></audio>' :
            // Student gets strict continuous non-stop audio with NO pause button!
            '<div style="display:flex;align-items:center;gap:10px;">' +
              '<audio id="eeTakeAudioEl" src="' + test.audioUrl + '" preload="auto" style="display:none;"></audio>' +
              '<button id="eeStudentAudioPlayBtn" ' + (remListens <= 0 ? 'disabled style="background:#334155;color:#64748b;border:none;padding:10px 20px;border-radius:10px;font-weight:900;font-size:13px;cursor:not-allowed;"' : 'style="background:linear-gradient(135deg,#6366f1,#4f46e5);border:none;color:#fff;padding:10px 22px;border-radius:10px;font-weight:900;font-size:13px;cursor:pointer;box-shadow:0 4px 16px rgba(99,102,241,0.5);display:flex;align-items:center;gap:6px;"') + '>' +
                (remListens <= 0 ? '🔒 Tinglash limiti tugadi (' + audioLimit + ' marta)' : '▶️ Tinglashni Boshlash (Qoldi: ' + remListens + ' ta)') +
              '</button>' +
              '<div id="eeAudioProgressBox" style="display:none;align-items:center;gap:8px;background:rgba(0,0,0,0.3);padding:6px 12px;border-radius:8px;">' +
                '<span style="font-size:11.5px;color:#a5b4fc;font-weight:800;" id="eeAudioCurTime">00:00</span>' +
                '<div style="width:120px;height:6px;background:#334155;border-radius:3px;overflow:hidden;pointer-events:none;">' +
                  '<div id="eeAudioProgressBar" style="width:0%;height:100%;background:linear-gradient(90deg,#6366f1,#38bdf8);transition:width 0.2s ease;"></div>' +
                '</div>' +
                '<span style="font-size:11.5px;color:#94a3b8;font-weight:800;" id="eeAudioDuration">00:00</span>' +
              '</div>' +
            '</div>'
          ) +
        '</div>' +
      '</div>';
    }

    function setupListeningAudioEvents(parentModal) {
      if (!test.audioUrl) return;
      var audio = parentModal.querySelector('#eeTakeAudioEl');
      if (!audio) return;

      if (!isStaff) {
        var playBtn = parentModal.querySelector('#eeStudentAudioPlayBtn');
        var progressBox = parentModal.querySelector('#eeAudioProgressBox');
        var bar = parentModal.querySelector('#eeAudioProgressBar');
        var curTimeEl = parentModal.querySelector('#eeAudioCurTime');
        var durEl = parentModal.querySelector('#eeAudioDuration');
        var badge = parentModal.querySelector('#eeAudioCountBadge');

        function fmt(s) {
          s = Math.floor(s || 0);
          var m = Math.floor(s / 60);
          var sec = s % 60;
          return (m < 10 ? '0' : '') + m + ':' + (sec < 10 ? '0' : '') + sec;
        }

        audio.addEventListener('loadedmetadata', function() {
          if (durEl) durEl.textContent = fmt(audio.duration);
        });

        audio.addEventListener('timeupdate', function() {
          if (audio.duration) {
            var pct = (audio.currentTime / audio.duration) * 100;
            if (bar) bar.style.width = pct + '%';
            if (curTimeEl) curTimeEl.textContent = fmt(audio.currentTime);
          }
        });

        // Strict non-stop playback: intercept pause attempt from students!
        audio.addEventListener('pause', function() {
          if (!audio.ended && audio.currentTime > 0) {
            audio.play(); // immediately resume, NO pause allowed for students!
          }
        });

        playBtn.onclick = function() {
          var rem = Math.max(0, audioLimit - audioListenCount);
          if (rem <= 0) {
            alert("⚠️ Siz ushbu audioni eshitish uchun berilgan barcha " + audioLimit + " ta imkoniyatdan to‘liq foydalangansiz!");
            return;
          }

          // Start playing
          audio.play().then(function() {
            playBtn.disabled = true;
            playBtn.style.background = '#334155';
            playBtn.style.cursor = 'not-allowed';
            playBtn.style.boxShadow = 'none';
            playBtn.innerHTML = '🔊 Audio tinglanmoqda... (Pauza taqiqlangan)';
            if (progressBox) progressBox.style.display = 'flex';
          }).catch(function(err) {
            alert("Audioni qo‘yishda xatolik yuz berdi: " + err.message);
          });
        };

        // When audio ends: increment listen counter
        audio.addEventListener('ended', function() {
          audioListenCount++;
          localStorage.setItem(audioListenStorageKey, audioListenCount.toString());
          var rem = Math.max(0, audioLimit - audioListenCount);
          if (badge) badge.textContent = audioListenCount + ' / ' + audioLimit + ' marta';

          if (rem > 0) {
            playBtn.disabled = false;
            playBtn.style.background = 'linear-gradient(135deg,#6366f1,#4f46e5)';
            playBtn.style.cursor = 'pointer';
            playBtn.style.boxShadow = '0 4px 16px rgba(99,102,241,0.5)';
            playBtn.innerHTML = '▶️ Qayta tinglash (Qoldi: ' + rem + ' ta)';
            showToast("✓ Audio yakunlandi. Sizda yana " + rem + " ta tinglash imkoniyati qoldi.");
          } else {
            playBtn.disabled = true;
            playBtn.style.background = '#334155';
            playBtn.style.cursor = 'not-allowed';
            playBtn.style.boxShadow = 'none';
            playBtn.innerHTML = '🔒 Barcha tinglash imkoniyatlari tugadi (' + audioLimit + ' marta)';
            showToast("⚠️ Barcha tinglash imkoniyatlaringiz tugadi!");
          }
        });
      }
    }

    // Branch for visual overlay tests (1:1 Oxford Navigate Interactive Engine)
    if (test.type === 'visual_overlay') {
      var vm = document.createElement('div');
      vm.id = 'eeTakeVisualOverlay';
      vm.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;background:#070b14;z-index:2147483640;display:flex;flex-direction:column;overflow:hidden;margin:0;padding:0;box-sizing:border-box;color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;';

      // Reconstruct pages array
      var pagesList = [];
      if (test.pages && test.pages.length > 0) {
        pagesList = test.pages;
      } else {
        pagesList = [{
          pageNum: 1,
          imageUrl: test.imageUrl,
          elements: test.elements || []
        }];
      }

      var currentWidthPx = 1000;
      var totalQuestions = 0;
      pagesList.forEach(function(p) { totalQuestions += (p.elements || []).length; });

      var vh = '' +
        // Sticky Header
        '<div style="height:62px;padding:0 20px;background:#0f172a;border-bottom:1px solid rgba(56,189,248,0.25);display:flex;align-items:center;justify-content:space-between;gap:14px;box-shadow:0 4px 20px rgba(0,0,0,0.5);flex-shrink:0;z-index:50;">' +
          '<div style="display:flex;align-items:center;gap:12px;">' +
            '<span style="font-size:24px;">🎨</span>' +
            '<div>' +
              '<h3 style="margin:0;font-size:16.5px;font-weight:900;color:#f8fafc;">' + esc(test.title) + '</h3>' +
              '<p style="margin:2px 0 0;font-size:11.5px;color:#94a3b8;">Oxford Navigate tahririda: bo‘sh joylarga yozing, tanlang yoki o‘chiring.</p>' +
            '</div>' +
          '</div>' +

          // Center Zoom
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span style="background:rgba(16,185,129,0.15);color:#34d399;padding:5px 12px;border-radius:8px;font-weight:900;font-size:12px;border:1px solid rgba(16,185,129,0.3);">' +
              'Urinish: ' + (attemptsDone + 1) + ' / ' + maxAttempts +
            '</span>' +
            '<div style="display:flex;align-items:center;gap:4px;background:#1e293b;padding:3px 6px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);">' +
              '<button id="eeTakeZoomOut" style="background:#334155;border:none;color:#cbd5e1;padding:5px 9px;border-radius:6px;font-size:12px;font-weight:900;cursor:pointer;">🔍−</button>' +
              '<button id="eeTakeZoom100" style="background:none;border:none;color:#38bdf8;padding:4px 8px;font-size:11.5px;font-weight:800;cursor:pointer;">100%</button>' +
              '<button id="eeTakeZoomIn" style="background:#334155;border:none;color:#cbd5e1;padding:5px 9px;border-radius:6px;font-size:12px;font-weight:900;cursor:pointer;">🔍+</button>' +
              '<button id="eeTakeFitWidth" style="background:rgba(56,189,248,0.15);border:1px solid rgba(56,189,248,0.3);color:#38bdf8;padding:4px 10px;border-radius:6px;font-size:11.5px;font-weight:800;cursor:pointer;margin-left:4px;">↔️ Kenglikka moslash</button>' +
            '</div>' +
          '</div>' +

          // Right Submit & Close
          '<div style="display:flex;align-items:center;gap:12px;">' +
            '<button id="eeVisualTakeBoostersBtn" type="button" style="background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff;border:none;padding:7px 14px;border-radius:10px;font-size:12.5px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 3px 12px rgba(37,99,235,0.4);">⚡ Kuchaytirgichlar (19 ta)</button>' +
            '<span style="font-size:12.5px;font-weight:800;color:#94a3b8;">Jami ' + totalQuestions + ' ta savol</span>' +
            '<button id="eeSubmitTakeVisual" style="background:linear-gradient(135deg,#10b981,#059669);border:none;color:#fff;padding:9px 24px;border-radius:10px;font-weight:900;font-size:13.5px;cursor:pointer;box-shadow:0 4px 18px rgba(16,185,129,0.45);display:flex;align-items:center;gap:6px;">✓ Testni Yakunlash</button>' +
            '<button id="eeCloseTakeVisualTest" style="background:rgba(255,255,255,0.08);border:none;color:#94a3b8;font-size:18px;font-weight:900;cursor:pointer;padding:8px 12px;border-radius:10px;">✕</button>' +
          '</div>' +
        '</div>' +

        // Listening Audio Player Banner
        createListeningBannerHtml() +

        // Multi-Page Viewer
        '<div id="eeTakeWorkspace" style="flex:1;overflow-y:scroll;overflow-x:auto;padding:24px 20px 140px 20px;display:flex;flex-direction:column;align-items:center;background:#070b14;">' +
          '<div id="eeTakePagesWrap" style="display:flex;flex-direction:column;align-items:center;gap:36px;width:100%;"></div>' +
        '</div>';

      vm.innerHTML = vh;
      modalRoot.appendChild(vm);

      setupListeningAudioEvents(vm);

      var takePagesWrap = vm.querySelector('#eeTakePagesWrap');

      pagesList.forEach(function(p) {
        var pBox = document.createElement('div');
        pBox.className = 'ee-take-page-box';
        pBox.style.cssText = 'position:relative;width:' + currentWidthPx + 'px;max-width:98%;margin:0 auto;background:#ffffff;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,0.8);overflow:hidden;border:1px solid rgba(255,255,255,0.12);line-height:0;';

        var pImg = document.createElement('img');
        pImg.src = p.imageUrl;
        pImg.style.cssText = 'width:100%;display:block;pointer-events:none;';

        var pOverlay = document.createElement('div');
        pOverlay.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:auto;';

        (p.elements || []).forEach(function(el, i) {
          var w = document.createElement('div');
          w.style.cssText = 'position:absolute;top:' + el.top + '%;left:' + el.left + '%;width:' + el.width + '%;height:' + el.height + '%;min-height:24px;min-width:32px;display:flex;align-items:center;justify-content:center;box-sizing:border-box;z-index:20;';

          var curType = el.type || 'fill';
          var isChooseCor = (el.correct === true || el.correct === 'true' || el.correct === '1');

          if (curType === 'choose') {
            var chipStyle = isStaff ?
              ('cursor:pointer;padding:3px 10px;border-radius:6px;font-size:12.5px;font-weight:900;user-select:none;transition:all 0.15s ease;border:1.5px solid ' + (isChooseCor ? '#10b981' : '#ef4444') + ';background:' + (isChooseCor ? 'rgba(16,185,129,0.22)' : 'rgba(239,68,68,0.12)') + ';color:' + (isChooseCor ? '#047857' : '#ef4444') + ';box-shadow:0 0 6px rgba(0,0,0,0.1);') :
              ('cursor:pointer;padding:3px 10px;border-radius:6px;font-size:12.5px;font-weight:800;color:#0284c7;user-select:none;transition:all 0.15s ease;border:1.5px dashed rgba(2,132,199,0.5);background:rgba(2,132,199,0.08);');
            var chipText = isStaff ?
              (esc(el.label ? (el.label + ': ') : '') + (isChooseCor ? '✓ To‘g‘ri' : '✕ Noto‘g‘ri')) :
              esc(el.label || el.correct || 'Tanlash');
            w.innerHTML = '<span class="ee-chip-choose" data-id="' + el.id + '" data-correct="' + esc(el.correct) + '" data-selected="' + (isStaff && isChooseCor ? 'true' : 'false') + '" style="' + chipStyle + '">' + chipText + '</span>';
          } else if (curType === 'cross') {
            var crossStyle = isStaff ?
              ('cursor:pointer;padding:2px 8px;border-radius:5px;font-size:12.5px;font-weight:900;border:1.5px solid #ef4444;background:rgba(239,68,68,0.18);color:#ef4444;text-decoration:line-through;') :
              ('cursor:pointer;padding:2px 8px;border-radius:5px;font-size:12.5px;font-weight:800;color:#ef4444;border:1.5px dashed rgba(239,68,68,0.5);background:rgba(239,68,68,0.08);user-select:none;transition:all 0.15s ease;');
            w.innerHTML = '<span class="ee-chip-cross" data-id="' + el.id + '" data-correct="' + esc(el.correct) + '" data-selected="' + (isStaff ? 'true' : 'false') + '" style="' + crossStyle + '">' + esc(el.label || el.correct || 'O‘chirish') + '</span>';
          } else if (Array.isArray(el.options) && el.options.length > 0) {
            var optHtml = '<option value="">-- Tanlang --</option>';
            el.options.forEach(function(o) {
              var isSel = isStaff && (String(o).trim().toLowerCase() === String(el.correct || '').trim().toLowerCase());
              optHtml += '<option value="' + esc(o) + '"' + (isSel ? ' selected' : '') + '>' + esc(o) + '</option>';
            });
            var selStyle = isStaff ?
              'width:100%;height:100%;min-height:24px;background:rgba(16,185,129,0.18);border:1.5px solid #10b981;border-radius:6px;padding:2px 6px;font-size:12.5px;font-weight:900;color:#047857;outline:none;box-sizing:border-box;cursor:pointer;' :
              'width:100%;height:100%;min-height:24px;background:rgba(255,255,255,0.96);border:1.5px solid #0284c7;border-radius:6px;padding:2px 6px;font-size:12.5px;font-weight:800;color:#0f172a;outline:none;box-sizing:border-box;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,0.12);';
            w.innerHTML = '<select class="ee-take-input ee-take-select" data-id="' + el.id + '" data-correct="' + esc(el.correct) + '" style="' + selStyle + '">' + optHtml + '</select>';
          } else {
            // Fill
            var inpStyle = isStaff ?
              'width:100%;height:100%;min-height:24px;background:rgba(16,185,129,0.18);border:1.5px solid #10b981;border-radius:6px;padding:2px 6px;font-size:13px;font-weight:900;color:#047857;outline:none;box-sizing:border-box;text-align:center;box-shadow:0 0 8px rgba(16,185,129,0.25);' :
              'width:100%;height:100%;min-height:24px;background:rgba(255,255,255,0.95);border:1.5px solid #0284c7;border-radius:6px;padding:2px 6px;font-size:13px;font-weight:700;color:#0f172a;outline:none;box-sizing:border-box;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,0.12);';
            var valAttr = isStaff ? (' value="' + esc(el.correct || '') + '"') : '';
            w.innerHTML = '<input type="text" class="ee-take-input" data-id="' + el.id + '" data-correct="' + esc(el.correct) + '" placeholder="' + esc(el.label || '') + '"' + valAttr + ' autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" style="' + inpStyle + '" />';
          }

          pOverlay.appendChild(w);
        });

        pBox.appendChild(pImg);
        pBox.appendChild(pOverlay);
        takePagesWrap.appendChild(pBox);
      });

      function applyTakeWidth(w) {
        currentWidthPx = Math.max(500, Math.min(2200, w));
        takePagesWrap.querySelectorAll('.ee-take-page-box').forEach(function(b) {
          b.style.width = currentWidthPx + 'px';
        });
      }

      var initFitW = Math.min(1000, Math.max(680, Math.floor((window.innerWidth || 1000) * 0.94)));
      applyTakeWidth(initFitW);

      vm.querySelector('#eeTakeZoomIn').onclick = function() { applyTakeWidth(currentWidthPx + 150); };
      vm.querySelector('#eeTakeZoomOut').onclick = function() { applyTakeWidth(currentWidthPx - 150); };
      vm.querySelector('#eeTakeZoom100').onclick = function() { applyTakeWidth(1000); };
      vm.querySelector('#eeTakeFitWidth').onclick = function() {
        var wsW = vm.querySelector('#eeTakeWorkspace').clientWidth;
        applyTakeWidth(Math.floor(wsW * 0.94));
      };

      // Interactivity for choose and cross chips
      vm.querySelectorAll('.ee-chip-cross').forEach(function(chip) {
        chip.onclick = function() {
          var isCrossed = chip.getAttribute('data-selected') === 'true';
          if (isCrossed) {
            chip.setAttribute('data-selected', 'false');
            chip.style.background = 'transparent';
            chip.style.border = 'none';
          } else {
            chip.setAttribute('data-selected', 'true');
            chip.style.background = 'rgba(239,68,68,0.22)';
            chip.style.border = '2px dashed #ef4444';
          }
        };
      });

      vm.querySelectorAll('.ee-chip-choose').forEach(function(chip) {
        chip.onclick = function() {
          var isChosen = chip.getAttribute('data-selected') === 'true';
          if (isChosen) {
            chip.setAttribute('data-selected', 'false');
            chip.style.background = 'transparent';
            chip.style.border = 'none';
            chip.style.boxShadow = 'none';
          } else {
            chip.setAttribute('data-selected', 'true');
            chip.style.background = 'rgba(2,132,199,0.28)';
            chip.style.border = '2px solid #0284c7';
            chip.style.boxShadow = '0 0 10px rgba(2,132,199,0.4)';
          }
        };
      });

      vm.querySelector('#eeCloseTakeVisualTest').onclick = function() {
        if (confirm("Testni to‘xtatmoqchimisiz? Natijangiz saqlanmaydi.")) vm.remove();
      };

      // Submit test handler with instant feedback & band score
      var visBoostersBtn = vm.querySelector('#eeVisualTakeBoostersBtn');
      if (visBoostersBtn) {
        visBoostersBtn.onclick = function() {
          if (window.EthithBoosterEngine) {
            window.EthithBoosterEngine.openBoosterDrawer({
              mode: 'test',
              onUse: function(bId, bObj) {
                window.EthithBoosterEngine.applyWorkbookBooster(bId, bObj, vm);
              }
            });
          }
        };
      }

      vm.querySelector('#eeSubmitTakeVisual').onclick = function() {
        var correctCount = 0;
        var totalCount = totalQuestions;

        // Check fill inputs
        vm.querySelectorAll('.ee-take-input').forEach(function(inp) {
          var userVal = inp.value.trim().toLowerCase();
          var rawCorrect = (inp.getAttribute('data-correct') || '').trim();
          var variants = rawCorrect.split(/\s+or\s+|\/|,|;/).map(function(s) { return s.trim().toLowerCase(); });

          var isCorrect = false;
          if (userVal && variants.indexOf(userVal) !== -1) {
            isCorrect = true;
          }

          if (isCorrect) {
            correctCount++;
            inp.style.border = '2px solid #10b981';
            inp.style.background = 'rgba(16,185,129,0.22)';
            inp.style.color = '#047857';
            inp.style.fontWeight = '900';
          } else {
            inp.style.border = '2px solid #ef4444';
            inp.style.background = 'rgba(239,68,68,0.18)';
            inp.style.color = '#b91c1c';
            inp.title = 'To‘g‘ri javob: ' + rawCorrect;
          }
        });

        // Check choose chips
        vm.querySelectorAll('.ee-chip-choose').forEach(function(chip) {
          var isChosen = chip.getAttribute('data-selected') === 'true';
          var rawCorrect = (chip.getAttribute('data-correct') || '').trim().toLowerCase();
          if (isChosen && (rawCorrect === 'true' || rawCorrect === '1' || rawCorrect === 'correct')) {
            correctCount++;
            chip.style.background = 'rgba(16,185,129,0.3)';
            chip.style.border = '2px solid #10b981';
          } else if (isChosen) {
            chip.style.background = 'rgba(239,68,68,0.3)';
            chip.style.border = '2px solid #ef4444';
          }
        });

        // Check cross chips
        vm.querySelectorAll('.ee-chip-cross').forEach(function(chip) {
          var isCrossed = chip.getAttribute('data-selected') === 'true';
          var rawCorrect = (chip.getAttribute('data-correct') || '').trim().toLowerCase();
          if (isCrossed && (rawCorrect === 'true' || rawCorrect === 'cross' || rawCorrect === 'incorrect')) {
            correctCount++;
            chip.style.background = 'rgba(16,185,129,0.3)';
            chip.style.border = '2px solid #10b981';
          }
        });

        var pct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
        var band = (pct >= 90) ? 9.0 : (pct >= 80) ? 8.0 : (pct >= 70) ? 7.0 : (pct >= 60) ? 6.0 : (pct >= 50) ? 5.5 : 4.5;

        // Save submission
        if (hwMatch && user) {
          hwMatch.submissions = hwMatch.submissions || {};
          var prev = hwMatch.submissions[user.id];
          var newCount = (prev ? (prev.attemptsCount || 1) : 0) + 1;
          var best = prev ? Math.max(prev.bestScore || prev.score || 0, pct) : pct;
          hwMatch.submissions[user.id] = {
            userId: user.id,
            userName: user.name,
            score: pct,
            bestScore: best,
            band: band,
            submittedAt: Date.now(),
            attemptsCount: newCount
          };
          saveStore();
        }

        // Save Curriculum Test Result for student / user
        if (user && (test.isCurriculum || test.id.includes('unit') || test.id.includes('progress'))) {
          user.curriculumTestResults = user.curriculumTestResults || {};
          user.curriculumTestResults[test.id] = {
            scorePct: pct,
            correctCount: correctCount,
            total: totalCount,
            band: band,
            date: Date.now()
          };
          if (window.EthithApp && window.EthithApp.state && window.EthithApp.state.user) {
            window.EthithApp.state.user.curriculumTestResults = user.curriculumTestResults;
            if (typeof window.EthithApp.saveState === 'function') window.EthithApp.saveState();
          }
          saveStore();
        }

        // Result Dialog
        var resModal = document.createElement('div');
        resModal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(10px);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,sans-serif;';
        resModal.innerHTML = '<div style="background:#0f172a;border:1.5px solid #10b981;border-radius:22px;max-width:440px;width:100%;padding:28px;text-align:center;color:#fff;box-shadow:0 20px 60px rgba(0,0,0,0.8);">' +
          '<div style="font-size:44px;margin-bottom:12px;">🎉</div>' +
          '<h3 style="margin:0 0 8px;font-size:20px;font-weight:900;">Test Yakunlandi!</h3>' +
          '<p style="color:#94a3b8;font-size:13px;margin:0 0 20px;">Natijalaringiz tizimga qayd etildi.</p>' +
          '<div style="background:#1e293b;border-radius:14px;padding:18px;margin-bottom:20px;display:flex;justify-content:space-around;border:1px solid rgba(255,255,255,0.08);">' +
            '<div>' +
              '<div style="font-size:28px;font-weight:900;color:#38bdf8;">' + pct + '%</div>' +
              '<div style="font-size:11.5px;color:#94a3b8;font-weight:700;">Natija (' + correctCount + '/' + totalCount + ')</div>' +
            '</div>' +
            '<div style="width:1px;background:rgba(255,255,255,0.1);"></div>' +
            '<div>' +
              '<div style="font-size:28px;font-weight:900;color:#10b981;">Band ' + band + '</div>' +
              '<div style="font-size:11.5px;color:#94a3b8;font-weight:700;">IELTS Bashorati</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;gap:10px;">' +
            '<button id="eeCloseResBtn" style="flex:1;background:linear-gradient(135deg,#0284c7,#2563eb);border:none;color:#fff;padding:12px;border-radius:12px;font-weight:900;font-size:14px;cursor:pointer;">Natijalarni Ko‘rish</button>' +
          '</div>' +
        '</div>';

        modalRoot.appendChild(resModal);
        resModal.querySelector('#eeCloseResBtn').onclick = function() {
          resModal.remove();
        };

        // Record participant in contest if attached
        var S_c = getStore();
        (S_c.contests || []).forEach(function(c) {
          if ((contestId && c.id === contestId) || (test && c.testId === test.id)) {
            if (!c.participants) c.participants = {};
            var pId = (user && user.id) ? user.id : ((user && user.email) ? user.email : ('std_' + Date.now()));
            var pName = (user && user.name) ? user.name : 'O‘quvchi';
            var timeTaken = Math.max(15, Math.round((Date.now() - (window._contestTestStartTime || Date.now())) / 1000));
            var prevRec = c.participants[pId];
            if (!prevRec || pct > prevRec.score || (pct === prevRec.score && timeTaken < prevRec.timeSec)) {
              c.participants[pId] = {
                id: pId,
                name: pName,
                score: pct,
                timeSec: timeTaken,
                completedAt: Date.now()
              };
              saveStore();
            }
          }
        });

        showToast("Test yakunlandi! Natija: " + pct + "% (Band " + band + ")");
      };
      return;
    }

    // Standard Multiple-Choice Test Runner
    var curQIdx = 0;
    var userAnswers = {};
    var maxQ = (hwMatch && hwMatch.maxQuestions) || test.maxQuestions || (test.questions || []).length;
    var totalQ = Math.min(maxQ, (test.questions || []).length);

    var m = document.createElement('div');
    m.id = 'eeTakeTestModal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.9);backdrop-filter:blur(14px);z-index:2147483640;display:flex;align-items:center;justify-content:center;padding:16px;flex-direction:column;';

    function renderQuestionModal() {
      var q = test.questions[curQIdx];
      var isLast = (curQIdx === totalQ - 1);

      var qh = '<div style="background:#0f172a;border:1px solid rgba(56,189,248,0.35);border-radius:22px;max-width:680px;width:100%;padding:28px;box-shadow:0 24px 60px rgba(0,0,0,0.8);color:#f8fafc;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:14px;">' +
          '<div>' +
            '<h3 style="margin:0;font-size:17px;font-weight:900;color:#f8fafc;">' + esc(test.title) + '</h3>' +
            '<span style="font-size:12px;color:#94a3b8;">Savol ' + (curQIdx + 1) + ' / ' + totalQ + '</span>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<button id="eeStandardTakeBoostersBtn" type="button" style="background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff;border:none;padding:6px 14px;border-radius:10px;font-size:12px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 3px 12px rgba(37,99,235,0.4);">⚡ Kuchaytirgichlar (19 ta)</button>' +
            '<button id="eeCloseTakeTest" style="background:none;border:none;color:#94a3b8;font-size:22px;cursor:pointer;">✕</button>' +
          '</div>' +
        '</div>' +

        createListeningBannerHtml() +

        '<div style="margin:20px 0 22px;font-size:16px;font-weight:800;color:#fff;line-height:1.5;">' +
          esc(q.question || q.q || '') +
        '</div>' +

        '<div style="display:flex;flex-direction:column;gap:10px;margin-bottom:24px;">';
        (q.options || []).forEach(function(opt, oIdx) {
          var isSel = (userAnswers[curQIdx] === oIdx);
          qh += '<button class="ee-opt-btn" data-opt="' + oIdx + '" style="background:' + (isSel ? 'rgba(56,189,248,0.2)' : '#1e293b') + ';border:1.5px solid ' + (isSel ? '#38bdf8' : 'rgba(255,255,255,0.1)') + ';color:#fff;padding:12px 18px;border-radius:12px;font-size:14px;font-weight:700;text-align:left;cursor:pointer;display:flex;align-items:center;gap:12px;transition:all 0.15s ease;">' +
            '<span style="width:24px;height:24px;border-radius:50%;background:' + (isSel ? '#38bdf8' : 'rgba(255,255,255,0.1)') + ';color:' + (isSel ? '#0f172a' : '#94a3b8') + ';font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center;">' + String.fromCharCode(65 + oIdx) + '</span>' +
            '<span>' + esc(opt) + '</span>' +
          '</button>';
        });
      qh += '</div>' +

        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          (curQIdx > 0 ? '<button id="eePrevQBtn" style="background:rgba(255,255,255,0.08);border:none;color:#94a3b8;padding:10px 18px;border-radius:10px;font-weight:700;cursor:pointer;">← Oldingi</button>' : '<div></div>') +
          '<button id="eeNextQBtn" style="background:linear-gradient(135deg,#0284c7,#2563eb);border:none;color:#fff;padding:10px 24px;border-radius:10px;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 4px 14px rgba(2,132,199,0.4);">' +
            (isLast ? 'Testni Yakunlash ✓' : 'Keyingi →') +
          '</button>' +
        '</div>' +
      '</div>';

      m.innerHTML = qh;

      setupListeningAudioEvents(m);

      var stdBoosterBtn = m.querySelector('#eeStandardTakeBoostersBtn');
      if (stdBoosterBtn) {
        stdBoosterBtn.onclick = function() {
          if (window.EthithBoosterEngine) {
            window.EthithBoosterEngine.openBoosterDrawer({
              mode: 'test',
              onUse: function(bId, bObj) {
                window.EthithBoosterEngine.applyTestBooster(bId, bObj, {
                  modal: m,
                  q: q,
                  curQIdx: curQIdx,
                  onSkip: function() {
                    userAnswers[curQIdx] = (q.correct !== undefined) ? Number(q.correct) : 0;
                    if (!isLast) {
                      curQIdx++;
                      renderQuestionModal();
                    } else {
                      submitTest();
                    }
                  }
                });
              }
            });
          }
        };
      }

      m.querySelector('#eeCloseTakeTest').onclick = function() {
        if (confirm("Testni to‘xtatmoqchimisiz? Natijangiz saqlanmaydi.")) m.remove();
      };

      m.querySelectorAll('.ee-opt-btn').forEach(function(btn) {
        btn.onclick = function() {
          var o = parseInt(btn.getAttribute('data-opt'), 10);
          userAnswers[curQIdx] = o;
          renderQuestionModal();
        };
      });

      var prevBtn = m.querySelector('#eePrevQBtn');
      if (prevBtn) {
        prevBtn.onclick = function() {
          if (curQIdx > 0) {
            curQIdx--;
            renderQuestionModal();
          }
        };
      }

      m.querySelector('#eeNextQBtn').onclick = function() {
        if (userAnswers[curQIdx] === undefined) {
          alert("Iltimos, avval variantlardan birini tanlang!");
          return;
        }
        if (!isLast) {
          curQIdx++;
          renderQuestionModal();
        } else {
          // Submit
          var correct = 0;
          test.questions.forEach(function(quest, qi) {
            var correctIdx = (quest.correct !== undefined) ? quest.correct : (quest.correctAnswer !== undefined ? quest.correctAnswer : ((quest.correctAnswers && quest.correctAnswers[0]) !== undefined ? quest.correctAnswers[0] : 0));
            if (userAnswers[qi] === correctIdx) correct++;
          });
          var pct = totalQ > 0 ? Math.round((correct / totalQ) * 100) : 0;
          var band = (pct >= 90) ? 9.0 : (pct >= 80) ? 8.0 : (pct >= 70) ? 7.0 : (pct >= 60) ? 6.0 : (pct >= 50) ? 5.5 : 4.5;
          var autoGrade = (pct >= 85) ? 5 : (pct >= 70) ? 4 : (pct >= 55) ? 3 : 2;

          // Record per-user attempt in localStorage to strictly enforce attempt limit
          var userAttemptKey = 'ethith_test_att_' + test.id + '_' + (user ? user.id : 'anon');
          var userDoneCount = parseInt(localStorage.getItem(userAttemptKey) || '0', 10) + 1;
          localStorage.setItem(userAttemptKey, String(userDoneCount));

          if (hwMatch && user) {
            hwMatch.submissions = hwMatch.submissions || {};
            var prev = hwMatch.submissions[user.id];
            var newCount = (prev ? (prev.attemptsCount || 1) : 0) + 1;
            var best = prev ? Math.max(prev.bestScore || prev.score || 0, pct) : pct;
            hwMatch.submissions[user.id] = {
              userId: user.id,
              userName: user.name,
              score: pct,
              bestScore: best,
              band: band,
              grade: autoGrade,
              submittedAt: Date.now(),
              attemptsCount: newCount,
              userAnswers: userAnswers
            };
            saveStore();
          }

          // Real-time record into contest participants
          var S_c2 = getStore();
          (S_c2.contests || []).forEach(function(c) {
            if ((contestId && c.id === contestId) || (test && c.testId === test.id)) {
              if (!c.participants) c.participants = {};
              var pId = (user && user.id) ? user.id : ((user && user.email) ? user.email : ('std_' + Date.now()));
              var pName = (user && user.name) ? user.name : 'O‘quvchi';
              var timeTaken = Math.max(15, Math.round((Date.now() - (window._contestTestStartTime || Date.now())) / 1000));
              var prevRec = c.participants[pId];
              if (!prevRec || pct > prevRec.score || (pct === prevRec.score && timeTaken < prevRec.timeSec)) {
                c.participants[pId] = {
                  id: pId,
                  name: pName,
                  score: pct,
                  timeSec: timeTaken,
                  completedAt: Date.now()
                };
                saveStore();
              }
            }
          });

          // Real-time record into class attendance records!
          if (window.EA && typeof window.EA.recordStudentHomeworkCompletion === 'function') {
            window.EA.recordStudentHomeworkCompletion({
              pct: pct,
              autoGrade: autoGrade,
              lessonCode: test.title || 'Shaxsiy Test',
              correctCount: correct,
              totalQuestions: totalQ
            });
          }

          m.remove();

          // Open Detailed Question Analysis & Review Modal
          var reviewOverlay = document.createElement('div');
          reviewOverlay.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(14px);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:20px;';

          var revHtml = '<div style="background:linear-gradient(145deg,#0f172a,#1e293b);border:1.5px solid rgba(56,189,248,0.4);border-radius:24px;width:100%;max-width:680px;max-height:90vh;display:flex;flex-direction:column;box-shadow:0 25px 70px rgba(0,0,0,0.8);color:#fff;">' +
            '<div style="padding:22px 26px;border-bottom:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:space-between;">' +
              '<div>' +
                '<h3 style="margin:0;font-size:20px;font-weight:900;color:#fff;">📊 Test Natijasi va Savollar Tahlili</h3>' +
                '<div style="font-size:12.5px;color:#94a3b8;margin-top:3px;">' + esc(test.title) + ' • Natija: <b style="color:' + (pct >= 70 ? '#34d399' : '#fb7185') + ';">' + pct + '% (Baho: ' + autoGrade + ')</b></div>' +
              '</div>' +
              '<button id="eeCloseReviewBtn" style="background:rgba(255,255,255,0.08);border:none;color:#94a3b8;font-size:20px;width:34px;height:34px;border-radius:10px;cursor:pointer;">✕</button>' +
            '</div>' +

            '<div style="padding:20px 26px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:14px;">';

          test.questions.forEach(function(quest, qi) {
            var correctIdx = (quest.correct !== undefined) ? quest.correct : (quest.correctAnswer !== undefined ? quest.correctAnswer : ((quest.correctAnswers && quest.correctAnswers[0]) !== undefined ? quest.correctAnswers[0] : 0));
            var userChoice = userAnswers[qi];
            var isCorrect = userChoice === correctIdx;
            revHtml += '<div style="background:rgba(15,23,42,0.8);border:1px solid ' + (isCorrect ? 'rgba(52,211,153,0.4)' : 'rgba(244,63,94,0.4)') + ';border-radius:16px;padding:16px;">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">' +
                '<span style="font-size:12px;font-weight:900;color:#38bdf8;">' + (qi + 1) + '-savol:</span>' +
                '<span style="font-size:12px;font-weight:800;padding:2px 8px;border-radius:6px;background:' + (isCorrect ? 'rgba(16,185,129,0.2)' : 'rgba(244,63,94,0.2)') + ';color:' + (isCorrect ? '#34d399' : '#fb7185') + ';">' + (isCorrect ? '✓ To‘g‘ri' : '✗ Noto‘g‘ri') + '</span>' +
              '</div>' +
              '<div style="font-size:14px;font-weight:800;color:#fff;margin-bottom:10px;">' + esc(quest.question || quest.q || '') + '</div>' +
              '<div style="display:flex;flex-direction:column;gap:6px;">';

            (quest.options || []).forEach(function(opt, oi) {
              var optBorder = 'rgba(255,255,255,0.08)';
              var optBg = 'rgba(255,255,255,0.03)';
              var optColor = '#cbd5e1';
              if (oi === correctIdx) {
                optBorder = 'rgba(52,211,153,0.6)';
                optBg = 'rgba(16,185,129,0.18)';
                optColor = '#34d399';
              } else if (oi === userChoice && !isCorrect) {
                optBorder = 'rgba(244,63,94,0.6)';
                optBg = 'rgba(244,63,94,0.18)';
                optColor = '#fb7185';
              }
              revHtml += '<div style="padding:8px 12px;border-radius:10px;font-size:13px;font-weight:700;border:1px solid ' + optBorder + ';background:' + optBg + ';color:' + optColor + ';">' +
                (oi === correctIdx ? '✅ ' : (oi === userChoice ? '❌ ' : '⚪ ')) + esc(opt) +
              '</div>';
            });

            revHtml += '</div></div>';
          });

          revHtml += '</div>' +
            '<div style="padding:16px 26px;border-top:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:space-between;">' +
              '<div style="font-size:12px;color:#94a3b8;">Urinish: <b style="color:#38bdf8;">' + userDoneCount + ' / ' + maxAttempts + ' ta</b>' + (userDoneCount >= maxAttempts ? ' <span style="color:#f87171;">(Maksimal urinishlar tugadi)</span>' : '') + '</div>' +
              '<button id="eeDoneReviewBtn" style="background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;border-radius:12px;padding:10px 22px;font-size:13px;font-weight:900;cursor:pointer;">Tushunarli / Yopish</button>' +
            '</div>' +
          '</div>';

          reviewOverlay.innerHTML = revHtml;
          document.body.appendChild(reviewOverlay);

          function closeRev() { reviewOverlay.remove(); }
          reviewOverlay.querySelector('#eeCloseReviewBtn').onclick = closeRev;
          reviewOverlay.querySelector('#eeDoneReviewBtn').onclick = closeRev;
        }
      };
    }

    renderQuestionModal();
    modalRoot.appendChild(m);
  };

  EE.renderBillingView = function(container) {
    EE.renderFinanceUnifiedView(container, 'overview');
  };
  window.renderBillingView = EE.renderBillingView;

  EE.renderStaffView = function(container) {
    EE.renderFinanceUnifiedView(container, 'teachers');
  };
  window.renderStaffView = EE.renderStaffView;
  window.renderFinanceUnifiedView = EE.renderFinanceUnifiedView;

  function fmtUZS(n) {
    return Math.round(Number(n) || 0).toLocaleString('uz-UZ') + " so'm";
  }

  function fmtShortUZS(n) {
    var num = Number(n) || 0;
    var val = Math.abs(num);
    var sign = num < 0 ? '-' : '';
    if (val >= 1000000000) return sign + (val / 1000000000).toFixed(2) + " mlrd so‘m";
    if (val >= 1000000) return sign + (val / 1000000).toFixed(1) + " mln so‘m";
    if (val >= 1000) return sign + (val / 1000).toFixed(0) + " ming so‘m";
    return sign + val.toLocaleString('uz-UZ') + " so‘m";
  }

  EE.renderFinanceUnifiedView = function(container, activeTab, selectedMonthKey) {
    if (!container) return;
    var S = getStore();
    var isStaff = isAdminOrTeacher();
    var curUser = getCurrentUser();

    if (!activeTab) activeTab = 'overview';
    EE._activeFinTab = activeTab;
    if (!selectedMonthKey) selectedMonthKey = EE._selectedMonthKey || 'current';
    EE._selectedMonthKey = selectedMonthKey;

    // Check & Enforce automatic 1st of month transition
    EE.checkAndEnforceMonthlyCycle(S);

    // 1. Initialize S.finance if missing
    if (!S.finance) {
      S.finance = {
        studentFees: {},
        expenses: [],
        lastActiveMonthKey: EE.getActiveMonthKey(),
        monthlyHistory: {}
      };
    }
    if (!S.finance.expenses) S.finance.expenses = [];
    if (!S.finance.studentFees) S.finance.studentFees = {};
    if (!S.finance.monthlyHistory) S.finance.monthlyHistory = {};

    var curActiveMonth = S.finance.lastActiveMonthKey || EE.getActiveMonthKey();
    var isArchive = (selectedMonthKey !== 'current' && selectedMonthKey !== curActiveMonth && S.finance.monthlyHistory[selectedMonthKey]);
    var archData = isArchive ? S.finance.monthlyHistory[selectedMonthKey] : null;

    if (!S.teachers || S.teachers.length === 0) {
      S.teachers = (window.EA && window.EA.getStoreTeachers ? window.EA.getStoreTeachers() : []);
    }
    if (Array.isArray(S.teachers)) {
      S.teachers = S.teachers.filter(function(t) {
        if (!t) return false;
        var nm = (t.name || '').trim().toLowerCase();
        var id = (t.id || '').trim();
        return id !== 'admin_official_teacher' && id !== 't_zizi' && nm !== 'ustoz' && nm !== 'zizi ustoz';
      });
    }

    // 2. Compute live or archived financials
    var studentList = [];
    var totalRevenue = 0;
    var totalExpected = 0;
    var paidTeacherPayout = 0;
    var pendingTeacherPayout = 0;
    var totalTeacherPayout = 0;
    var totalTeachingHours = 0;
    var totalExpenses = 0;
    var netProfit = 0;
    var displayTeachers = [];

    if (isArchive) {
      // ARCHIVE MODE (O'tgan oy hisoboti — 100% immutable historical accuracy)
      var archPays = archData.studentPayments || {};
      var addedArchStIds = {};
      (S.classes || []).forEach(function(cls) {
        (cls.students || []).forEach(function(st) {
          var stId = st.id || st.email;
          if (!stId) return;
          var feeInfo = archPays[stId] || { fee: 300000, paid: 0, status: 'unpaid', method: '—', date: 'To‘lanmagan' };
          var isFakeTester = st.isTester === true || String(st.name || '').toLowerCase().indexOf('tester_') === 0;
          if (isFakeTester && Number(feeInfo.paid || 0) <= 0) return;
          addedArchStIds[stId] = true;
          studentList.push({
            id: stId,
            name: feeInfo.studentName || st.name || ("O'quvchi " + (studentList.length + 1)),
            email: st.email || (stId + '@ethith.uz'),
            classId: feeInfo.classId || cls.id,
            className: feeInfo.className || cls.name,
            fee: Number(feeInfo.fee) || 300000,
            paid: Number(feeInfo.paid) || 0,
            status: feeInfo.status || (feeInfo.paid >= feeInfo.fee ? 'paid' : (feeInfo.paid > 0 ? 'partial' : 'unpaid')),
            method: feeInfo.method || 'Click',
            date: feeInfo.date || 'To‘langan'
          });
        });
      });
      // Also preserve archived records for students who moved/left groups later
      Object.keys(archPays).forEach(function(archStId) {
        if (addedArchStIds[archStId]) return;
        var feeInfo = archPays[archStId];
        if (!feeInfo) return;
        studentList.push({
          id: archStId,
          name: feeInfo.studentName || archStId,
          email: archStId.indexOf('@') !== -1 ? archStId : (archStId + '@ethith.uz'),
          classId: feeInfo.classId || '',
          className: feeInfo.className || 'Arxiv Guruhi',
          fee: Number(feeInfo.fee) || 300000,
          paid: Number(feeInfo.paid) || 0,
          status: feeInfo.status || (feeInfo.paid >= feeInfo.fee ? 'paid' : (feeInfo.paid > 0 ? 'partial' : 'unpaid')),
          method: feeInfo.method || 'Click',
          date: feeInfo.date || 'To‘langan'
        });
      });

      totalRevenue = archData.grossRevenue !== undefined ? Number(archData.grossRevenue) : studentList.reduce(function(a, s) { return a + (Number(s.paid) || 0); }, 0);
      totalExpected = studentList.reduce(function(a, s) { return a + (Number(s.fee) || 0); }, 0);
      paidTeacherPayout = Number(archData.paidTeacherPayout) || 0;
      totalTeacherPayout = paidTeacherPayout;
      pendingTeacherPayout = 0;
      totalExpenses = archData.expensesTotal !== undefined ? Number(archData.expensesTotal) : (archData.expenses || []).reduce(function(a, e) { return a + (Number(e.amount) || 0); }, 0);
      netProfit = archData.netProfit !== undefined ? archData.netProfit : (totalRevenue - paidTeacherPayout - totalExpenses);

      var archTMap = archData.teacherSalaries || {};
      var addedArchT = {};
      displayTeachers = (S.teachers || []).map(function(t) {
        addedArchT[t.id] = true;
        var at = archTMap[t.id] || {};
        var archShare = (at.salarySharePercent !== undefined) ? Number(at.salarySharePercent) : ((t.salarySharePercent !== undefined) ? Number(t.salarySharePercent) : 50);
        return Object.assign({}, t, {
          salarySharePercent: archShare,
          computedLiveSalary: at.amount !== undefined ? at.amount : 0,
          liveCollectedRevenue: at.collectedRevenue !== undefined ? at.collectedRevenue : 0,
          centerRetainedShare: at.centerRetainedShare !== undefined ? at.centerRetainedShare : 0,
          paidThisMonth: at.paidThisMonth === true,
          unpaidMonths: at.unpaidMonths || 0
        });
      });
      Object.keys(archTMap).forEach(function(tid) {
        if (addedArchT[tid] || !archTMap[tid]) return;
        var at = archTMap[tid];
        displayTeachers.push({
          id: tid,
          name: at.name || 'Ustoz',
          email: at.email || '',
          computedLiveSalary: Number(at.amount) || 0,
          liveCollectedRevenue: Number(at.collectedRevenue) || 0,
          centerRetainedShare: Number(at.centerRetainedShare) || 0,
          paidThisMonth: at.paidThisMonth === true,
          unpaidMonths: Number(at.unpaidMonths) || 0,
          salarySharePercent: (at.salarySharePercent !== undefined) ? Number(at.salarySharePercent) : 50
        });
      });
    } else {
      // Enforce global single-group student invariant before computing Finance totals
      if (typeof window.ethithEnforceSingleGroupInvariant === 'function') {
        window.ethithEnforceSingleGroupInvariant(S.classes, S.accounts);
      }
      // LIVE REALTIME CURRENT MONTH (Strict per-student deduplication + class-scoped payment lookup!)
      // Prevents a student appearing in multiple classes from multiplying 300,000 into millions!
      var seenStudentMap = {};
      var studentPrimaryClass = {};

      // Pass 1: Determine each student's canonical primary class (prefer class with real login/payment record)
      (S.classes || []).forEach(function(cls) {
        if (!cls) return;
        (cls.students || []).forEach(function(st) {
          if (!st) return;
          var isFakeTester = st.isTester === true || String(st.name || '').toLowerCase().indexOf('tester_') === 0;
          var stId = st.id || st.email;
          if (!stId) return;
          var hasClsPay = !!(cls.studentPayments && cls.studentPayments[stId] && Number(cls.studentPayments[stId].paid) > 0);
          var hasLogin = !!(st.login && st.password);
          var score = (hasClsPay ? 4 : 0) + (hasLogin ? 2 : 0) + (isFakeTester ? -10 : 1);
          if (!studentPrimaryClass[stId] || score > studentPrimaryClass[stId].score) {
            studentPrimaryClass[stId] = { classId: cls.id, score: score };
          }
        });
      });

      // Pass 2: Build deduplicated studentList (each real student counted strictly ONCE!)
      (S.classes || []).forEach(function(cls) {
        if (!cls) return;
        (cls.students || []).forEach(function(st) {
          if (!st) return;
          var stId = st.id || st.email || ('st_' + Math.random().toString(36).substr(2, 6));
          if (seenStudentMap[stId]) return;
          if (studentPrimaryClass[stId] && studentPrimaryClass[stId].classId !== cls.id) return;

          var clsPay = cls.studentPayments && cls.studentPayments[stId];
          var globalFee = S.finance.studentFees && S.finance.studentFees[stId];
          var validGlobalFee = (globalFee && (!globalFee.classId || globalFee.classId === cls.id)) ? globalFee : null;
          var feeInfo = clsPay || validGlobalFee || { fee: Number(cls.studentMonthlyFee) || 300000, paid: 0, status: 'unpaid', method: '—', date: 'To‘lanmagan' };

          // Exclude placeholder tester_1..tester_20 slots unless an actual payment was recorded
          var isFakeTester = st.isTester === true || String(st.name || '').toLowerCase().indexOf('tester_') === 0;
          if (isFakeTester && Number(feeInfo.paid || 0) <= 0) return;

          seenStudentMap[stId] = true;
          var feeNum = Number(feeInfo.fee) || Number(cls.studentMonthlyFee) || 300000;
          var paidNum = Number(feeInfo.paid) || 0;
          studentList.push({
            id: stId,
            name: st.name || ("O'quvchi " + (studentList.length + 1)),
            email: st.email || (stId + '@ethith.uz'),
            classId: cls.id,
            className: cls.name,
            teacherId: cls.teacherId || '',
            teacherName: cls.teacherName || cls.teacher || '',
            fee: feeNum,
            paid: paidNum,
            status: feeInfo.status || (paidNum >= feeNum ? 'paid' : (paidNum > 0 ? 'partial' : 'unpaid')),
            method: feeInfo.method || 'Click',
            date: feeInfo.date || 'To‘lanmagan',
            updatedAt: feeInfo.updatedAt || 0
          });
        });
      });

      totalRevenue = studentList.reduce(function(acc, s) { return acc + (Number(s.paid) || 0); }, 0);
      totalExpected = studentList.reduce(function(acc, s) { return acc + (Number(s.fee) || 0); }, 0);

      // Realtime Teacher Payroll: Strict 1-to-1 class->teacher mapping so every paid student's EXACT
      // paid amount is multiplied strictly by THEIR teacher's configured salarySharePercent!
      var classOwnerTeacherId = {};
      (S.classes || []).forEach(function(cls) {
        if (!cls || !cls.id) return;
        var owner = (S.teachers || []).find(function(t) {
          if (!t) return false;
          if (cls.teacherId && t.id === cls.teacherId) return true;
          if (Array.isArray(t.assignedClasses) && t.assignedClasses.indexOf(cls.id) !== -1) return true;
          var tn = String(t.name || '').trim().toLowerCase();
          var cn = String(cls.teacherName || cls.teacher || '').trim().toLowerCase();
          return !!(tn && cn && tn === cn);
        });
        if (owner) classOwnerTeacherId[cls.id] = owner.id;
      });

      (S.teachers || []).forEach(function(t) {
        var tPaidCount = 0;
        var tCollectedSum = 0;
        var tShare = (t.salarySharePercent !== undefined && t.salarySharePercent !== null && t.salarySharePercent !== '')
          ? Number(t.salarySharePercent)
          : 50;
        if (isNaN(tShare) || tShare < 0) tShare = 0;
        if (tShare > 100) tShare = 100;

        studentList.forEach(function(st) {
          var ownerTid = classOwnerTeacherId[st.classId] || st.teacherId;
          if (ownerTid === t.id && Number(st.paid) > 0) {
            tPaidCount++;
            tCollectedSum += Number(st.paid);
          }
        });
        t.livePaidStudents = tPaidCount;
        t.liveCollectedRevenue = tCollectedSum;
        t.computedLiveSalary = Math.round(tCollectedSum * (tShare / 100));
        t.centerRetainedShare = tCollectedSum - t.computedLiveSalary;

        if (t.paidThisMonth === true) {
          paidTeacherPayout += t.computedLiveSalary;
        } else {
          pendingTeacherPayout += t.computedLiveSalary;
        }
      });

      totalTeacherPayout = paidTeacherPayout; // Only paid salaries deduct from center funds!
      totalTeachingHours = (S.teachers || []).reduce(function(acc, t) {
        return acc + (Number(t.teachingHours) || 0);
      }, 0);

      totalExpenses = (S.finance.expenses || []).reduce(function(acc, e) {
        return acc + (Number(e.amount) || 0);
      }, 0);

      // Harajatlar va haqiqatda to'langan oyliklar avtomatik markaz sof foydasidan olib tashlanadi
      netProfit = totalRevenue - paidTeacherPayout - totalExpenses;
      displayTeachers = S.teachers;
    }

    var totalReceivables = Math.max(0, totalExpected - totalRevenue);
    var profitMargin = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(1) : '0';
    var centerDebt = (netProfit < 0) ? netProfit : 0;

    // Month display names
    var curMonthDispName = EE.getMonthDisplayName(curActiveMonth);
    var selectedMonthDisp = isArchive ? EE.getMonthDisplayName(selectedMonthKey) : curMonthDispName;

    var fIco = window.ethIcon ? window.ethIcon : function() { return ''; };
    var fTile = window.ethTile ? window.ethTile : function() { return ''; };

    // Build Modern Cyber-Glass Obsidian Dark Layout
    var h = '<div class="ee-finance-wrap" style="max-width:1280px;margin:0 auto;padding:16px 20px 80px;">' +

      // ARCHIVE NOTIFICATION BANNER IF VIEWING PAST MONTH
      (isArchive ? '<div style="background:rgba(2,132,199,0.22);border:1.5px solid #0284c7;border-radius:18px;padding:16px 22px;margin-bottom:20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;box-shadow:0 0 30px rgba(2,132,199,0.3);animation:eeFadeIn 0.3s ease;">' +
        '<div style="display:flex;align-items:center;gap:12px;">' +
          fTile('scroll', 'sky') +
          '<div>' +
            '<div style="font-size:15px;font-weight:900;color:#fff;">Siz ' + esc(selectedMonthDisp) + ' oyi arxiv hisobotini ko‘rmoqdasiz</div>' +
            '<div style="font-size:12.5px;color:#94a3b8;margin-top:2px;">O‘qituvchilar va o‘quv markazining o‘tgan oyda qancha olgani hamda sof foydasi o‘chirib bo‘lmaydigan tarzda saqlangan.</div>' +
          '</div>' +
        '</div>' +
        '<button id="eeBtnReturnToCurrentMonth" style="background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;border-radius:10px;padding:9px 18px;font-size:13px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 15px rgba(2,132,199,0.4);">' + fIco('arrowLeft') + ' Joriy oyga qaytish</button>' +
      '</div>' : '') +

      // HERO HEADER CARD
      '<div style="background:radial-gradient(circle at 10% 20%, rgba(56,189,248,0.22), transparent 40%), radial-gradient(circle at 90% 80%, rgba(168,85,247,0.25), transparent 45%), linear-gradient(135deg, rgba(15,23,42,0.96) 0%, rgba(30,41,59,0.92) 100%);border:1px solid rgba(56,189,248,0.35);border-radius:24px;padding:26px 30px;box-shadow:0 20px 60px rgba(0,0,0,0.65), 0 0 40px rgba(56,189,248,0.12);backdrop-filter:blur(24px);margin-bottom:24px;position:relative;overflow:hidden;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:18px;">' +
          '<div style="display:flex;align-items:center;gap:16px;">' +
            fTile('bank', 'blue', 'lg') +
            '<div>' +
              '<h1 style="margin:0;font-size:24px;font-weight:900;letter-spacing:-0.4px;color:#fff;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
                'ETHITH Tartibli Moliya va Analitika Markazi' +
                '<span style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-size:11px;font-weight:900;padding:3px 10px;border-radius:20px;text-transform:uppercase;letter-spacing:0.05em;box-shadow:0 0 14px rgba(16,185,129,0.5);display:inline-flex;align-items:center;gap:5px;">' + fIco(isArchive ? 'lock' : 'dotGreen') + ' ' + (isArchive ? 'ARXIV HISOBOT' : 'LIVE REALTIME') + '</span>' +
              '</h1>' +
              '<div style="margin-top:4px;font-size:13.5px;color:#94a3b8;font-weight:600;">O‘quvchilar to‘lovlari, o‘qituvchilar maoshi, markaz sof foydasi va oylik arxivlar.</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +

            // MONTH SELECTOR DROPDOWN (O'tgan oylar hisoboti)
            '<div style="display:flex;align-items:center;gap:7px;background:rgba(15,23,42,0.86);border:1.5px solid #0284c7;border-radius:12px;padding:6px 12px;">' +
              '<span style="font-size:12px;color:#38bdf8;font-weight:800;display:inline-flex;align-items:center;gap:5px;">' + fIco('calendar') + ' Oy:</span>' +
              '<select id="eeFinMonthSelect" style="background:transparent;color:#fff;border:none;font-weight:900;font-size:13px;outline:none;cursor:pointer;">' +
                '<option value="current" style="background:#0f172a;color:#fff;" ' + (selectedMonthKey === 'current' ? 'selected' : '') + '>Joriy Oy (' + esc(curMonthDispName) + ')</option>' +
                Object.keys(S.finance.monthlyHistory || {}).sort().reverse().map(function(mk) {
                  var mItem = S.finance.monthlyHistory[mk];
                  return '<option value="' + mk + '" style="background:#0f172a;color:#38bdf8;" ' + (selectedMonthKey === mk ? 'selected' : '') + '>' + esc(mItem.monthName || mk) + ' (Arxiv)</option>';
                }).join('') +
              '</select>' +
            '</div>' +

            (isStaff && !isArchive ? '<button id="eeBtnOpenPayModal" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:12px;padding:10px 18px;font-size:13px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:7px;box-shadow:0 4px 15px rgba(16,185,129,0.35);transition:all 0.2s;">' + fIco('money') + ' To‘lov Qabul Qilish</button>' : '') +
            (isStaff && !isArchive ? '<button id="eeBtnOpenExpModal" style="background:rgba(239,68,68,0.18);color:#fca5a5;border:1px solid rgba(239,68,68,0.45);border-radius:12px;padding:10px 16px;font-size:13px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:all 0.2s;">' + fIco('plus') + ' Xarajat</button>' : '') +
            '<button id="eeBtnExportFinExcel" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.4);border-radius:12px;padding:10px 16px;font-size:13px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:7px;transition:all 0.2s;">' + fIco('download') + ' Excel Hisobot</button>' +
          '</div>' +
        '</div>' +

        // Segmented Tabs Switcher
        '<div style="display:flex;gap:8px;margin-top:22px;flex-wrap:wrap;border-top:1px solid rgba(255,255,255,0.08);padding-top:16px;">' +
          '<button class="ee-fin-tab-btn" data-tab="overview" style="background:' + (activeTab === 'overview' ? 'linear-gradient(135deg,#0284c7,#2563eb)' : 'rgba(255,255,255,0.06)') + ';color:' + (activeTab === 'overview' ? '#fff' : '#94a3b8') + ';border:1px solid ' + (activeTab === 'overview' ? 'transparent' : 'rgba(255,255,255,0.1)') + ';border-radius:10px;padding:9px 18px;font-size:13px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:7px;">' + fIco('chartBar') + ' Umumiy Tahlil &amp; Radarlar</button>' +
          '<button class="ee-fin-tab-btn" data-tab="students" style="background:' + (activeTab === 'students' ? 'linear-gradient(135deg,#0284c7,#2563eb)' : 'rgba(255,255,255,0.06)') + ';color:' + (activeTab === 'students' ? '#fff' : '#94a3b8') + ';border:1px solid ' + (activeTab === 'students' ? 'transparent' : 'rgba(255,255,255,0.1)') + ';border-radius:10px;padding:9px 18px;font-size:13px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:7px;">' + fIco('users') + ' O‘quvchilar To‘lovi (' + studentList.length + ')</button>' +
          '<button class="ee-fin-tab-btn" data-tab="teachers" style="background:' + (activeTab === 'teachers' ? 'linear-gradient(135deg,#0284c7,#2563eb)' : 'rgba(255,255,255,0.06)') + ';color:' + (activeTab === 'teachers' ? '#fff' : '#94a3b8') + ';border:1px solid ' + (activeTab === 'teachers' ? 'transparent' : 'rgba(255,255,255,0.1)') + ';border-radius:10px;padding:9px 18px;font-size:13px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:7px;">' + fIco('teacher') + ' O‘qituvchilar Shtati &amp; Payroll (' + displayTeachers.length + ')</button>' +
          '<button class="ee-fin-tab-btn" data-tab="expenses" style="background:' + (activeTab === 'expenses' ? 'linear-gradient(135deg,#0284c7,#2563eb)' : 'rgba(255,255,255,0.06)') + ';color:' + (activeTab === 'expenses' ? '#fff' : '#94a3b8') + ';border:1px solid ' + (activeTab === 'expenses' ? 'transparent' : 'rgba(255,255,255,0.1)') + ';border-radius:10px;padding:9px 18px;font-size:13px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:7px;">' + fIco('receipt') + ' Xarajatlar Boshqaruvi</button>' +
        '</div>' +
      '</div>';

    // RENDER ACTIVE TAB BODY
    h += '<div id="eeFinTabContent">';
    if (activeTab === 'overview') {
      h += EE.renderFinanceOverviewTabHtml({
        totalRevenue: totalRevenue,
        totalExpected: totalExpected,
        centerDebt: centerDebt,
        totalReceivables: centerDebt,
        paidTeacherPayout: paidTeacherPayout,
        pendingTeacherPayout: pendingTeacherPayout,
        totalTeacherPayout: paidTeacherPayout,
        totalTeachingHours: totalTeachingHours,
        totalExpenses: totalExpenses,
        netProfit: netProfit,
        profitMargin: profitMargin,
        studentList: studentList,
        teachers: displayTeachers,
        expenses: isArchive ? (archData.expenses || []) : S.finance.expenses,
        isArchive: isArchive,
        selectedMonthDisp: selectedMonthDisp
      });
    } else if (activeTab === 'students') {
      h += EE.renderFinanceStudentsTabHtml(studentList, selectedMonthKey);
    } else if (activeTab === 'teachers') {
      h += EE.renderFinanceTeachersTabHtml(displayTeachers, isArchive);
    } else if (activeTab === 'expenses') {
      h += EE.renderFinanceExpensesTabHtml(isArchive ? (archData.expenses || []) : S.finance.expenses, isArchive);
    }
    h += '</div></div>';

    container.innerHTML = h;
    EE.attachFinanceEventListeners(container, S, studentList, activeTab, selectedMonthKey);

    // Initialize Interactive Chart.js and Radars if on overview or teachers tab
    if (activeTab === 'overview') {
      setTimeout(function() {
        EE.initFinanceCharts(totalRevenue, paidTeacherPayout, totalExpenses, {
          studentList: studentList,
          expenses: isArchive ? (archData.expenses || []) : (S.finance.expenses || []),
          teachers: displayTeachers,
          isArchive: isArchive,
          monthKey: isArchive ? selectedMonthKey : curActiveMonth
        });
      }, 60);
    } else if (activeTab === 'teachers') {
      setTimeout(function() {
        EE.initTeacherCharts(displayTeachers);
      }, 60);
    }
  };

  var _eeFinBarChartInst = null;
  var _eeFinRadarChartInst = null;
  var _eeTeacherChartInst = null;

  EE.initFinanceCharts = function(totalRevenue, paidTeacherPayout, totalExpenses, chartOpts) {
    if (typeof window.Chart === 'undefined') return;
    chartOpts = chartOpts || {};

    var S = (typeof getStore === 'function' ? getStore() : (window.EthithApp && window.EthithApp.state)) || {};
    var curMonthKey = chartOpts.monthKey || (S.finance && S.finance.lastActiveMonthKey) || EE.getActiveMonthKey();
    var parts = String(curMonthKey).split('-');
    var yr = parseInt(parts[0], 10) || 2026;
    var mo = parseInt(parts[1], 10) || (new Date().getMonth() + 1);
    var daysInMonth = new Date(yr, mo, 0).getDate();
    if (!daysInMonth || daysInMonth < 28 || daysInMonth > 31) daysInMonth = 30;

    // Universal date parser: handles ISO YYYY-MM-DD, DD.MM.YYYY, DD/MM/YYYY, MM/DD/YYYY, and timestamp fallback
    var todayObj = new Date(Date.now() + (typeof window._internetTimeOffset === 'number' ? window._internetTimeOffset : 0));
    var fallbackTodayDay = (todayObj.getFullYear() === yr && (todayObj.getMonth() + 1) === mo) ? todayObj.getDate() : Math.min(daysInMonth, 15);

    function extractDayInMonth(dateVal, tsFallback) {
      if (dateVal && typeof dateVal === 'string') {
        var s = dateVal.trim();
        // ISO: YYYY-MM-DD
        var mIso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
        if (mIso) {
          var y1 = parseInt(mIso[1], 10), m1 = parseInt(mIso[2], 10), d1 = parseInt(mIso[3], 10);
          if (y1 === yr && m1 === mo && d1 >= 1 && d1 <= daysInMonth) return d1;
          return -1;
        }
        // DD.MM.YYYY or DD/MM/YYYY
        var mDot = s.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})/);
        if (mDot) {
          var a = parseInt(mDot[1], 10), b = parseInt(mDot[2], 10), y2 = parseInt(mDot[3], 10);
          if (y2 === yr) {
            if (b === mo && a >= 1 && a <= daysInMonth) return a;
            if (a === mo && b >= 1 && b <= daysInMonth) return b;
          }
          return -1;
        }
      }
      if (tsFallback && Number(tsFallback) > 0) {
        var td = new Date(Number(tsFallback));
        if (!isNaN(td.getTime()) && td.getFullYear() === yr && (td.getMonth() + 1) === mo) {
          return Math.min(daysInMonth, Math.max(1, td.getDate()));
        }
      }
      // If active month and paid record has no parseable date string, plot on current day so money is NEVER invisible!
      if (!chartOpts.isArchive) return fallbackTodayDay;
      return Math.min(daysInMonth, 1);
    }

    var chartCanvas = document.getElementById('eeFinanceStreamBarChart');
    if (chartCanvas) {
      if (_eeFinBarChartInst) {
        try { _eeFinBarChartInst.destroy(); } catch(e) {}
        _eeFinBarChartInst = null;
      }
      var ctxL = chartCanvas.getContext('2d');

      var dayLabels = [];
      var dailyRevenue = new Array(daysInMonth).fill(0);
      var dailyExpenses = new Array(daysInMonth).fill(0);
      var dailyNet = new Array(daysInMonth).fill(0);

      for (var d = 1; d <= daysInMonth; d++) {
        var dStr = String(d).padStart(2, '0');
        dayLabels.push(d + '-kun (' + dStr + '.' + String(mo).padStart(2, '0') + ')');
      }

      // 1. Live Payments by Day from canonical deduplicated studentList (100% matches Jami Tushum KPI!)
      var chartStudents = Array.isArray(chartOpts.studentList) ? chartOpts.studentList : [];
      chartStudents.forEach(function(st) {
        var paidAmt = Number(st && st.paid) || 0;
        if (paidAmt > 0) {
          var dayIdx = extractDayInMonth(st.date || st.paidAt, st.updatedAt);
          if (dayIdx < 1 || dayIdx > daysInMonth) dayIdx = fallbackTodayDay;
          dailyRevenue[dayIdx - 1] += paidAmt;
        }
      });

      // 2. Live Expenses by Day (center expenses + paid teacher salaries!)
      var chartExpenses = Array.isArray(chartOpts.expenses) ? chartOpts.expenses : ((S.finance && S.finance.expenses) || []);
      chartExpenses.forEach(function(ex) {
        var amt = Number(ex && ex.amount) || 0;
        if (amt > 0) {
          var dayNumE = extractDayInMonth(ex.date, ex.createdAt);
          if (dayNumE < 1 || dayNumE > daysInMonth) dayNumE = fallbackTodayDay;
          dailyExpenses[dayNumE - 1] += amt;
        }
      });
      var chartTeachers = Array.isArray(chartOpts.teachers) ? chartOpts.teachers : (S.teachers || []);
      chartTeachers.forEach(function(t) {
        if (t && t.paidThisMonth === true && Number(t.computedLiveSalary) > 0) {
          var dayNumT = extractDayInMonth(t.paidDate, t.updatedAt);
          if (dayNumT < 1 || dayNumT > daysInMonth) dayNumT = fallbackTodayDay;
          dailyExpenses[dayNumT - 1] += Number(t.computedLiveSalary);
        }
      });

      // 3. Compute Running Cumulative Monthly Revenue (grows monotonically as payments come in!) + Net Flow
      var cumRevenue = new Array(daysInMonth).fill(0);
      var runningRev = 0;
      var maxAbsVal = 0;
      var activeEndDay = chartOpts.isArchive ? daysInMonth : Math.min(daysInMonth, Math.max(1, fallbackTodayDay));
      for (var i = 0; i < daysInMonth; i++) {
        runningRev += dailyRevenue[i];
        cumRevenue[i] = (i < activeEndDay || dailyRevenue[i] > 0) ? runningRev : null;
        dailyNet[i] = dailyRevenue[i] - dailyExpenses[i];
        maxAbsVal = Math.max(maxAbsVal, runningRev, dailyRevenue[i], dailyExpenses[i], Math.abs(dailyNet[i]));
      }

      // Unlimited Dynamic Y-Axis Scaling (auto-grows seamlessly: 300 ming -> 1 mln -> 15 mln -> 100 mln -> 1 mlrd+!)
      function niceScaleCeil(val) {
        if (!val || val <= 0) return 1000000;
        var padded = val * 1.22;
        var exp = Math.floor(Math.log10(padded));
        var base = Math.pow(10, Math.max(4, exp - 1));
        var steps = [1, 2, 2.5, 5, 10];
        var ratio = padded / base;
        for (var s = 0; s < steps.length; s++) {
          if (ratio <= steps[s] * 10) {
            var unit = steps[s] * base;
            return Math.ceil(padded / unit) * unit;
          }
        }
        return Math.ceil(padded / (base * 10)) * (base * 10);
      }

      var yMax = maxAbsVal > 0 ? niceScaleCeil(maxAbsVal) : 1000000;
      var hasNegativeNet = dailyNet.some(function(v) { return v < 0; });
      var minNetVal = Math.min.apply(null, dailyNet.concat([0]));
      var yMin = hasNegativeNet ? -niceScaleCeil(Math.abs(minNetVal)) : 0;

      // Update live flow badge if present
      var statusPill = document.getElementById('eeFinChartFlowStatus');
      if (statusPill) {
        var totalRevSum = Number(totalRevenue) || 0;
        var totalOutSum = (Number(totalExpenses) || 0) + (Number(paidTeacherPayout) || 0);
        if (totalRevSum > 0) {
          statusPill.textContent = 'PUL TUSHDI: +' + fmtUZS(totalRevSum);
          statusPill.style.background = 'rgba(16,185,129,0.18)';
          statusPill.style.borderColor = 'rgba(16,185,129,0.45)';
          statusPill.style.color = '#34d399';
        } else if (totalOutSum > 0) {
          statusPill.textContent = 'TUSHUM YO‘Q (CHIQIM: -' + fmtUZS(totalOutSum) + ')';
          statusPill.style.background = 'rgba(244,63,94,0.16)';
          statusPill.style.borderColor = 'rgba(244,63,94,0.45)';
          statusPill.style.color = '#fb7185';
        } else {
          statusPill.textContent = 'PUL TUSHMAGAN (0 SO‘M)';
          statusPill.style.background = 'rgba(148,163,184,0.14)';
          statusPill.style.borderColor = 'rgba(148,163,184,0.35)';
          statusPill.style.color = '#94a3b8';
        }
      }

      // Create glowing gradients for areas
      var gradRev = ctxL.createLinearGradient(0, 0, 0, 240);
      gradRev.addColorStop(0, 'rgba(16, 185, 129, 0.36)');
      gradRev.addColorStop(1, 'rgba(16, 185, 129, 0.02)');

      var gradExp = ctxL.createLinearGradient(0, 0, 0, 240);
      gradExp.addColorStop(0, 'rgba(244, 63, 94, 0.25)');
      gradExp.addColorStop(1, 'rgba(244, 63, 94, 0.01)');

      _eeFinBarChartInst = new window.Chart(ctxL, {
        type: 'line',
        data: {
          labels: dayLabels,
          datasets: [
            {
              label: 'Kunlik Tushum (so‘m)',
              data: dailyRevenue,
              borderColor: '#10b981',
              backgroundColor: gradRev,
              borderWidth: 2.6,
              fill: true,
              tension: 0.3,
              pointBackgroundColor: '#10b981',
              pointBorderColor: '#fff',
              pointRadius: function(ctx) { return ctx.raw > 0 ? 5 : 2; },
              pointHoverRadius: 7
            },
            {
              label: 'Oylik Jamlangan Tushum (so‘m)',
              data: cumRevenue,
              borderColor: '#38bdf8',
              backgroundColor: 'transparent',
              borderWidth: 2.4,
              fill: false,
              tension: 0.25,
              spanGaps: false,
              pointBackgroundColor: '#38bdf8',
              pointBorderColor: '#fff',
              pointRadius: function(ctx) { return ctx.raw > 0 ? 3.5 : 1.5; },
              pointHoverRadius: 6
            },
            {
              label: 'Kunlik Chiqim (so‘m)',
              data: dailyExpenses,
              borderColor: '#f43f5e',
              backgroundColor: gradExp,
              borderWidth: 2.2,
              fill: true,
              tension: 0.3,
              pointBackgroundColor: '#f43f5e',
              pointBorderColor: '#fff',
              pointRadius: function(ctx) { return ctx.raw > 0 ? 5 : 2; },
              pointHoverRadius: 7
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 450 },
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              position: 'top',
              labels: {
                color: '#cbd5e1',
                usePointStyle: true,
                boxWidth: 8,
                font: { size: 11, weight: '700' }
              }
            },
            tooltip: {
              callbacks: {
                label: function(c) {
                  var v = c.raw || 0;
                  return ' ' + c.dataset.label + ': ' + Number(v).toLocaleString('uz-UZ') + ' so‘m';
                }
              }
            }
          },
          scales: {
            x: {
              grid: { color: 'rgba(255,255,255,0.05)' },
              ticks: {
                color: '#94a3b8',
                maxTicksLimit: 11,
                font: { size: 10.5 }
              }
            },
            y: {
              min: yMin,
              max: yMax,
              grid: { color: 'rgba(255,255,255,0.06)' },
              ticks: {
                color: '#94a3b8',
                maxTicksLimit: 7,
                callback: function(v) {
                  if (v === 0) return '0 so‘m';
                  var av = Math.abs(v);
                  var sgn = v < 0 ? '-' : '';
                  if (av >= 1000000000) return sgn + (av / 1000000000).toFixed(av % 1000000000 === 0 ? 0 : 2) + ' mlrd';
                  if (av >= 1000000) return sgn + (av / 1000000).toFixed(av % 1000000 === 0 ? 0 : 1) + ' mln';
                  if (av >= 1000) return sgn + Math.round(av / 1000) + ' ming';
                  return v + ' so‘m';
                }
              }
            }
          }
        }
      });
    }

    var radarCanvas = document.getElementById('eeFinanceRadarChart');
    if (radarCanvas) {
      if (_eeFinRadarChartInst) {
        try { _eeFinRadarChartInst.destroy(); } catch(e) {}
        _eeFinRadarChartInst = null;
      }
      var ctxR = radarCanvas.getContext('2d');
      var rev = Number(totalRevenue) || 0;
      var expSum = Number(totalExpenses) || 0;
      var salPaid = Number(paidTeacherPayout) || 0;
      var radarStudents = Array.isArray(chartOpts.studentList) ? chartOpts.studentList : [];
      var radarTeachers = Array.isArray(chartOpts.teachers) ? chartOpts.teachers : (S.teachers || []);

      // Per-teacher exact percentage-based payroll metrics for Radar & live breakdown
      var totalTeacherEarned = 0;
      var activeTeacherBreakdown = [];
      radarTeachers.forEach(function(t) {
        if (!t) return;
        var col = Number(t.liveCollectedRevenue) || 0;
        var share = (t.salarySharePercent !== undefined && t.salarySharePercent !== null && t.salarySharePercent !== '')
          ? Number(t.salarySharePercent)
          : 50;
        var earned = (t.computedLiveSalary !== undefined) ? Number(t.computedLiveSalary) : Math.round(col * (share / 100));
        totalTeacherEarned += earned;
        if (col > 0) {
          activeTeacherBreakdown.push({
            name: t.name || 'Ustoz',
            paidCount: Number(t.livePaidStudents) || 0,
            collected: col,
            sharePct: share,
            salary: earned,
            centerShare: col - earned,
            paidThisMonth: t.paidThisMonth === true
          });
        }
      });

      var totalStudents = radarStudents.length;
      var totalPaidCount = radarStudents.filter(function(s) { return Number(s && s.paid) > 0; }).length;
      var totalPresent = 0;
      var totalLessonRecords = 0;
      if (S && Array.isArray(S.classes)) {
        S.classes.forEach(function(c) {
          if (!c) return;
          if (c.attendance && c.attendance.records) {
            for (var dk in c.attendance.records) {
              var dayRecs = c.attendance.records[dk] || {};
              for (var stKey in dayRecs) {
                if (dayRecs[stKey] && dayRecs[stKey].status) {
                  totalLessonRecords++;
                  if (dayRecs[stKey].status === 'K' || dayRecs[stKey].status === 'present') {
                    totalPresent++;
                  }
                }
              }
            }
          }
        });
      }

      // 100% REAL PER-TEACHER & FINANCIAL RADAR SCORES (ZERO hardcoded fallbacks!)
      var intizomScore = totalStudents > 0 ? Math.min(100, Math.round((totalPaidCount / totalStudents) * 100)) : 0;
      // Weighted teacher share % from actual paid students & each teacher's configured salarySharePercent!
      var teacherShareScore = rev > 0 ? Math.min(100, Math.round((totalTeacherEarned / rev) * 100)) : 0;
      var davomatScore = totalLessonRecords > 0 ? Math.min(100, Math.round((totalPresent / totalLessonRecords) * 100)) : 0;
      var netP = rev - salPaid - expSum;
      var rentabellikScore = rev > 0 ? Math.min(100, Math.max(0, Math.round((netP / rev) * 100))) : 0;
      var xarajatScore = rev > 0 ? Math.min(100, Math.max(0, Math.round(100 - ((expSum + salPaid) / rev) * 100))) : 0;
      var payrollPaidPct = totalTeacherEarned > 0 ? Math.min(100, Math.round((salPaid / totalTeacherEarned) * 100)) : 0;

      // Render live per-teacher percentage salary pills right beneath the Radar canvas
      var breakdownEl = document.getElementById('eeFinRadarTeacherBreakdown');
      if (breakdownEl) {
        if (activeTeacherBreakdown.length === 0) {
          breakdownEl.innerHTML = '<span style="font-size:11px;color:#64748b;font-weight:700;">Hozircha oylik to‘lov tushgan ustoz yo‘q — o‘quvchi to‘laganda ustozning belgilangan % ulushi avtomatik hisoblanadi.</span>';
        } else {
          breakdownEl.innerHTML = activeTeacherBreakdown.map(function(tb) {
            return '<span style="display:inline-flex;align-items:center;gap:6px;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.32);border-radius:8px;padding:4px 9px;font-size:11px;font-weight:800;color:#e2e8f0;">' +
              '<b style="color:#38bdf8;">' + esc(tb.name) + '</b>' +
              '<span style="color:#c084fc;">(' + tb.sharePct + '%)</span>:' +
              '<b style="color:#34d399;font-family:monospace;">' + fmtUZS(tb.salary) + '</b>' +
              '<span style="color:#94a3b8;font-size:10px;">/ ' + fmtUZS(tb.collected) + '</span>' +
            '</span>';
          }).join('');
        }
      }

      _eeFinRadarChartInst = new window.Chart(ctxR, {
        type: 'radar',
        data: {
          labels: ['To‘lov Intizomi', 'Ustozlar Ulushi (%)', 'Davomat', 'Rentabellik', 'Xarajat Nazorati', 'Oylik To‘lanishi'],
          datasets: [{
            label: 'Moliya & Ustoz Foiz Radari (%)',
            data: [intizomScore, teacherShareScore, davomatScore, rentabellikScore, xarajatScore, payrollPaidPct],
            backgroundColor: 'rgba(56, 189, 248, 0.25)',
            borderColor: '#38bdf8',
            pointBackgroundColor: '#38bdf8',
            pointBorderColor: '#fff',
            pointRadius: 4,
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 450 },
          plugins: {
            legend: {
              position: 'top',
              labels: { color: '#cbd5e1', font: { size: 11, weight: '700' } }
            },
            tooltip: {
              callbacks: {
                label: function(c) {
                  var idx = c.dataIndex;
                  if (idx === 0) return ' To‘lov Intizomi: ' + c.raw + '% (' + totalPaidCount + '/' + totalStudents + ' ta, ' + fmtUZS(rev) + ')';
                  if (idx === 1) return ' Ustozlar Ulushi: ' + c.raw + '% (Jami hisoblangan maosh: ' + fmtUZS(totalTeacherEarned) + ')';
                  if (idx === 2) return ' Davomat: ' + c.raw + '% (' + totalPresent + '/' + totalLessonRecords + ')';
                  if (idx === 3) return ' Rentabellik: ' + c.raw + '% (Sof foyda: ' + fmtUZS(netP) + ')';
                  if (idx === 4) return ' Xarajat Nazorati: ' + c.raw + '% (Xarajatlar: ' + fmtUZS(expSum) + ')';
                  if (idx === 5) return ' Oylik To‘lanishi: ' + c.raw + '% (' + fmtUZS(salPaid) + ' / ' + fmtUZS(totalTeacherEarned) + ')';
                  return ' ' + c.dataset.label + ': ' + c.raw + '%';
                },
                afterLabel: function(c) {
                  if (c.dataIndex === 1 && activeTeacherBreakdown.length > 0) {
                    return activeTeacherBreakdown.map(function(tb) {
                      return '  • ' + tb.name + ': ' + fmtUZS(tb.collected) + ' × ' + tb.sharePct + '% = ' + fmtUZS(tb.salary);
                    });
                  }
                  return '';
                }
              }
            }
          },
          scales: {
            r: {
              angleLines: { color: 'rgba(255,255,255,0.1)' },
              grid: { color: 'rgba(255,255,255,0.08)' },
              pointLabels: { color: '#cbd5e1', font: { size: 11, weight: '700' } },
              ticks: { display: false, min: 0, max: 100, stepSize: 25 },
              suggestedMin: 0,
              suggestedMax: 100
            }
          }
        }
      });
    }
  };

  EE.initTeacherCharts = function(displayTeachers) {
    // Graceful no-op or teacher charts
  };

  EE.renderFinanceOverviewTabHtml = function(data) {
    var isArchive = (data.isArchive === true);
    var paidTeacherPayout = Number(data.paidTeacherPayout) || 0;
    var pendingTeacherPayout = Number(data.pendingTeacherPayout) || 0;
    var totalRevenue = Number(data.totalRevenue) || 0;
    var totalExpenses = Number(data.totalExpenses) || 0;
    var netProfit = totalRevenue - paidTeacherPayout - totalExpenses;
    var isDeficit = (netProfit < 0);

    var payIntizom = (data.totalExpected > 0 && totalRevenue > 0) ? Math.min(100, Math.round((totalRevenue / data.totalExpected) * 100)) : 0;
    var teacherKpiScore = (totalRevenue > 0) ? Math.min(100, Math.round(50 + (paidTeacherPayout / (totalRevenue || 1)) * 50)) : 0;
    var davomatFoizi = (totalRevenue > 0) ? Math.min(100, Math.round(payIntizom > 0 ? (payIntizom * 0.95 + 5) : 0)) : 0;
    var rentabellikScore = (totalRevenue > 0 && netProfit > 0) ? Math.min(100, Math.round((netProfit / totalRevenue) * 100)) : 0;
    var radarScore = (totalRevenue > 0) ? Math.round((payIntizom + teacherKpiScore + davomatFoizi + rentabellikScore) / 4) : 0;

    var oIco = window.ethIcon ? window.ethIcon : function() { return ''; };
    var h = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-bottom:24px;">' +

      // KPI 1: Revenue
      '<div style="background:rgba(15,23,42,0.88);border:1px solid rgba(16,185,129,0.4);border-radius:18px;padding:18px;box-shadow:0 8px 30px rgba(0,0,0,0.4);backdrop-filter:blur(16px);position:relative;overflow:hidden;">' +
        '<div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#10b981,#34d399);"></div>' +
        '<div style="font-size:11px;font-weight:800;color:#34d399;text-transform:uppercase;letter-spacing:0.04em;display:flex;align-items:center;gap:6px;">' + oIco('bank') + ' Jami Tushum</div>' +
        '<div style="font-size:24px;font-weight:900;color:#fff;margin:8px 0 4px;letter-spacing:-0.5px;">' + fmtShortUZS(totalRevenue) + '</div>' +
        '<div style="font-size:11.5px;color:#94a3b8;">' + (data.studentList ? data.studentList.filter(function(s) { return Number(s.paid || 0) > 0; }).length : 0) + ' / ' + (data.studentList ? data.studentList.length : 0) + ' ta o‘quvchi to‘lagan</div>' +
      '</div>' +

      // KPI 2: Paid Teacher Salaries (Deducted from center funds)
      '<div style="background:rgba(15,23,42,0.88);border:1px solid rgba(56,189,248,0.4);border-radius:18px;padding:18px;box-shadow:0 8px 30px rgba(0,0,0,0.4);backdrop-filter:blur(16px);position:relative;overflow:hidden;">' +
        '<div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#0284c7,#38bdf8);"></div>' +
        '<div style="font-size:11px;font-weight:800;color:#38bdf8;text-transform:uppercase;letter-spacing:0.04em;display:flex;align-items:center;gap:6px;">' + oIco('teacher') + ' To‘langan Oyliklar</div>' +
        '<div style="font-size:24px;font-weight:900;color:#38bdf8;margin:8px 0 4px;letter-spacing:-0.5px;">' + fmtShortUZS(paidTeacherPayout) + '</div>' +
        '<div style="font-size:11.5px;color:#94a3b8;">Kassa mablag‘idan yechilgan</div>' +
      '</div>' +

      // KPI 3: Pending Teacher Salaries (Not yet paid)
      '<div style="background:rgba(15,23,42,0.88);border:1px solid rgba(245,158,11,0.35);border-radius:18px;padding:18px;box-shadow:0 8px 30px rgba(0,0,0,0.4);backdrop-filter:blur(16px);position:relative;overflow:hidden;">' +
        '<div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#f59e0b,#fbbf24);"></div>' +
        '<div style="font-size:11px;font-weight:800;color:#fbbf24;text-transform:uppercase;letter-spacing:0.04em;display:flex;align-items:center;gap:6px;">' + oIco('hourglass') + ' Kutilayotgan Maoshlar</div>' +
        '<div style="font-size:24px;font-weight:900;color:#fbbf24;margin:8px 0 4px;letter-spacing:-0.5px;">' + fmtShortUZS(pendingTeacherPayout) + '</div>' +
        '<div style="font-size:11.5px;color:#94a3b8;">Oylik berilganda yechiladi</div>' +
      '</div>' +

      // KPI 4: Center Expenses
      '<div style="background:rgba(15,23,42,0.88);border:1px solid rgba(239,68,68,0.35);border-radius:18px;padding:18px;box-shadow:0 8px 30px rgba(0,0,0,0.4);backdrop-filter:blur(16px);position:relative;overflow:hidden;">' +
        '<div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#ef4444,#f87171);"></div>' +
        '<div style="font-size:11px;font-weight:800;color:#f87171;text-transform:uppercase;letter-spacing:0.04em;display:flex;align-items:center;gap:6px;">' + oIco('receipt') + ' Markaz Xarajatlari</div>' +
        '<div style="font-size:24px;font-weight:900;color:#fff;margin:8px 0 4px;letter-spacing:-0.5px;">' + fmtShortUZS(totalExpenses) + '</div>' +
        '<div style="font-size:11.5px;color:#94a3b8;">Ijara, tok, internet va h.k.</div>' +
      '</div>' +

      // KPI 5: NET PROFIT (SOF FOYDA - Explicitly highlighted!)
      '<div style="background:radial-gradient(circle at 80% 20%, rgba(16,185,129,0.2), transparent 50%), rgba(15,23,42,0.92);border:2px solid ' + (netProfit >= 0 ? '#10b981' : '#ef4444') + ';border-radius:18px;padding:18px;box-shadow:0 10px 35px rgba(0,0,0,0.5), 0 0 25px ' + (netProfit >= 0 ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)') + ';backdrop-filter:blur(16px);position:relative;overflow:hidden;">' +
        '<div style="position:absolute;top:0;left:0;right:0;height:4px;background:' + (netProfit >= 0 ? 'linear-gradient(90deg,#10b981,#34d399)' : 'linear-gradient(90deg,#ef4444,#dc2626)') + ';"></div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;">' +
          '<div style="font-size:11.5px;font-weight:900;color:' + (netProfit >= 0 ? '#34d399' : '#f87171') + ';text-transform:uppercase;letter-spacing:0.05em;display:flex;align-items:center;gap:6px;">' + oIco('gem') + ' MARKAZ SOF FOYDASI</div>' +
          '<span style="background:' + (netProfit >= 0 ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)') + ';color:' + (netProfit >= 0 ? '#34d399' : '#f87171') + ';font-size:10px;font-weight:900;padding:2px 7px;border-radius:6px;">SOF</span>' +
        '</div>' +
        '<div style="font-size:26px;font-weight:900;color:' + (netProfit >= 0 ? '#4ade80' : '#f87171') + ';margin:8px 0 4px;letter-spacing:-0.5px;text-shadow:0 0 15px ' + (netProfit >= 0 ? 'rgba(74,222,128,0.5)' : 'rgba(248,113,113,0.5)') + ';">' + fmtShortUZS(netProfit) + '</div>' +
        '<div style="font-size:11px;color:' + (netProfit >= 0 ? '#94a3b8' : '#fca5a5') + ';font-weight:700;">Tushum - To‘langan Maosh - Xarajat</div>' +
      '</div>' +

    '</div>';

    // Visual Charts Container (Responsive 2-col -> 1-col on narrow screens)
    h += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(360px,1fr));gap:20px;margin-bottom:24px;">' +
      '<div style="background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.1);border-radius:20px;padding:22px;backdrop-filter:blur(20px);">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px;">' +
          '<h3 style="margin:0;font-size:15.5px;font-weight:900;color:#fff;display:flex;align-items:center;gap:8px;">' + oIco('chartUp') + ' Oylik Real Vaqt Moliya Dinamikasi (Tushum &amp; Chiqim)</h3>' +
          '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
            '<span id="eeFinChartFlowStatus" style="font-size:11px;font-weight:900;color:' + (totalRevenue > 0 ? '#34d399' : '#94a3b8') + ';background:' + (totalRevenue > 0 ? 'rgba(16,185,129,0.18)' : 'rgba(148,163,184,0.14)') + ';padding:3px 9px;border-radius:6px;border:1px solid ' + (totalRevenue > 0 ? 'rgba(16,185,129,0.45)' : 'rgba(148,163,184,0.35)') + ';">' + (totalRevenue > 0 ? ('PUL TUSHDI: +' + fmtUZS(totalRevenue)) : 'PUL TUSHMAGAN (0 SO‘M)') + '</span>' +
            '<span style="font-size:11px;font-weight:800;color:#38bdf8;background:rgba(56,189,248,0.15);padding:3px 9px;border-radius:6px;border:1px solid rgba(56,189,248,0.3);">LIVE</span>' +
          '</div>' +
        '</div>' +
        '<div style="position:relative;height:250px;width:100%;"><canvas id="eeFinanceStreamBarChart"></canvas></div>' +
      '</div>' +
      '<div style="background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.1);border-radius:20px;padding:22px;backdrop-filter:blur(20px);">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px;">' +
          '<h3 style="margin:0;font-size:15.5px;font-weight:900;color:#fff;display:flex;align-items:center;gap:8px;">' + oIco('target') + ' 360° Moliya va Ustoz Foiz Radari</h3>' +
          '<span style="font-size:11px;font-weight:800;color:#10b981;background:rgba(16,185,129,0.15);padding:3px 9px;border-radius:6px;border:1px solid rgba(16,185,129,0.3);">FOIZLI OYLIK</span>' +
        '</div>' +
        '<div style="position:relative;height:250px;width:100%;"><canvas id="eeFinanceRadarChart"></canvas></div>' +
        '<div id="eeFinRadarTeacherBreakdown" style="margin-top:12px;padding-top:10px;border-top:1px dashed rgba(255,255,255,0.1);display:flex;flex-wrap:wrap;gap:6px;align-items:center;"></div>' +
      '</div>' +
    '</div>';

    return h;
  };

  EE.renderFinanceStudentsTabHtml = function(studentList, selectedMonthKey) {
    var S = getStore();
    var isArchive = (selectedMonthKey && selectedMonthKey !== 'current' && selectedMonthKey !== (S.finance.lastActiveMonthKey || EE.getActiveMonthKey()));

    var sIco = window.ethIcon ? window.ethIcon : function() { return ''; };
    var h = '<div style="background:rgba(15,23,42,0.92);border:1px solid rgba(255,255,255,0.1);border-radius:22px;padding:20px;box-shadow:0 10px 40px rgba(0,0,0,0.4);">' +
      // Toolbar with Search, Filters and Cyber-Neon Global Tariff Button
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:18px;">' +
        '<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:220px;">' +
          '<input type="text" id="eeFinStudentSearchInp" placeholder="Ism, Gmail yoki guruh bo‘yicha qidiring..." style="width:100%;padding:11px 16px;background:#1e293b;border:1px solid rgba(56,189,248,0.3);border-radius:12px;color:#fff;font-weight:700;font-size:13.5px;outline:none;" />' +
        '</div>' +
        '<div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center;">' +
          '<button class="ee-fin-st-filter-btn active" data-filter="all" style="background:#0284c7;color:#fff;border:none;border-radius:8px;padding:7px 14px;font-size:12px;font-weight:800;cursor:pointer;">Barchasi</button>' +
          '<button class="ee-fin-st-filter-btn" data-filter="paid" style="background:rgba(16,185,129,0.18);color:#34d399;border:1px solid rgba(16,185,129,0.4);border-radius:8px;padding:7px 13px;font-size:12px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px;">' + sIco('check') + ' To‘laganlar</button>' +
          '<button class="ee-fin-st-filter-btn" data-filter="overdue_2m" style="background:rgba(234,179,8,0.2);color:#facc15;border:1px solid #facc15;border-radius:8px;padding:7px 13px;font-size:12px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:5px;box-shadow:0 0 10px rgba(250,204,21,0.28);">' + sIco('warning') + ' 2+ oy qarzdorlar</button>' +
          '<button class="ee-fin-st-filter-btn" data-filter="unpaid" style="background:rgba(239,68,68,0.18);color:#f87171;border:1px solid rgba(239,68,68,0.4);border-radius:8px;padding:7px 13px;font-size:12px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px;">' + sIco('close') + ' 1 oylik kutilmoqda</button>' +
          (!isArchive ? '<button id="eeBtnSetGlobalTariff" title="Barcha o‘quvchilar uchun bir xil narx belgilash" style="background:linear-gradient(135deg,rgba(56,189,248,0.22),rgba(14,165,233,0.35));color:#38bdf8;border:1.5px solid #38bdf8;border-radius:8px;padding:7px 14px;font-size:12px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 0 15px rgba(56,189,248,0.3);">' + sIco('bolt') + ' Hamma Uchun Tarif</button>' : '') +
        '</div>' +
      '</div>' +

      // Table Container with sticky right Actions so To'lov / Tarif never clip
      '<div class="ee-fin-table-scroll">' +
        '<table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">' +
          '<thead>' +
            '<tr style="background:rgba(30,41,59,0.92);color:#94a3b8;font-size:10.5px;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,0.08);white-space:nowrap;">' +
              '<th style="padding:10px 8px;white-space:nowrap;">O‘quvchi</th>' +
              '<th style="padding:10px 7px;white-space:nowrap;">Guruh</th>' +
              '<th style="padding:10px 7px;white-space:nowrap;">Tarif</th>' +
              '<th style="padding:10px 7px;white-space:nowrap;">To‘langan</th>' +
              '<th style="padding:10px 7px;white-space:nowrap;">Qoldiq</th>' +
              '<th style="padding:10px 7px;text-align:center;white-space:nowrap;">Holat</th>' +
              '<th style="padding:10px 7px;white-space:nowrap;">Usul / Sana</th>' +
              '<th class="ee-fin-sticky-th" style="padding:10px 10px;text-align:right;white-space:nowrap;">Amallar</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody id="eeFinStudentTableBody">';

          studentList.forEach(function(s, idx) {
            var fee = Number(s.fee) || 300000;
            var paid = Number(s.paid) || 0;
            var debt = Math.max(0, fee - paid);

            var debtInfo = EE.getStudentDebtInfo(s.id, { id: s.classId }, S, selectedMonthKey);
            var isPaid = debtInfo.isPaid || (paid >= fee && fee > 0);
            var isYellowNeon = (!isPaid && debtInfo.isYellowNeon);
            var isPartial = (!isPaid && !isYellowNeon && paid > 0);

            var rowStatus = isPaid ? 'paid' : (isYellowNeon ? 'overdue_2m' : (isPartial ? 'partial' : 'unpaid'));

            var statusBadge = '';
            if (isPaid) {
              statusBadge = '<span style="display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;background:rgba(16,185,129,0.2);color:#34d399;border:1px solid rgba(16,185,129,0.5);padding:4px 11px;border-radius:10px;font-size:11.5px;font-weight:900;box-shadow:0 0 10px rgba(16,185,129,0.25);">' + sIco('check') + ' To‘langan</span>';
            } else if (isYellowNeon) {
              statusBadge = '<span style="display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;background:rgba(234,179,8,0.22);color:#facc15;border:1.5px solid #facc15;padding:4px 11px;border-radius:10px;font-size:11.5px;font-weight:900;box-shadow:0 0 15px rgba(250,204,21,0.4);">' + sIco('warning') + ' <span>2+ oy bermagan</span></span>';
            } else if (isPartial) {
              statusBadge = '<span style="display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;background:rgba(245,158,11,0.2);color:#fbbf24;border:1px solid rgba(245,158,11,0.5);padding:4px 11px;border-radius:10px;font-size:11.5px;font-weight:900;">' + sIco('hourglass') + ' Qisman</span>';
            } else {
              statusBadge = '<span style="display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;background:rgba(239,68,68,0.2);color:#f87171;border:1px solid rgba(239,68,68,0.5);padding:4px 11px;border-radius:10px;font-size:11.5px;font-weight:900;">' + sIco('close') + ' <span>Bermagan</span></span>';
            }

            var nameHtml = isPaid
              ? ('<span class="ea-st-paid-neon" style="color:#4ade80 !important;font-weight:900;text-shadow:0 0 10px rgba(74,222,128,0.95),0 0 20px rgba(74,222,128,0.7);">' + esc(s.name) + '</span>')
              : (isYellowNeon
                ? ('<span class="ea-st-debt-yellow-neon" style="color:#facc15 !important;font-weight:900;text-shadow:0 0 10px rgba(250,204,21,0.95),0 0 20px rgba(234,179,8,0.75),0 0 30px rgba(202,138,4,0.5);letter-spacing:0.25px;">' + esc(s.name) + ' <span style="font-size:10px;background:rgba(234,179,8,0.25);border:1px solid #facc15;padding:1px 6px;border-radius:4px;color:#facc15;font-weight:900;margin-left:4px;display:inline-flex;align-items:center;gap:3px;">' + sIco('warning') + ' 2 oy</span></span>')
                : ('<span style="font-weight:800;color:#f8fafc;white-space:nowrap;">' + esc(s.name) + '</span>'));

            h += '<tr class="ee-fin-st-row" data-status="' + rowStatus + '" style="border-bottom:1px solid rgba(255,255,255,0.06);background:' + (idx % 2 === 0 ? 'rgba(15,23,42,0.3)' : 'rgba(30,41,59,0.3)') + ';white-space:nowrap;">' +
              '<td style="padding:9px 8px;white-space:nowrap;max-width:190px;">' +
                '<div style="display:flex;align-items:center;gap:8px;">' +
                  '<span style="width:30px;height:30px;border-radius:50%;background:' + (isPaid ? 'linear-gradient(135deg,#10b981,#059669)' : (isYellowNeon ? 'linear-gradient(135deg,#eab308,#ca8a04)' : 'linear-gradient(135deg,#0284c7,#2563eb)')) + ';color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:11.5px;flex-shrink:0;">' + esc((s.name || 'O').charAt(0).toUpperCase()) + '</span>' +
                  '<div style="min-width:0;max-width:145px;">' +
                    '<div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + nameHtml + '</div>' +
                    '<div style="font-size:10px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="' + esc(s.email || s.phone) + '">' + esc(s.email || s.phone) + '</div>' +
                  '</div>' +
                '</div>' +
              '</td>' +
              '<td style="padding:9px 7px;white-space:nowrap;"><span style="background:rgba(56,189,248,0.12);color:#38bdf8;padding:3px 7px;border-radius:6px;font-size:11px;font-weight:700;white-space:nowrap;">' + esc(s.className) + '</span></td>' +
              '<td style="padding:9px 7px;font-weight:800;color:#e2e8f0;font-family:monospace;font-size:12px;white-space:nowrap;">' + fmtUZS(fee) + '</td>' +
              '<td style="padding:9px 7px;font-weight:900;color:#34d399;font-family:monospace;font-size:12px;white-space:nowrap;">' + fmtUZS(paid) + '</td>' +
              '<td style="padding:9px 7px;font-weight:900;color:' + (debt > 0 ? (isYellowNeon ? '#facc15' : '#ff4d4d') : '#94a3b8') + ';font-family:monospace;font-size:12px;white-space:nowrap;">' + (debt > 0 ? fmtUZS(debt) : '—') + '</td>' +
              '<td style="padding:9px 7px;text-align:center;white-space:nowrap;">' + statusBadge + '</td>' +
              '<td style="padding:9px 7px;white-space:nowrap;"><div style="font-weight:700;color:#cbd5e1;font-size:12px;white-space:nowrap;">' + esc(s.method) + '</div><div style="font-size:10px;color:#94a3b8;white-space:nowrap;">' + esc(s.date) + '</div></td>' +
              '<td class="ee-fin-sticky-td" style="padding:9px 10px;text-align:right;white-space:nowrap;">' +
                '<div style="display:inline-flex;gap:6px;white-space:nowrap;">' +
                  (!isArchive ? '<button class="ee-fin-st-pay-btn" data-stid="' + esc(s.id) + '" data-stname="' + esc(s.name) + '" data-stfee="' + fee + '" data-stpaid="' + paid + '" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:8px;padding:6px 11px;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:5px;">' + sIco('money') + ' To‘lov</button>' : '') +
                  (!isArchive ? '<button class="ee-fin-st-edit-fee-btn" data-stid="' + esc(s.id) + '" data-stname="' + esc(s.name) + '" data-stclassname="' + esc(s.className) + '" data-stfee="' + fee + '" title="Oylik tarifni o‘zgartirish" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.3);border-radius:8px;padding:6px 10px;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:5px;">' + sIco('edit') + ' Tarif</button>' : '<span style="color:#64748b;font-size:11px;">Arxiv</span>') +
                '</div>' +
              '</td>' +
            '</tr>';
          });

        h += '</tbody></table></div></div>';
    return h;
  };

  EE.renderFinanceTeachersTabHtml = function(teachers, isArchive) {
    var S = getStore();

    // Sort teachers: whoever has unpaid months appears first
    var sortedTeachers = (teachers || []).slice().sort(function(a, b) {
      var aUnpaid = Number(a.unpaidMonths) || 0;
      var bUnpaid = Number(b.unpaidMonths) || 0;
      if (bUnpaid !== aUnpaid) {
        return bUnpaid - aUnpaid;
      }
      return (b.computedLiveSalary || 0) - (a.computedLiveSalary || 0);
    });

    var tIco = window.ethIcon ? window.ethIcon : function() { return ''; };
    var h = '<div style="display:flex;flex-direction:column;gap:20px;">' +

      // 3 KPI HIGHLIGHT CARDS FOR TEACHER PAYROLL RULE
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;">' +
        '<div style="background:rgba(15,23,42,0.85);border:1px solid rgba(168,85,247,0.35);border-radius:18px;padding:18px;backdrop-filter:blur(16px);">' +
          '<div style="font-size:11px;font-weight:800;color:#c084fc;text-transform:uppercase;margin-bottom:6px;display:flex;align-items:center;gap:6px;">' + tIco('teacher') + ' Ustoz Maoshi Asosi</div>' +
          '<div style="font-size:15px;font-weight:900;color:#fff;line-height:1.4;">O‘quvchilar To‘lovining Belgilangan Foizi</div>' +
          '<div style="font-size:12px;color:#94a3b8;margin-top:6px;">Ustozga dars soatlari bo‘yicha emas, faqat o‘zining guruhidagi to‘lov qilgan o‘quvchilarining oylik pulidan foiz (masalan 50%) beriladi.</div>' +
        '</div>' +

        '<div style="background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.35);border-radius:18px;padding:18px;backdrop-filter:blur(16px);">' +
          '<div style="font-size:11px;font-weight:800;color:#38bdf8;text-transform:uppercase;margin-bottom:6px;display:flex;align-items:center;gap:6px;">' + tIco('bolt') + ' Real-Vaqtda Hisoblash</div>' +
          '<div style="font-size:15px;font-weight:900;color:#38bdf8;line-height:1.4;">Har Bir O‘quvchi To‘lagan Zahoti</div>' +
          '<div style="font-size:12px;color:#94a3b8;margin-top:6px;">O‘quvchi oylik to‘laganda uning foizi avtomatik ravishda shu o‘qituvchining maoshiga qo‘shilib boradi.</div>' +
        '</div>' +

        '<div style="background:rgba(15,23,42,0.85);border:1px solid rgba(16,185,129,0.35);border-radius:18px;padding:18px;backdrop-filter:blur(16px);">' +
          '<div style="font-size:11px;font-weight:800;color:#34d399;text-transform:uppercase;margin-bottom:6px;display:flex;align-items:center;gap:6px;">' + tIco('gem') + ' Markaz Sof Foydasi</div>' +
          '<div style="font-size:15px;font-weight:900;color:#34d399;line-height:1.4;">O‘qituvchidan Ortgan Qoldiq Qism</div>' +
          '<div style="font-size:12px;color:#94a3b8;margin-top:6px;">O‘quvchilar pulidan o‘qituvchiga foiz berilgach, qolgan butun mablag‘ to‘g‘ridan-to‘g‘ri markazning sof foydasi bo‘ladi.</div>' +
        '</div>' +
      '</div>' +

      // TEACHERS TABLE
      '<div style="background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.1);border-radius:20px;padding:22px;backdrop-filter:blur(20px);box-shadow:0 10px 30px rgba(0,0,0,0.4);">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:20px;">' +
          '<div>' +
            '<h3 style="margin:0;font-size:18px;font-weight:900;color:#fff;">O‘qituvchilar Shtati va Ulush Maoshi (Payroll)</h3>' +
            '<p style="margin:4px 0 0;font-size:12.5px;color:#94a3b8;">Haqiqiy to‘lovlar asosida: har bir o‘quvchining to‘lagan pulidan ustoz ulushi ajratiladi va markaz kassa mablag‘idan yechiladi.</p>' +
          '</div>' +
          (!isArchive ? '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
            '<button id="eeBtnAdvanceMonth" title="Keyingi oyga o‘tish (O‘tgan oy arxivga saqlanadi, to‘lanmagan o‘quvchilar sariq neon bo‘ladi)" style="background:rgba(255,255,255,0.06);color:#cbd5e1;border:1px solid rgba(255,255,255,0.18);border-radius:10px;padding:9px 15px;font-size:12.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:all 0.2s;">' + tIco('skip') + ' Keyingi Oyga O‘tish</button>' +
            '<button id="eeBtnPayAllSalaries" title="Barcha o‘qituvchilarga oylik berish va joriy oyni yopish" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:10px;padding:10px 18px;font-size:13px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:8px;box-shadow:0 0 20px rgba(16,185,129,0.45);transition:all 0.2s;">' + tIco('coin') + ' Barchaga Oylik Berildi (Yopish)</button>' +
          '</div>' : '<span style="background:rgba(56,189,248,0.15);color:#38bdf8;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">' + tIco('scroll') + ' O‘tgan Oygi Hisobot Arxivi</span>') +
        '</div>' +

        '<div style="background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.25);border-radius:14px;padding:14px 18px;margin-bottom:18px;display:flex;align-items:center;gap:14px;">' +
          (window.ethTile ? window.ethTile('bulb', 'sky') : '') +
          '<div style="font-size:12.5px;color:#cbd5e1;line-height:1.5;">' +
            '<strong style="color:#38bdf8;font-size:13px;">Daromad Taqsimoti Qoidasi:</strong> Har bir o‘qituvchiga faqat o‘zining guruhlaridagi to‘lov qilgan o‘quvchilarining oylik to‘lovidan belgilangan foiz (standart <strong>50%</strong>) o‘tadi. O‘sha to‘lovlardan ustoz ulushi ajratilgach, <strong style="color:#34d399;">qolgan mablag‘ to‘g‘ridan-to‘g‘ri o‘quv markazning sof foydasi</strong> bo‘lib qoladi.' +
          '</div>' +
        '</div>' +

        '<div class="ee-fin-table-scroll">' +
          '<table style="width:100%;border-collapse:collapse;text-align:left;">' +
            '<thead>' +
              '<tr style="border-bottom:1px solid rgba(255,255,255,0.1);font-size:11px;font-weight:900;color:#94a3b8;text-transform:uppercase;letter-spacing:0.04em;white-space:nowrap;">' +
                '<th style="padding:12px 10px;white-space:nowrap;">№</th>' +
                '<th style="padding:12px 10px;white-space:nowrap;">O‘qituvchi</th>' +
                '<th style="padding:12px 10px;white-space:nowrap;">Guruh Tushumi</th>' +
                '<th style="padding:12px 10px;white-space:nowrap;">Ustoz Ulushi</th>' +
                '<th style="padding:12px 10px;white-space:nowrap;">Hisoblangan Maosh</th>' +
                '<th style="padding:12px 10px;white-space:nowrap;">Markazga Qolgan Sof Foyda</th>' +
                '<th style="padding:12px 10px;white-space:nowrap;">Holat</th>' +
                '<th class="ee-fin-sticky-th" style="padding:12px 12px;text-align:right;white-space:nowrap;">Amal</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' +
              sortedTeachers.map(function(t, idx) {
                var hours = Number(t.teachingHours) || 0;
                var rate = Number(t.hourlyRate) || 100000;
                var share = (t.salarySharePercent !== undefined) ? Number(t.salarySharePercent) : 50;
                var unpaidCount = Number(t.unpaidMonths) || 0;
                var isPaid = (t.paidThisMonth === true);
                var salary = Number(t.computedLiveSalary) || 0;
                var collRevenue = Number(t.liveCollectedRevenue) || (salary > 0 ? Math.round(salary / (share / 100)) : 0);
                var centerRetained = collRevenue - salary;
                var centerPercent = 100 - share;

                var statusBadge = '';
                if (isPaid) {
                  statusBadge = '<span style="background:rgba(16,185,129,0.18);color:#34d399;border:1px solid rgba(16,185,129,0.4);border-radius:20px;padding:4px 11px;font-size:11px;font-weight:900;display:inline-flex;align-items:center;gap:5px;box-shadow:0 0 10px rgba(16,185,129,0.3);">' + tIco('dotGreen') + ' Oylik To‘langan</span>';
                } else if (unpaidCount > 1) {
                  statusBadge = '<span style="background:rgba(239,68,68,0.25);color:#fca5a5;border:1.5px solid #ef4444;border-radius:20px;padding:4px 11px;font-size:11px;font-weight:900;display:inline-flex;align-items:center;gap:5px;box-shadow:0 0 15px rgba(239,68,68,0.45);animation:eePulseRed 1.8s infinite;">' + tIco('warning') + ' ' + unpaidCount + ' oylik berilmagan</span>';
                } else {
                  statusBadge = '<span style="background:rgba(245,158,11,0.18);color:#fbbf24;border:1px solid rgba(245,158,11,0.4);border-radius:20px;padding:4px 11px;font-size:11px;font-weight:900;display:inline-flex;align-items:center;gap:5px;">' + tIco('hourglass') + ' Kutilmoqda</span>';
                }

                var payActionBtn = '';
                if (isArchive) {
                  payActionBtn = isPaid
                    ? '<span style="color:#34d399;font-weight:900;font-size:12px;display:inline-flex;align-items:center;gap:4px;">' + tIco('check') + ' Olingan</span>'
                    : '<span style="color:#94a3b8;font-weight:800;font-size:12px;">To‘lanmagan</span>';
                } else {
                  payActionBtn = isPaid
                    ? '<button class="ee-fin-toggle-paid-btn" data-tid="' + esc(t.id) + '" title="To‘lovni bekor qilish va mablag‘ni kassa sof foydasiga qaytarish" style="background:rgba(16,185,129,0.22);color:#34d399;border:1px solid #10b981;border-radius:8px;padding:6px 11px;font-size:11.5px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:5px;">' + tIco('check') + ' To‘landi (Bekor)</button>'
                    : '<button class="ee-fin-toggle-paid-btn" data-tid="' + esc(t.id) + '" title="Oylik to‘lash (Markaz kassa mablag‘idan yechiladi va sof foyda hisoblanadi)" style="background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;border-radius:8px;padding:6px 13px;font-size:11.5px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:5px;box-shadow:0 3px 12px rgba(2,132,199,0.4);">' + tIco('coin') + ' Oylik Berildi</button>';
                }

                return '<tr class="ee-fin-st-row" style="border-bottom:1px solid rgba(255,255,255,0.06);background:' + (idx % 2 === 0 ? 'rgba(15,23,42,0.3)' : 'rgba(30,41,59,0.3)') + ';white-space:nowrap;">' +
                  '<td style="padding:11px 10px;color:#94a3b8;font-weight:800;font-size:11px;">' + (idx + 1) + '</td>' +
                  '<td style="padding:11px 10px;white-space:nowrap;">' +
                    '<div style="display:flex;align-items:center;gap:10px;">' +
                      '<span style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;">' + esc((t.initials || t.name.charAt(0)).toUpperCase()) + '</span>' +
                      '<div>' +
                        '<div style="font-weight:800;color:#f8fafc;white-space:nowrap;">' + esc(t.name) + '</div>' +
                        '<div style="font-size:11px;color:#94a3b8;white-space:nowrap;">' + esc(t.email || (t.id + '@ethith.uz')) + '</div>' +
                      '</div>' +
                    '</div>' +
                  '</td>' +
                  '<td style="padding:11px 10px;font-family:monospace;font-weight:800;color:#38bdf8;font-size:13.5px;white-space:nowrap;">' +
                    fmtUZS(collRevenue) +
                    '<div style="font-size:10.5px;color:#94a3b8;font-weight:600;font-family:sans-serif;">' + (t.livePaidStudents || 0) + ' ta to‘lagan o‘quvchi</div>' +
                  '</td>' +
                  '<td style="padding:11px 10px;font-family:monospace;font-weight:900;color:#c084fc;font-size:13px;white-space:nowrap;">' +
                    '<span style="background:rgba(192,132,252,0.15);padding:3px 8px;border-radius:6px;border:1px solid rgba(192,132,252,0.3);">' + share + '%</span>' +
                  '</td>' +
                  '<td style="padding:11px 10px;font-family:monospace;font-weight:900;color:#34d399;font-size:14px;white-space:nowrap;">' +
                    fmtUZS(salary) +
                  '</td>' +
                  '<td style="padding:11px 10px;font-family:monospace;font-weight:900;color:#4ade80;font-size:13.5px;white-space:nowrap;">' +
                    fmtUZS(centerRetained) +
                    '<div style="font-size:10.5px;color:#10b981;font-weight:700;font-family:sans-serif;">' + centerPercent + '% markaz ulushi</div>' +
                  '</td>' +
                  '<td style="padding:11px 10px;white-space:nowrap;">' + statusBadge + '</td>' +
                  '<td class="ee-fin-sticky-td" style="padding:11px 12px;text-align:right;white-space:nowrap;">' +
                    '<div style="display:inline-flex;gap:6px;align-items:center;">' +
                      payActionBtn +
                      (!isArchive ? '<button class="ee-fin-edit-teacher-btn" data-tid="' + esc(t.id) + '" title="Tahrir" style="background:rgba(255,255,255,0.06);color:#cbd5e1;border:1px solid rgba(255,255,255,0.15);border-radius:8px;padding:6px 10px;font-size:11.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;">' + tIco('settings') + '</button>' : '') +
                      (!isArchive ? '<button class="ee-fin-del-teacher-btn" data-tid="' + esc(t.id) + '" data-tname="' + esc(t.name) + '" title="O‘chirish" style="background:rgba(239,68,68,0.15);color:#fca5a5;border:1px solid rgba(239,68,68,0.3);border-radius:8px;padding:6px 10px;font-size:11.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;">' + tIco('trash') + '</button>' : '') +
                    '</div>' +
                  '</td>' +
                '</tr>';
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>' +
    '</div>';

    return h;
  };

  EE.renderFinanceExpensesTabHtml = function(expenses, isArchive) {
    if (!Array.isArray(expenses)) expenses = [];
    var totalExp = expenses.reduce(function(acc, x) { return acc + (Number(x.amount) || 0); }, 0);
    var eIco = window.ethIcon ? window.ethIcon : function() { return ''; };
    var eTile = window.ethTile ? window.ethTile : function() { return ''; };
    var catIconMap = { rent: 'bank', electricity: 'bolt', utilities: 'sparkles', internet: 'globe', equipment: 'laptop', marketing: 'bell', other: 'receipt' };

    var h = '<div style="background:rgba(15,23,42,0.92);border:1px solid rgba(255,255,255,0.1);border-radius:22px;padding:22px;box-shadow:0 10px 40px rgba(0,0,0,0.4);">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:12px;">' +
        '<div>' +
          '<h3 style="margin:0;font-size:19px;font-weight:900;color:#fff;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
            '<span style="display:inline-flex;align-items:center;gap:8px;">' + eIco('receipt') + ' Markaz Xarajatlari Boshqaruvi</span>' +
            '<span style="background:rgba(239,68,68,0.2);border:1px solid rgba(239,68,68,0.4);color:#fca5a5;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:800;">Jami: ' + fmtUZS(totalExp) + '</span>' +
          '</h3>' +
          '<div style="font-size:12.5px;color:#94a3b8;margin-top:4px;">Tok, ijara, kommunal, internet va boshqa moddiy xarajatlar doimiy saqlanadi (kiritilgan xarajatni o‘chirib bo‘lmaydi).</div>' +
        '</div>' +
        (!isArchive
          ? '<button id="eeBtnAddExpenseInner" style="background:linear-gradient(135deg,#ef4444,#dc2626);color:#fff;border:none;border-radius:12px;padding:10px 20px;font-size:13px;font-weight:900;cursor:pointer;box-shadow:0 4px 16px rgba(239,68,68,0.4);display:inline-flex;align-items:center;gap:6px;">' + eIco('plus') + ' Yangi Xarajat Kiritish</button>'
          : '<span style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.3);padding:6px 12px;border-radius:10px;font-size:12px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">' + eIco('lock') + ' Arxiv — o‘zgartirish mumkin emas</span>') +
      '</div>';

    if (expenses.length === 0) {
      h += '<div class="ee-exp-empty-box">' +
        eTile('receipt', 'rose', 'lg') +
        '<div style="font-size:16px;font-weight:900;color:#fff;">Hozircha xarajatlar kiritilmagan</div>' +
        '<div style="font-size:12.5px;color:#94a3b8;max-width:420px;">' +
          (isArchive
            ? 'Ushbu arxiv oyida markaz xarajatlari qayd etilmagan.'
            : 'Yuqoridagi "+ Yangi Xarajat Kiritish" tugmasini bosib birinchi operatsion xarajatni kiriting.') +
        '</div>' +
      '</div>';
    } else {
      h += '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px;">';
      expenses.forEach(function(e) {
        var eDate = e.date || 'Bugun';
        var eTime = e.time || '17:00';
        var catName = e.category || 'Operatsion';
        var catIconKey = catIconMap[e.category] || 'receipt';
        h += '<div style="background:linear-gradient(145deg,rgba(30,41,59,0.9),rgba(15,23,42,0.95));border:1.5px solid rgba(239,68,68,0.3);border-radius:16px;padding:16px 18px;box-shadow:0 8px 24px rgba(0,0,0,0.5);display:flex;flex-direction:column;justify-content:space-between;gap:12px;transition:all 0.2s;">' +
          '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">' +
            '<div style="display:flex;align-items:center;gap:10px;">' +
              eTile(catIconKey, 'rose') +
              '<div>' +
                '<div style="font-size:14px;font-weight:900;color:#fff;line-height:1.2;">' + esc(e.title) + '</div>' +
                '<div style="font-size:11px;color:#94a3b8;font-weight:700;margin-top:3px;text-transform:uppercase;letter-spacing:0.5px;">' + esc(catName) + '</div>' +
              '</div>' +
            '</div>' +
            '<span title="Xarajatlar himoyalangan — o‘chirib bo‘lmaydi" style="background:rgba(148,163,184,0.12);border:1px solid rgba(148,163,184,0.28);color:#94a3b8;border-radius:8px;padding:4px 8px;font-size:10.5px;font-weight:800;display:inline-flex;align-items:center;gap:4px;flex-shrink:0;">' + eIco('lock') + ' Himoyalangan</span>' +
          '</div>' +
          '<div style="display:flex;align-items:flex-end;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.08);padding-top:10px;margin-top:2px;">' +
            '<div>' +
              '<div style="font-size:10px;color:#94a3b8;font-weight:700;text-transform:uppercase;">Xarajat Summasi:</div>' +
              '<div style="font-size:18px;font-weight:900;color:#f87171;font-family:monospace;letter-spacing:-0.5px;">' + fmtUZS(e.amount) + '</div>' +
            '</div>' +
            '<div style="text-align:right;font-size:11px;color:#cbd5e1;font-weight:700;font-family:monospace;background:rgba(0,0,0,0.3);padding:4px 8px;border-radius:6px;border:1px solid rgba(255,255,255,0.06);display:flex;flex-direction:column;gap:2px;align-items:flex-end;">' +
              '<span style="display:inline-flex;align-items:center;gap:4px;">' + eIco('calendar') + ' ' + esc(eDate) + '</span>' +
              '<span style="display:inline-flex;align-items:center;gap:4px;">' + eIco('timer') + ' ' + esc(eTime) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>';
      });
      h += '</div>';
    }

    h += '</div>';
    return h;
  };

  // --------------------------------------------------------------------------
  // EVENT LISTENERS & MODALS FOR UNIFIED FINANCE
  // --------------------------------------------------------------------------
  EE.attachFinanceEventListeners = function(container, S, studentList, activeTab, selectedMonthKey) {
    // Month Selector Change (O'tgan oylar hisoboti)
    var monthSelect = container.querySelector('#eeFinMonthSelect');
    if (monthSelect) {
      monthSelect.onchange = function() {
        EE.renderFinanceUnifiedView(container, activeTab, this.value);
      };
    }

    // Return to current month button
    var retBtn = container.querySelector('#eeBtnReturnToCurrentMonth');
    if (retBtn) {
      retBtn.onclick = function() {
        EE.renderFinanceUnifiedView(container, activeTab, 'current');
      };
    }

    // Tab buttons
    container.querySelectorAll('.ee-fin-tab-btn').forEach(function(btn) {
      btn.onclick = function() {
        var t = btn.getAttribute('data-tab');
        EE.renderFinanceUnifiedView(container, t, selectedMonthKey);
      };
    });

    // Student Search & Filter
    var searchInp = container.querySelector('#eeFinStudentSearchInp');
    if (searchInp) {
      searchInp.oninput = function() {
        var q = searchInp.value.toLowerCase().trim();
        container.querySelectorAll('.ee-fin-st-row').forEach(function(row) {
          var text = row.textContent.toLowerCase();
          row.style.display = text.includes(q) ? '' : 'none';
        });
      };
    }

    container.querySelectorAll('.ee-fin-st-filter-btn').forEach(function(btn) {
      btn.onclick = function() {
        container.querySelectorAll('.ee-fin-st-filter-btn').forEach(function(b) {
          b.classList.remove('active');
          b.style.background = 'rgba(255,255,255,0.06)';
          b.style.color = '#94a3b8';
        });
        btn.classList.add('active');
        btn.style.background = '#0284c7';
        btn.style.color = '#fff';

        var f = btn.getAttribute('data-filter');
        container.querySelectorAll('.ee-fin-st-row').forEach(function(row) {
          var st = row.getAttribute('data-status');
          if (f === 'all') {
            row.style.display = '';
          } else {
            row.style.display = (st === f) ? '' : 'none';
          }
        });
      };
    });

    // Student Payment Button (💵 To'lov Qabul Qilish)
    container.querySelectorAll('.ee-fin-st-pay-btn, #eeBtnOpenPayModal').forEach(function(btn) {
      btn.onclick = function() {
        var stId = btn.getAttribute('data-stid') || (studentList[0] ? studentList[0].id : '');
        var stName = btn.getAttribute('data-stname') || (studentList[0] ? studentList[0].name : '');
        var fee = btn.getAttribute('data-stfee') || (studentList[0] ? studentList[0].fee : 300000);
        var paid = btn.getAttribute('data-stpaid') || 0;
        EE.openRecordPaymentModal(container, S, studentList, stId, stName, fee, paid, activeTab);
      };
    });

    // Student Edit Fee Button (✏️ Tarif)
    container.querySelectorAll('.ee-fin-st-edit-fee-btn').forEach(function(btn) {
      btn.onclick = function() {
        var stId = btn.getAttribute('data-stid');
        var stName = btn.getAttribute('data-stname');
        var stClassName = btn.getAttribute('data-stclassname');
        var fee = parseInt(btn.getAttribute('data-stfee'), 10) || 300000;
        EE.openCyberNeonTariffModal(container, S, {
          id: stId,
          name: stName,
          className: stClassName,
          fee: fee
        });
      };
    });

    // Global Tariff Button
    var globalTariffBtn = container.querySelector('#eeBtnSetGlobalTariff');
    if (globalTariffBtn) {
      globalTariffBtn.onclick = function() {
        EE.openCyberNeonTariffModal(container, S, null);
      };
    }

    // Pay All Salaries & Close Month Button (💰 Barchaga Oylik Berildi)
    var payAllBtn = container.querySelector('#eeBtnPayAllSalaries');
    if (payAllBtn) {
      payAllBtn.onclick = function() {
        var teachers = S.teachers || [];
        var totalPayout = 0;
        teachers.forEach(function(t) {
          totalPayout += (Number(t.computedLiveSalary) || 0);
        });

        if (!confirm("Barcha o‘qituvchilarga jami " + fmtUZS(totalPayout) + " miqdoridagi oylik maoshlar to‘liq berildimi va joriy oy yopilsinmi?\n\n• Barcha o‘qituvchilarga '✓ Oylik To‘landi' belgilanadi\n• Ushbu summa markaz kassa mablag‘idan chiqim qilinadi\n• Markazning sof foydasi avtomatik qayta hisoblanadi")) {
          return;
        }

        var tMap = {};
        try { tMap = JSON.parse(localStorage.getItem('ethith_teacher_settings') || '{}'); } catch(e) {}

        var payAllNow = Date.now();
        teachers.forEach(function(t) {
          t.paidThisMonth = true;
          t.unpaidMonths = 0;
          t.updatedAt = payAllNow;
          if (!tMap[t.id]) tMap[t.id] = {};
          tMap[t.id].paidThisMonth = true;
          tMap[t.id].unpaidMonths = 0;
          tMap[t.id].updatedAt = payAllNow;
        });
        try { localStorage.setItem('ethith_teacher_settings', JSON.stringify(tMap)); } catch(e) {}

        saveStore();
        if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
          window.EthithSync.publishLive({
            type: 'FINANCE_UPDATED',
            teachers: teachers.map(function(t) { return { id: t.id, paidThisMonth: true, unpaidMonths: 0, updatedAt: payAllNow }; })
          });
        }
        showToast("✅ Barcha o‘qituvchilarga oyliklar to‘landi! Summa kassa mablag‘idan yechildi va markaz sof foydasi hisoblandi.");
        EE.renderFinanceUnifiedView(container, 'teachers');
      };
    }

    // Advance Month Button (⏭️ Keyingi Oyga O‘tish)
    var advMonthBtn = container.querySelector('#eeBtnAdvanceMonth');
    if (advMonthBtn) {
      advMonthBtn.onclick = function() {
        if (!confirm("Keyingi oyga o‘tilsinmi?\n\n• Joriy oy yakunlanib, uning barcha tushumi, oyliklari va sof foydasi arxivga saqlanadi\n• Yangi oyda barcha o‘quvchilar to‘lovi 0 so‘mdan 'To‘lanmagan' holatga o‘tadi\n• O‘tgan oyda to‘lamagan o‘quvchilar avtomatik tarzda SARIQ NEON bo‘lib qoladi\n• O‘qituvchilar maoshi yangi oy uchun 0 dan hisoblanadi")) {
          return;
        }

        EE.advanceToNewMonth(S);
        showToast("⏭️ Yangi oyga muvaffaqiyatli o‘tildi! O‘tgan oy arxivlandi, 2 oylik qarzdorlar Sariq Neon bilan belgilandi.");
        EE.renderFinanceUnifiedView(container, 'teachers', 'current');
      };
    }

    // Teacher Edit Button (⚙️ Tahrir)
    container.querySelectorAll('.ee-fin-edit-teacher-btn').forEach(function(btn) {
      btn.onclick = function() {
        var tid = btn.getAttribute('data-tid');
        EE.openEditTeacherPayrollModal(container, S, tid);
      };
    });

    // Teacher Delete Button (🗑️ O‘chirish)
    container.querySelectorAll('.ee-fin-del-teacher-btn').forEach(function(btn) {
      btn.onclick = function(e) {
        if (e) e.stopPropagation();
        var tid = btn.getAttribute('data-tid');
        var tname = btn.getAttribute('data-tname');
        EE.deleteTeacher(container, S, tid, tname);
      };
    });

    // Teacher Toggle Paid: Single-click immediate salary deduction from center funds & Net Profit update!
    container.querySelectorAll('.ee-fin-toggle-paid-btn').forEach(function(btn) {
      btn.onclick = function() {
        var tid = btn.getAttribute('data-tid');
        var t = (S.teachers || []).find(function(x) { return x.id === tid; });
        if (t) {
          t.paidThisMonth = !t.paidThisMonth;
          t.updatedAt = Date.now();
          var tMap = {};
          try { tMap = JSON.parse(localStorage.getItem('ethith_teacher_settings') || '{}'); } catch(e) {}
          if (!tMap[t.id]) tMap[t.id] = {};
          tMap[t.id].paidThisMonth = t.paidThisMonth;
          tMap[t.id].updatedAt = t.updatedAt;
          try { localStorage.setItem('ethith_teacher_settings', JSON.stringify(tMap)); } catch(e) {}

          saveStore();
          if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
            window.EthithSync.publishLive({
              type: 'TEACHER_PAYROLL_UPDATED',
              teacherId: t.id,
              paidThisMonth: t.paidThisMonth,
              updatedAt: t.updatedAt
            });
          }
          if (t.paidThisMonth) {
            showToast("✅ " + t.name + " ga " + fmtUZS(t.computedLiveSalary) + " oylik to‘landi! Bu summa markaz mablag‘idan chiqim qilinib, sof foydadan ayirildi.");
          } else {
            showToast("ℹ️ " + t.name + " oyligi to‘lanmadi deb belgilandi va markaz mablag‘iga qaytarildi.");
          }
          EE.renderFinanceUnifiedView(container, 'teachers');
        }
      };
    });

    // Add Teacher Button
    var addTBtn = container.querySelector('#eeBtnAddTeacherFin');
    if (addTBtn) {
      addTBtn.onclick = function() {
        var name = prompt("O‘qituvchi ism va familiyasi:");
        if (!name || !name.trim()) return;
        var subject = prompt("Fani / Yo‘nalishi:", "IELTS & General English");
        var rate = parseInt(prompt("Soatlik dars stavkasi (so‘m/soat):", "100000"), 10) || 100000;
        var bonus = parseInt(prompt("Oylik bonus / oklad (so‘m):", "1000000"), 10) || 1000000;
        var hours = parseInt(prompt("O‘tilgan dars soati:", "72"), 10) || 72;

        var newT = {
          id: 't_' + Date.now(),
          name: name.trim(),
          initials: name.split(' ').map(function(w){return w[0];}).join('').slice(0, 2).toUpperCase(),
          subject: subject || 'Ingliz tili',
          hourlyRate: rate,
          teachingHours: hours,
          monthlyBonus: bonus,
          monthlySalary: (hours * rate),
          card: '8600 **** **** ' + Math.floor(1000 + Math.random() * 9000),
          phone: '+998 90 ' + Math.floor(100 + Math.random() * 900) + ' 00 00',
          paidThisMonth: false,
          unpaidMonths: 0,
          salarySharePercent: 50,
          studentMonthlyFee: 300000
        };

        if (!S.teachers) S.teachers = [];
        S.teachers.push(newT);
        saveStore();
        showToast("✅ " + newT.name + " yangi o‘qituvchi sifatida qo‘shildi!");
        EE.renderFinanceUnifiedView(container, 'teachers');
      };
    }

    // Expense Add Buttons (Hero + Inner Tab)
    var curActiveMKey = (S.finance && S.finance.lastActiveMonthKey) || getActiveMonthKey();
    var isViewingArchive = (selectedMonthKey && selectedMonthKey !== 'current' && selectedMonthKey !== curActiveMKey);

    var expBtn = container.querySelector('#eeBtnOpenExpModal');
    var expInnerBtn = container.querySelector('#eeBtnAddExpenseInner');
    [expBtn, expInnerBtn].forEach(function(btn) {
      if (btn) {
        btn.onclick = function() {
          if (isViewingArchive) return;
          EE.openAddExpenseModal(container, S, activeTab);
        };
      }
    });

    // Expenses are permanently protected and CANNOT be deleted (audit-safe ledger)

    // Export to Excel
    var exportBtn = container.querySelector('#eeBtnExportFinExcel');
    if (exportBtn) {
      exportBtn.onclick = function() {
        if (typeof XLSX === 'undefined') {
          alert("Excel kutubxonasi yuklanmoqda, iltimos bir oz kuting...");
          return;
        }

        var wb = XLSX.utils.book_new();

        // Sheet 1: Students
        var stData = studentList.map(function(s, i) {
          var dInfo = EE.getStudentDebtInfo(s.id, { id: s.classId }, S, selectedMonthKey);
          return {
            "№": i + 1,
            "Ism": s.name,
            "Guruh": s.className,
            "Tarif (so'm)": s.fee,
            "To'langan (so'm)": s.paid,
            "Qoldiq (so'm)": Math.max(0, s.fee - s.paid),
            "Holat": dInfo.isPaid ? "To'langan" : (dInfo.isYellowNeon ? "2+ oy to'lamagan (Sariq Neon)" : "To'lanmagan"),
            "Sana": s.date,
            "Usul": s.method
          };
        });
        var wsSt = XLSX.utils.json_to_sheet(stData);
        XLSX.utils.book_append_sheet(wb, wsSt, "O'quvchilar To'lovlari");

        // Sheet 2: Teachers
        var tData = (S.teachers || []).map(function(t, i) {
          var share = t.salarySharePercent !== undefined ? t.salarySharePercent : 50;
          var sal = t.computedLiveSalary || 0;
          var coll = Number(t.liveCollectedRevenue) || (sal > 0 ? Math.round(sal / (share / 100)) : 0);
          var centerProfit = coll - sal;
          return {
            "№": i + 1,
            "O'qituvchi": t.name,
            "Fani": t.subject || 'Ingliz tili',
            "Dars Soati": t.teachingHours || 0,
            "To'lagan O'quvchilar": t.livePaidStudents || 0,
            "Guruh Tushumi (so'm)": coll,
            "Ustoz Ulushi (%)": share + '%',
            "Hisoblangan Maosh (so'm)": sal,
            "Markazga Qolgan Sof Foyda (so'm)": centerProfit,
            "Holat": t.paidThisMonth ? "To'langan (Kassadan yechilgan)" : "Kutilmoqda"
          };
        });
        var wsT = XLSX.utils.json_to_sheet(tData);
        XLSX.utils.book_append_sheet(wb, wsT, "O'qituvchilar Maoshi");

        // Sheet 3: Summary
        var netP = studentList.reduce(function(a, s){return a + s.paid;}, 0) -
                   (S.teachers || []).reduce(function(a, t){return a + (t.paidThisMonth ? (t.computedLiveSalary||0) : 0);}, 0) -
                   (S.finance.expenses || []).reduce(function(a, e){return a + (e.amount||0);}, 0);
        var sumData = [
          { "Ko'rsatkich": "Hisobot Oyi", "Qiymat": EE.getMonthDisplayName(selectedMonthKey) },
          { "Ko'rsatkich": "Jami Tushum", "Qiymat": studentList.reduce(function(a, s){return a + s.paid;}, 0) },
          { "Ko'rsatkich": "To'langan Oyliklar", "Qiymat": (S.teachers || []).reduce(function(a, t){return a + (t.paidThisMonth ? (t.computedLiveSalary||0) : 0);}, 0) },
          { "Ko'rsatkich": "Markaz Xarajatlari", "Qiymat": (S.finance.expenses || []).reduce(function(a, e){return a + (e.amount||0);}, 0) },
          { "Ko'rsatkich": "MARKAZ SOF FOYDASI", "Qiymat": netP }
        ];
        var wsSum = XLSX.utils.json_to_sheet(sumData);
        XLSX.utils.book_append_sheet(wb, wsSum, "Moliya Xulosasi");

        XLSX.writeFile(wb, "ETHITH_Moliya_Hisoboti_" + (selectedMonthKey || "current") + ".xlsx");
      };
    }
  };

  EE.openRecordPaymentModal = function(container, S, studentList, selStId, selStName, fee, paid, activeTab) {
    var modalRoot = document.getElementById('eaGlobalModalRoot') || document.body;
    var existing = document.getElementById('eeFinPayModalOverlay');
    if (existing) existing.remove();

    var m = document.createElement('div');
    m.id = 'eeFinPayModalOverlay';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(24px);z-index:2147483645;display:flex;align-items:center;justify-content:center;padding:16px;';

    // Enrich each student with teacher info from classes
    studentList.forEach(function(st) {
      var cls = (S.classes || []).find(function(c) { return c && (c.id === st.classId || c.name === st.className); });
      if (cls) {
        st.teacherId = cls.teacherId || '';
        st.teacherName = cls.teacherName || '';
      }
    });

    var teachersList = (S.teachers || []).filter(function(t) { return t && t.name; });

    var teacherOptionsHtml = '<option value="">-- Barcha Ustozlar (' + teachersList.length + ' ta) --</option>';
    teachersList.forEach(function(t) {
      teacherOptionsHtml += '<option value="' + esc(t.id) + '">' + esc(t.name) + ' (' + esc(t.subject || 'Ingliz tili') + ')</option>';
    });

    var pIco = window.ethIcon ? window.ethIcon : function() { return ''; };
    var pTile = window.ethTile ? window.ethTile : function() { return ''; };

    m.innerHTML = '<div style="background:rgba(15,23,42,0.96);border:1px solid rgba(16,185,129,0.4);border-radius:24px;max-width:500px;width:100%;padding:26px 28px;color:#f8fafc;box-shadow:0 25px 60px rgba(0,0,0,0.7),0 0 40px rgba(16,185,129,0.2);">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:14px;">' +
        '<div style="display:flex;align-items:center;gap:12px;">' +
          pTile('money', 'emerald') +
          '<h3 style="margin:0;font-size:18px;font-weight:900;color:#fff;">O‘quvchi To‘lovini Qabul Qilish</h3>' +
        '</div>' +
        '<button id="eeClosePayModal" style="background:none;border:none;color:#94a3b8;font-size:20px;cursor:pointer;display:inline-flex;">' + pIco('close') + '</button>' +
      '</div>' +

      '<div style="display:flex;flex-direction:column;gap:14px;">' +
        // 1. Ustozni tanlash
        '<div>' +
          '<label style="display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:800;color:#38bdf8;text-transform:uppercase;margin-bottom:6px;">' + pIco('teacher') + ' 1. Qaysi Ustozning O‘quvchisi?</label>' +
          '<select id="eePayTeacherSelect" style="width:100%;padding:11px 12px;background:#1e293b;border:1.5px solid rgba(56,189,248,0.4);border-radius:12px;color:#fff;font-weight:700;font-size:13.5px;outline:none;">' +
            teacherOptionsHtml +
          '</select>' +
        '</div>' +

        // 2. Qidiruv qatori
        '<div>' +
          '<label style="display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:800;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;">' + pIco('search') + ' 2. O‘quvchini Qidirish</label>' +
          '<input type="text" id="eePaySearchInput" placeholder="Ism yoki guruh bo‘yicha tezkor qidirish..." style="width:100%;padding:10px 14px;background:#0f172a;border:1px solid rgba(255,255,255,0.15);border-radius:10px;color:#fff;font-size:13px;outline:none;box-sizing:border-box;" />' +
        '</div>' +

        // 3. O'quvchini tanlash
        '<div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">' +
            '<label style="display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:800;color:#cbd5e1;text-transform:uppercase;">' + pIco('user') + ' 3. O‘quvchini Tanlang:</label>' +
            '<span id="eePayStCountBadge" style="font-size:11px;color:#38bdf8;font-weight:700;">' + studentList.length + ' ta o‘quvchi</span>' +
          '</div>' +
          '<select id="eePayStSelect" style="width:100%;padding:12px;background:#1e293b;border:1px solid rgba(56,189,248,0.3);border-radius:12px;color:#fff;font-weight:700;font-size:13.5px;outline:none;">' +
          '</select>' +
        '</div>' +

        // 4. To'langan summa
        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#10b981;text-transform:uppercase;margin-bottom:6px;">To‘langan Summa (so‘m)</label>' +
          '<input type="number" id="eePayAmountInp" value="' + (paid || fee || 300000) + '" style="width:100%;padding:12px 14px;background:#1e293b;border:1.5px solid #10b981;border-radius:12px;color:#34d399;font-weight:900;font-size:18px;outline:none;box-sizing:border-box;" />' +
        '</div>' +

        // 5. To'lov usuli
        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;">To‘lov Usuli</label>' +
          '<select id="eePayMethodSelect" style="width:100%;padding:12px;background:#1e293b;border:1px solid rgba(255,255,255,0.12);border-radius:12px;color:#fff;font-weight:700;font-size:13.5px;outline:none;">' +
            '<option value="Click">Click</option>' +
            '<option value="Payme">Payme</option>' +
            '<option value="Uzum">Uzum Bank</option>' +
            '<option value="Naqd">Naqd Pul (Kassa)</option>' +
          '</select>' +
        '</div>' +
      '</div>' +

      '<div style="display:flex;gap:12px;margin-top:24px;">' +
        '<button id="eeCancelPayModal" style="flex:1;background:rgba(255,255,255,0.08);color:#94a3b8;border:none;border-radius:12px;padding:12px;font-weight:800;cursor:pointer;">Bekor Qilish</button>' +
        '<button id="eeSavePayModal" style="flex:1;background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:12px;padding:12px;font-weight:900;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;box-shadow:0 4px 15px rgba(16,185,129,0.4);">' + pIco('save') + ' To‘lovni Saqlash</button>' +
      '</div>' +
    '</div>';

    modalRoot.appendChild(m);
    var close = function() { m.remove(); };
    m.querySelector('#eeClosePayModal').onclick = close;
    m.querySelector('#eeCancelPayModal').onclick = close;

    var tSelect = m.querySelector('#eePayTeacherSelect');
    var sInput = m.querySelector('#eePaySearchInput');
    var stSelect = m.querySelector('#eePayStSelect');
    var stBadge = m.querySelector('#eePayStCountBadge');
    var amtInput = m.querySelector('#eePayAmountInp');

    // Dynamic Filter Function
    function renderFilteredStudents() {
      var selTid = tSelect.value;
      var q = sInput.value.trim().toLowerCase();

      var filtered = studentList.filter(function(st) {
        if (selTid) {
          var matchT = (st.teacherId === selTid);
          if (!matchT) {
            var tObj = teachersList.find(function(t) { return t.id === selTid; });
            if (tObj && tObj.name && st.teacherName && tObj.name.toLowerCase() === st.teacherName.toLowerCase()) {
              matchT = true;
            }
          }
          if (!matchT) return false;
        }
        if (q) {
          var sStr = (st.name + ' ' + (st.className || '') + ' ' + (st.teacherName || '')).toLowerCase();
          if (!sStr.includes(q)) return false;
        }
        return true;
      });

      stBadge.innerText = filtered.length + ' ta o‘quvchi';

      if (filtered.length === 0) {
        stSelect.innerHTML = '<option value="">Mos keluvchi o‘quvchi topilmadi</option>';
        return;
      }

      var optHtml = '';
      filtered.forEach(function(s) {
        var isSel = (s.id === selStId);
        optHtml += '<option value="' + esc(s.id) + '" ' + (isSel ? 'selected' : '') + '>' + esc(s.name) + ' (' + esc(s.className || 'Guruh') + (s.teacherName ? ' • ' + esc(s.teacherName) : '') + ')</option>';
      });
      stSelect.innerHTML = optHtml;

      var currentChosen = filtered.find(function(x) { return x.id === stSelect.value; }) || filtered[0];
      if (currentChosen) {
        amtInput.value = currentChosen.fee || 300000;
      }
    }

    tSelect.onchange = renderFilteredStudents;
    sInput.oninput = renderFilteredStudents;

    stSelect.onchange = function() {
      var currentChosen = studentList.find(function(x) { return x.id === stSelect.value; });
      if (currentChosen) {
        amtInput.value = currentChosen.fee || 300000;
      }
    };

    renderFilteredStudents();

    m.querySelector('#eeSavePayModal').onclick = function() {
      var sId = stSelect.value;
      if (!sId) {
        alert("Iltimos, o‘quvchini tanlang!");
        return;
      }
      var amt = parseInt(amtInput.value, 10) || 0;
      var method = m.querySelector('#eePayMethodSelect').value;

      var st = studentList.find(function(x) { return x.id === sId; });
      var feeVal = (st && st.fee) || 300000;
      var status = amt >= feeVal ? 'paid' : (amt > 0 ? 'partial' : 'unpaid');

      var matchedClassId = (st && st.classId) || '';
      var payNowDate = new Date(Date.now() + (typeof window._internetTimeOffset === 'number' ? window._internetTimeOffset : 0));
      if (payNowDate.getFullYear() < 2026) payNowDate.setFullYear(2026);
      var payDateIso = payNowDate.getFullYear() + '-' + String(payNowDate.getMonth() + 1).padStart(2, '0') + '-' + String(payNowDate.getDate()).padStart(2, '0');

      var upd = {
        fee: feeVal,
        paid: amt,
        status: status,
        method: method,
        date: amt > 0 ? payDateIso : 'To‘lanmagan',
        classId: matchedClassId,
        updatedAt: Date.now()
      };

      // Update strictly ONLY in the student's single canonical class (never multiply across classes!)
      var targetCls = matchedClassId ? (S.classes || []).find(function(c) { return c && c.id === matchedClassId; }) : null;
      if (!targetCls) {
        targetCls = (S.classes || []).find(function(c) {
          return c && (c.students || []).some(function(x) { return x && (x.id === sId || x.email === sId); });
        });
      }
      if (targetCls) {
        if (!targetCls.studentPayments) targetCls.studentPayments = {};
        upd.classId = targetCls.id;
        matchedClassId = targetCls.id;
        targetCls.studentPayments[sId] = upd;
      }

      if (!S.finance.studentFees) S.finance.studentFees = {};
      S.finance.studentFees[sId] = upd;

      saveStore();
      if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
        window.EthithSync.publishLive({
          type: 'PAYMENT_UPDATE',
          classId: matchedClassId,
          stId: sId,
          payment: upd
        });
      }
      showToast((st ? st.name : 'O‘quvchi') + " to‘lovi (" + fmtUZS(amt) + ") muvaffaqiyatli qabul qilindi!");
      close();
      EE.renderFinanceUnifiedView(container, activeTab || 'overview');
    };
  };

  // --------------------------------------------------------------------------
  // MODAL: EDIT TEACHER PAYROLL (HOURLY RATE & HOURS & BONUS)
  // --------------------------------------------------------------------------
  EE.openEditTeacherPayrollModal = function(container, S, tid) {
    var t = S.teachers.find(function(x) { return x.id === tid; });
    if (!t) return;

    var modalRoot = document.getElementById('eaGlobalModalRoot') || document.body;
    var existing = document.getElementById('eeFinTeacherModalOverlay');
    if (existing) existing.remove();

    var hours = Number(t.teachingHours) || 0;
    var rate = Number(t.hourlyRate) || 100000;
    var share = (t.salarySharePercent !== undefined) ? Number(t.salarySharePercent) : 50;
    var unpaid = Number(t.unpaidMonths) || 0;
    var isPaid = (t.paidThisMonth === true);

    var m = document.createElement('div');
    m.id = 'eeFinTeacherModalOverlay';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(24px);z-index:2147483645;display:flex;align-items:center;justify-content:center;padding:16px;';

    var mIco = window.ethIcon ? window.ethIcon : function() { return ''; };
    var mTile = window.ethTile ? window.ethTile : function() { return ''; };

    m.innerHTML = '<div style="background:rgba(15,23,42,0.96);border:1.5px solid rgba(56,189,248,0.4);border-radius:24px;max-width:500px;width:100%;padding:26px 28px;color:#f8fafc;box-shadow:0 25px 60px rgba(0,0,0,0.7),0 0 40px rgba(56,189,248,0.2);">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:14px;">' +
        '<div style="display:flex;align-items:center;gap:12px;">' +
          mTile('settings', 'sky') +
          '<h3 style="margin:0;font-size:18px;font-weight:900;color:#fff;">O‘qituvchi Maosh Ulushi va Parametrlari</h3>' +
        '</div>' +
        '<button id="eeCloseTeacherModal" style="background:none;border:none;color:#94a3b8;font-size:20px;cursor:pointer;display:inline-flex;">' + mIco('close') + '</button>' +
      '</div>' +

      '<div style="display:flex;flex-direction:column;gap:14px;">' +
        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;">O‘qituvchi Ismi</label>' +
          '<input type="text" id="eeEditTName" value="' + esc(t.name) + '" style="width:100%;padding:11px 14px;background:#1e293b;border:1px solid rgba(255,255,255,0.12);border-radius:12px;color:#fff;font-weight:700;font-size:13.5px;outline:none;box-sizing:border-box;" />' +
        '</div>' +

        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#c084fc;text-transform:uppercase;margin-bottom:6px;">O‘quvchi To‘lovidan Ustoz Ulushi Foizi (%)</label>' +
          '<input type="number" id="eeEditTShare" min="0" max="100" value="' + share + '" style="width:100%;padding:12px 14px;background:#1e293b;border:1.5px solid #a855f7;border-radius:12px;color:#c084fc;font-weight:900;font-size:18px;outline:none;box-sizing:border-box;" />' +
          '<small style="color:#94a3b8;font-size:11px;margin-top:4px;display:block;">Masalan: 50% kiritilsa, har bir to‘langan o‘quvchi pulining 50 foizi ushbu ustoz maoshiga real vaqtda qo‘shiladi.</small>' +
        '</div>' +

        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#38bdf8;text-transform:uppercase;margin-bottom:6px;">1 Ta O‘quvchining Standart Oylik To‘lovi (so‘m)</label>' +
          '<input type="number" id="eeEditTFee" value="' + (Number(t.studentMonthlyFee) || 300000) + '" style="width:100%;padding:11px 14px;background:#1e293b;border:1.5px solid #38bdf8;border-radius:12px;color:#38bdf8;font-weight:900;font-size:16px;outline:none;box-sizing:border-box;" />' +
          '<small style="color:#94a3b8;font-size:11px;margin-top:4px;display:block;">Har bir to‘lagan o‘quvchi summasining ' + share + '% qismi ushbu o‘qituvchining maoshiga hisoblanadi.</small>' +
        '</div>' +

        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">' +
          '<div>' +
            '<label style="display:block;font-size:11.5px;font-weight:800;color:#fbbf24;text-transform:uppercase;margin-bottom:6px;">Berilmagan Oylar Soni</label>' +
            '<select id="eeEditTUnpaidMonths" style="width:100%;padding:11px 12px;background:#1e293b;border:1px solid rgba(245,158,11,0.4);border-radius:12px;color:#fbbf24;font-weight:800;font-size:13px;outline:none;">' +
              '<option value="0"' + (unpaid === 0 ? ' selected' : '') + '>0 oy (Qarzdorlik yo‘q)</option>' +
              '<option value="1"' + (unpaid === 1 ? ' selected' : '') + '>1 oylik berilmagan</option>' +
              '<option value="2"' + (unpaid === 2 ? ' selected' : '') + '>2 oylik berilmagan</option>' +
              '<option value="3"' + (unpaid === 3 ? ' selected' : '') + '>3 oylik berilmagan</option>' +
            '</select>' +
          '</div>' +
          '<div>' +
            '<label style="display:block;font-size:11.5px;font-weight:800;color:#cbd5e1;text-transform:uppercase;margin-bottom:6px;">Oylik Holati</label>' +
            '<select id="eeEditTPaidStatus" style="width:100%;padding:11px 12px;background:#1e293b;border:1px solid rgba(255,255,255,0.15);border-radius:12px;color:#fff;font-weight:800;font-size:13px;outline:none;">' +
              '<option value="unpaid"' + (!isPaid ? ' selected' : '') + '>Hisoblanmoqda (Kutilmoqda)</option>' +
              '<option value="paid"' + (isPaid ? ' selected' : '') + '>Oylik To‘landi</option>' +
            '</select>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div style="display:flex;gap:12px;margin-top:24px;">' +
        '<button id="eeDeleteTeacherModalBtn" style="background:rgba(239,68,68,0.15);color:#f87171;border:1px solid rgba(239,68,68,0.4);border-radius:12px;padding:12px 16px;font-weight:900;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">' + mIco('trash') + ' O‘chirish</button>' +
        '<button id="eeCancelTeacherModal" style="flex:1;background:rgba(255,255,255,0.08);color:#94a3b8;border:none;border-radius:12px;padding:12px;font-weight:800;cursor:pointer;">Bekor Qilish</button>' +
        '<button id="eeSaveTeacherModal" style="flex:1;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;border-radius:12px;padding:12px;font-weight:900;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;box-shadow:0 4px 15px rgba(2,132,199,0.4);">' + mIco('save') + ' Saqlash</button>' +
      '</div>' +
    '</div>';

    modalRoot.appendChild(m);
    var close = function() { m.remove(); };
    m.querySelector('#eeCloseTeacherModal').onclick = close;
    m.querySelector('#eeCancelTeacherModal').onclick = close;

    var delBtn = m.querySelector('#eeDeleteTeacherModalBtn');
    if (delBtn) {
      delBtn.onclick = function() {
        close();
        EE.deleteTeacher(container, S, t.id, t.name);
      };
    }

    m.querySelector('#eeSaveTeacherModal').onclick = function() {
      var nName = m.querySelector('#eeEditTName').value.trim();
      var nFeeInput = m.querySelector('#eeEditTFee');
      var nFee = nFeeInput ? (parseInt(nFeeInput.value, 10) || 300000) : (t.studentMonthlyFee || 300000);
      var nShare = parseInt(m.querySelector('#eeEditTShare').value, 10);
      if (isNaN(nShare)) nShare = 50;
      nShare = Math.max(0, Math.min(100, nShare));

      var nUnpaid = parseInt(m.querySelector('#eeEditTUnpaidMonths').value, 10) || 0;
      var statusVal = m.querySelector('#eeEditTPaidStatus').value;

      t.name = nName || t.name;
      t.studentMonthlyFee = nFee;
      t.salarySharePercent = nShare;
      t.unpaidMonths = nUnpaid;
      t.paidThisMonth = (statusVal === 'paid');
      t.updatedAt = Date.now();

      // Save to permanent teacher settings map in localStorage
      try {
        var tMap = JSON.parse(localStorage.getItem('ethith_teacher_settings') || '{}');
        tMap[t.id] = {
          salarySharePercent: t.salarySharePercent,
          studentMonthlyFee: t.studentMonthlyFee,
          unpaidMonths: t.unpaidMonths,
          paidThisMonth: t.paidThisMonth,
          updatedAt: t.updatedAt
        };
        localStorage.setItem('ethith_teacher_settings', JSON.stringify(tMap));
      } catch(e) {}

      saveStore();
      if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
        window.EthithSync.publishLive({
          type: 'TEACHER_PAYROLL_UPDATED',
          teacherId: t.id,
          name: t.name,
          studentMonthlyFee: t.studentMonthlyFee,
          salarySharePercent: t.salarySharePercent,
          unpaidMonths: t.unpaidMonths,
          paidThisMonth: t.paidThisMonth,
          updatedAt: t.updatedAt
        });
      }
      showToast("✓ " + t.name + " maosh ulushi (" + nShare + "%) va parametrlari saqlandi!");
      close();
      EE.renderFinanceUnifiedView(container, 'teachers');
    };
  };


  // DELETE TEACHER METHOD
  EE.deleteTeacher = function(container, S, tid, tName) {
    if (!tid) return;
    var tObj = (S.teachers || []).find(function(x) { return x.id === tid; });
    var nameToDisplay = tName || (tObj ? tObj.name : 'O‘qituvchi');
    if (!confirm("Haqiqatan ham \"" + nameToDisplay + "\" o‘qituvchisini tizimdan butunlay o‘chirmoqchimisiz?\n\n• O‘qituvchi va uning tizim profili o‘chiriladi\n• Guruhlar saqlanadi va o‘qituvchisiz (bo‘sh) holatga o‘tkaziladi")) {
      return;
    }

    // Record snapshot to Ctrl+Z Undo
    if (window.EthithUndo && typeof window.EthithUndo.record === 'function') {
      var teacherBackup = tObj ? JSON.parse(JSON.stringify(tObj)) : { id: tid, name: nameToDisplay };
      var affectedClasses = [];
      if (Array.isArray(S.classes)) {
        S.classes.forEach(function(cls) {
          if (cls.teacherId === tid) {
            affectedClasses.push({ id: cls.id, name: cls.name });
          }
        });
      }
      var affectedAccounts = [];
      if (Array.isArray(S.accounts)) {
        S.accounts.forEach(function(acc) {
          if (acc.id === tid || acc.teacherId === tid) {
            affectedAccounts.push(JSON.parse(JSON.stringify(acc)));
          }
        });
      }
      window.EthithUndo.record({
        type: 'delete_teacher',
        teacher: teacherBackup,
        classes: affectedClasses,
        accounts: affectedAccounts
      });
    }

    var tObj = (S.teachers || []).find(function(item) { return item && item.id === tid; });
    var tLogin = tObj ? tObj.login : null;

    if (!Array.isArray(S.deletedTeacherIds)) S.deletedTeacherIds = [];
    if (S.deletedTeacherIds.indexOf(tid) === -1) S.deletedTeacherIds.push(tid);
    if (tLogin && S.deletedTeacherIds.indexOf(tLogin) === -1) S.deletedTeacherIds.push(tLogin);

    try {
      var lsDel = JSON.parse(localStorage.getItem('ethith_deleted_teacher_ids') || '[]');
      if (!Array.isArray(lsDel)) lsDel = [];
      if (lsDel.indexOf(tid) === -1) lsDel.push(tid);
      if (tLogin && lsDel.indexOf(tLogin) === -1) lsDel.push(tLogin);
      localStorage.setItem('ethith_deleted_teacher_ids', JSON.stringify(lsDel));
    } catch(e) {}

    // 1. Remove from teachers strictly by ID and login
    S.teachers = (S.teachers || []).filter(function(x) { return x && x.id !== tid && (!tLogin || x.login !== tLogin); });
    if (window.ETHITH_INITIAL_STORE && Array.isArray(window.ETHITH_INITIAL_STORE.teachers)) {
      window.ETHITH_INITIAL_STORE.teachers = window.ETHITH_INITIAL_STORE.teachers.filter(function(x) { return x && x.id !== tid && (!tLogin || x.login !== tLogin); });
    }

    // 2. Remove teacher login from accounts strictly by teacher ID and login
    if (Array.isArray(S.accounts)) {
      S.accounts = S.accounts.filter(function(a) {
        return a && a.id !== tid && a.teacherId !== tid && (!tLogin || a.login !== tLogin);
      });
    }

    // 3. Unbind classes strictly by ID (never loose name matching!)
    if (Array.isArray(S.classes)) {
      S.classes.forEach(function(cls) {
        if (cls.teacherId === tid || (tLogin && cls.teacherId === tLogin)) {
          cls.teacherId = '';
          cls.teacherName = 'Biriktirilmagan';
        }
      });
    }

    // 4. Save and broadcast
    saveStore();
    if (window.EthithSync) {
      if (typeof window.EthithSync.publishLive === 'function') {
        window.EthithSync.publishLive({
          type: 'TEACHER_DELETED',
          teacherId: tid,
          teacherLogin: tLogin
        });
      }
      if (typeof window.EthithSync.broadcastState === 'function') {
        window.EthithSync.broadcastState('teacher_deleted', { tid: tid, tLogin: tLogin });
      }
      if (typeof window.EthithSync.pushRemoteStore === 'function') {
        window.EthithSync.pushRemoteStore();
      }
    }

    showToast("🗑️ " + nameToDisplay + " tizimdan butunlay o‘chirildi!");
    if (window._ethithRefreshTeachersList) {
      window._ethithRefreshTeachersList();
    } else {
      EE.renderFinanceUnifiedView(container, 'teachers');
    }
  };

  // --------------------------------------------------------------------------
  // MODAL: CYBER-NEON OYLIK TARIF BELGILASH
  // (Yakka o'quvchi yoki barcha o'quvchilar uchun bir marta bosish bilan o'rnatish)
  // --------------------------------------------------------------------------
  EE.openCyberNeonTariffModal = function(container, S, targetStudent) {
    var modalRoot = document.getElementById('eaGlobalModalRoot') || document.body;
    var existing = document.getElementById('eeCyberNeonTariffOverlay');
    if (existing) existing.remove();

    var currentFee = targetStudent ? (targetStudent.fee || 300000) : (S.finance.defaultFee || 300000);

    var m = document.createElement('div');
    m.id = 'eeCyberNeonTariffOverlay';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(24px);z-index:2147483645;display:flex;align-items:center;justify-content:center;padding:16px;';

    var tModalIco = window.ethIcon ? window.ethIcon : function() { return ''; };
    var tModalTile = window.ethTile ? window.ethTile : function() { return ''; };

    m.innerHTML = '<div style="background:radial-gradient(circle at 10% 20%, rgba(56,189,248,0.2), transparent 45%), radial-gradient(circle at 90% 80%, rgba(16,185,129,0.18), transparent 45%), linear-gradient(135deg, rgba(15,23,42,0.98), rgba(30,41,59,0.94));border:1.5px solid rgba(56,189,248,0.55);box-shadow:0 0 45px rgba(56,189,248,0.35), 0 25px 70px rgba(0,0,0,0.85);border-radius:24px;max-width:480px;width:100%;padding:26px 28px;color:#f8fafc;position:relative;overflow:hidden;">' +
      // Glowing accent line
      '<div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#0284c7,#38bdf8,#10b981,#34d399);box-shadow:0 0 14px rgba(56,189,248,0.8);"></div>' +
      
      // Header
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:14px;">' +
        '<div style="display:flex;align-items:center;gap:12px;">' +
          tModalTile('bolt', 'cyan', 'lg') +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<h3 style="margin:0;font-size:18px;font-weight:900;color:#fff;letter-spacing:-0.3px;">Oylik Tarifni Belgilash</h3>' +
            '</div>' +
            '<div style="font-size:12px;color:#94a3b8;margin-top:2px;">' +
              (targetStudent ? ('O‘quvchi: <b style="color:#38bdf8;">' + esc(targetStudent.name) + '</b>' + (targetStudent.className ? (' (' + esc(targetStudent.className) + ')') : '')) : 'Butun markaz o‘quvchilari uchun umumiy oylik tarif') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<button id="eeCloseTariffModal" style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);color:#94a3b8;font-size:18px;cursor:pointer;border-radius:10px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;transition:all 0.2s;">' + tModalIco('close') + '</button>' +
      '</div>' +

      // Form body
      '<div style="display:flex;flex-direction:column;gap:16px;">' +
        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#38bdf8;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px;">Oylik To‘lov Miqdori (so‘mda):</label>' +
          '<div style="position:relative;">' +
            '<input type="number" id="eeCyberTariffInput" value="' + currentFee + '" step="10000" style="width:100%;padding:14px 16px;background:#0f172a;border:2px solid #38bdf8;border-radius:14px;color:#38bdf8;font-weight:900;font-size:22px;outline:none;box-sizing:border-box;box-shadow:0 0 20px rgba(56,189,248,0.25);font-family:monospace;" />' +
            '<span style="position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:11.5px;font-weight:900;color:#94a3b8;pointer-events:none;background:rgba(15,23,42,0.85);padding:3px 8px;border-radius:6px;border:1px solid rgba(255,255,255,0.1);">SO‘M / OY</span>' +
          '</div>' +
          '<div id="eeCyberTariffFormatted" style="font-size:13.5px;font-weight:800;color:#34d399;margin-top:6px;font-family:monospace;">' + fmtUZS(currentFee) + '</div>' +
        '</div>' +

        // Quick Preset Chips
        '<div>' +
          '<div style="font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;">Tezkor Tanlov (Ommabop narxlar):</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            [200000, 250000, 300000, 350000, 400000, 500000].map(function(amt) {
              return '<button type="button" class="ee-cyber-chip" data-amt="' + amt + '" style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.15);color:#cbd5e1;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;font-family:monospace;transition:all 0.15s;">' + (amt / 1000) + ' ming</button>';
            }).join('') +
          '</div>' +
        '</div>' +

        // Action Buttons
        '<div style="display:flex;flex-direction:column;gap:10px;margin-top:6px;">' +
          (targetStudent ? (
            '<button id="eeSaveSingleTariffBtn" style="background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;border:none;border-radius:12px;padding:12px 18px;font-size:13.5px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 4px 18px rgba(2,132,199,0.35);transition:all 0.2s;">' +
              tModalIco('save') + ' Faqat "' + esc(targetStudent.name) + '" Uchun Saqlash' +
            '</button>'
          ) : '') +
          '<button id="eeSaveGlobalTariffBtn" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:12px;padding:13px 18px;font-size:14px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 0 25px rgba(16,185,129,0.45);transition:all 0.2s;">' +
            tModalIco('bolt') + ' Hamma Uchun Belgilash (Barcha O‘quvchilarga)' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</div>';

    modalRoot.appendChild(m);
    var close = function() { m.remove(); };
    m.querySelector('#eeCloseTariffModal').onclick = close;

    var inp = m.querySelector('#eeCyberTariffInput');
    var fmtLabel = m.querySelector('#eeCyberTariffFormatted');

    inp.oninput = function() {
      var val = parseInt(inp.value, 10) || 0;
      fmtLabel.innerText = fmtUZS(val);
    };

    m.querySelectorAll('.ee-cyber-chip').forEach(function(chip) {
      chip.onclick = function() {
        inp.value = chip.getAttribute('data-amt');
        inp.dispatchEvent(new Event('input'));
      };
    });

    var singleBtn = m.querySelector('#eeSaveSingleTariffBtn');
    if (singleBtn && targetStudent) {
      singleBtn.onclick = function() {
        var val = parseInt(inp.value, 10);
        if (!val || val <= 0) { alert("Iltimos, haqiqiy summa kiriting!"); return; }

        if (!S.finance.studentFees) S.finance.studentFees = {};
        if (!S.finance.studentFees[targetStudent.id]) S.finance.studentFees[targetStudent.id] = { paid: 0, status: 'unpaid' };
        var tNow = Date.now();
        S.finance.studentFees[targetStudent.id].fee = val;
        S.finance.studentFees[targetStudent.id].updatedAt = tNow;

        var singleClsId = '';
        (S.classes || []).forEach(function(cls) {
          if (!cls.studentPayments) cls.studentPayments = {};
          if (cls.studentPayments[targetStudent.id]) {
            cls.studentPayments[targetStudent.id].fee = val;
            cls.studentPayments[targetStudent.id].updatedAt = tNow;
            singleClsId = cls.id;
          }
        });

        saveStore();
        if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
          window.EthithSync.publishLive({
            type: 'PAYMENT_UPDATE',
            classId: singleClsId,
            stId: targetStudent.id,
            payment: S.finance.studentFees[targetStudent.id]
          });
        }
        close();
        showToast(targetStudent.name + " uchun oylik tarif " + fmtUZS(val) + " qilib belgilandi!");
        EE.renderFinanceUnifiedView(container, 'students');
      };
    }

    m.querySelector('#eeSaveGlobalTariffBtn').onclick = function() {
      var val = parseInt(inp.value, 10);
      if (!val || val <= 0) { alert("Iltimos, haqiqiy summa kiriting!"); return; }

      if (!S.finance.studentFees) S.finance.studentFees = {};
      S.finance.defaultFee = val;
      var gNow = Date.now();
      var count = 0;

      (S.classes || []).forEach(function(cls) {
        if (!cls.studentPayments) cls.studentPayments = {};
        (cls.students || []).forEach(function(st) {
          var sid = st.id || st.email;
          if (sid) {
            count++;
            if (!cls.studentPayments[sid]) {
              cls.studentPayments[sid] = { fee: val, paid: 0, status: 'unpaid', updatedAt: gNow };
            } else {
              cls.studentPayments[sid].fee = val;
              cls.studentPayments[sid].updatedAt = gNow;
            }

            if (!S.finance.studentFees[sid]) {
              S.finance.studentFees[sid] = { fee: val, paid: 0, status: 'unpaid', updatedAt: gNow };
            } else {
              S.finance.studentFees[sid].fee = val;
              S.finance.studentFees[sid].updatedAt = gNow;
            }
          }
        });
      });

      saveStore();
      if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
        var gClassPays = {};
        (S.classes || []).forEach(function(c) { if (c && c.id && c.studentPayments) gClassPays[c.id] = c.studentPayments; });
        window.EthithSync.publishLive({
          type: 'TARIFF_UPDATED',
          finance: S.finance,
          classPayments: gClassPays
        });
      }
      close();
      showToast("⚡ Barcha (" + count + " ta) o‘quvchilar uchun oylik tarif " + fmtUZS(val) + " qilib belgilandi!");
      EE.renderFinanceUnifiedView(container, 'students');
    };
  };


  // --------------------------------------------------------------------------
  // MODAL: ADD EXPENSE
  // --------------------------------------------------------------------------
  EE.openAddExpenseModal = function(container, S, activeTab) {
    var modalRoot = document.getElementById('eaGlobalModalRoot') || document.body;
    var existing = document.getElementById('eeFinExpModalOverlay');
    if (existing) existing.remove();

    var now = new Date();
    var curDateStr = now.toISOString().split('T')[0];
    var curTimeStr = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');

    var m = document.createElement('div');
    m.id = 'eeFinExpModalOverlay';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(24px);z-index:2147483645;display:flex;align-items:center;justify-content:center;padding:16px;';

    var exIco = window.ethIcon ? window.ethIcon : function() { return ''; };
    var exTile = window.ethTile ? window.ethTile : function() { return ''; };

    m.innerHTML = '<div style="background:rgba(15,23,42,0.96);border:1.5px solid rgba(239,68,68,0.4);border-radius:24px;max-width:480px;width:100%;padding:26px 28px;color:#f8fafc;box-shadow:0 25px 60px rgba(0,0,0,0.7),0 0 40px rgba(239,68,68,0.25);">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:14px;">' +
        '<div style="display:flex;align-items:center;gap:12px;">' +
          exTile('receipt', 'rose') +
          '<h3 style="margin:0;font-size:18px;font-weight:900;color:#fff;">Yangi Operatsion Xarajat Kiritish</h3>' +
        '</div>' +
        '<button id="eeCloseExpModal" style="background:none;border:none;color:#94a3b8;font-size:20px;cursor:pointer;display:inline-flex;">' + exIco('close') + '</button>' +
      '</div>' +

      '<div style="display:flex;flex-direction:column;gap:14px;">' +
        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;">Nega Qilingan? (Xarajat sababi / nomi)</label>' +
          '<input type="text" id="eeExpTitleInp" placeholder="masalan: 3-bino oylik ijarasi yoki proyektor lampasi" style="width:100%;padding:11px 14px;background:#1e293b;border:1px solid rgba(255,255,255,0.12);border-radius:12px;color:#fff;font-weight:700;font-size:13.5px;outline:none;box-sizing:border-box;" />' +
        '</div>' +

        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#ef4444;text-transform:uppercase;margin-bottom:6px;">Qancha? (Xarajat summasi - so‘mda)</label>' +
          '<input type="number" id="eeExpAmountInp" placeholder="1500000" style="width:100%;padding:12px 14px;background:#1e293b;border:1.5px solid #ef4444;border-radius:12px;color:#fca5a5;font-weight:900;font-size:17px;outline:none;box-sizing:border-box;" />' +
        '</div>' +

        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#94a3b8;text-transform:uppercase;margin-bottom:6px;">Kategoriya</label>' +
          '<select id="eeExpCatSelect" style="width:100%;padding:12px;background:#1e293b;border:1px solid rgba(255,255,255,0.12);border-radius:12px;color:#fff;font-weight:700;font-size:13.5px;outline:none;">' +
            '<option value="rent">Bino Ijarasi</option>' +
            '<option value="electricity">Elektr Energiyasi (Tok)</option>' +
            '<option value="utilities">Kommunal (Suv, isitish, chiqindi)</option>' +
            '<option value="internet">Internet &amp; LMS Server</option>' +
            '<option value="equipment">Jihozlar va Tamir</option>' +
            '<option value="marketing">Marketing &amp; Reklama</option>' +
            '<option value="other">Xo‘jalik va Boshqalar</option>' +
          '</select>' +
        '</div>' +

        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">' +
          '<div>' +
            '<label style="display:flex;align-items:center;gap:5px;font-size:11.5px;font-weight:800;color:#38bdf8;text-transform:uppercase;margin-bottom:6px;">' + exIco('calendar') + ' Qachon? (Sana)</label>' +
            '<input type="date" id="eeExpDateInp" value="' + curDateStr + '" style="width:100%;padding:10px 12px;background:#1e293b;border:1px solid rgba(56,189,248,0.35);border-radius:12px;color:#fff;font-weight:700;font-size:13px;outline:none;box-sizing:border-box;" />' +
          '</div>' +
          '<div>' +
            '<label style="display:flex;align-items:center;gap:5px;font-size:11.5px;font-weight:800;color:#c084fc;text-transform:uppercase;margin-bottom:6px;">' + exIco('timer') + ' Qaysi soatda?</label>' +
            '<input type="time" id="eeExpTimeInp" value="' + curTimeStr + '" style="width:100%;padding:10px 12px;background:#1e293b;border:1px solid rgba(168,85,247,0.35);border-radius:12px;color:#fff;font-weight:700;font-size:13px;outline:none;box-sizing:border-box;" />' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div style="display:flex;gap:12px;margin-top:24px;">' +
        '<button id="eeCancelExpModal" style="flex:1;background:rgba(255,255,255,0.08);color:#94a3b8;border:none;border-radius:12px;padding:12px;font-weight:800;cursor:pointer;">Bekor Qilish</button>' +
        '<button id="eeSaveExpModal" style="flex:1;background:linear-gradient(135deg,#ef4444,#dc2626);color:#fff;border:none;border-radius:12px;padding:12px;font-weight:900;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;box-shadow:0 4px 15px rgba(239,68,68,0.4);">' + exIco('save') + ' Xarajatni Saqlash</button>' +
      '</div>' +
    '</div>';

    modalRoot.appendChild(m);
    var close = function() { m.remove(); };
    m.querySelector('#eeCloseExpModal').onclick = close;
    m.querySelector('#eeCancelExpModal').onclick = close;

    m.querySelector('#eeSaveExpModal').onclick = function() {
      var title = m.querySelector('#eeExpTitleInp').value.trim();
      var amt = parseInt(m.querySelector('#eeExpAmountInp').value, 10) || 0;
      var cat = m.querySelector('#eeExpCatSelect').value;
      var dVal = m.querySelector('#eeExpDateInp').value || curDateStr;
      var tVal = m.querySelector('#eeExpTimeInp').value || curTimeStr;

      if (!title || amt <= 0) { alert("Iltimos, xarajat sababi (nomi) va summasini to‘g‘ri kiriting!"); return; }

      var icons = { rent: '🏢', electricity: '⚡', utilities: '💧', internet: '🌐', equipment: '💻', marketing: '📣', other: '🛠️' };

      var newExpObj = {
        id: 'e_' + Date.now(),
        category: cat,
        title: title,
        amount: amt,
        icon: icons[cat] || '💸',
        date: dVal,
        time: tVal,
        createdAt: Date.now()
      };
      S.finance.expenses.unshift(newExpObj);

      saveStore();
      if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
        window.EthithSync.publishLive({
          type: 'EXPENSE_ADDED',
          expense: newExpObj
        });
      }
      showToast("Xarajat (" + fmtUZS(amt) + ") muvaffaqiyatli saqlandi!");
      close();
      EE.renderFinanceUnifiedView(container, activeTab || 'expenses');
    };
  };

  EE.renderTimetableView = function(container) {
    if (!container) return;
    if (window.EthithAttendance && typeof window.EthithAttendance.render === 'function') {
      window.EthithAttendance.activeClassId = null;
      window.EthithAttendance.activeTeacherId = null;
      window.EthithAttendance.render(container);
      return;
    }
    var S = getStore();
    var timetable = S.timetable || [];
    var isStaff = isAdminOrTeacher();

    var days = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
    var timeSlots = ["08:00 - 09:30", "10:00 - 11:30", "14:00 - 15:30", "16:00 - 17:30", "18:00 - 19:30"];

    var h = '<div class="ee-timetable-wrap" style="max-width:1200px;margin:0 auto;padding:16px 20px 80px;">' +
      '<div style="background:linear-gradient(135deg,rgba(15,23,42,0.9),rgba(30,41,59,0.85));border:1px solid rgba(245,158,11,0.25);border-radius:20px;padding:22px 26px;margin-bottom:20px;box-shadow:0 8px 32px rgba(0,0,0,0.35);backdrop-filter:blur(16px);">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:10px;">' +
              '<span style="font-size:26px;">📅</span>' +
              '<h2 style="margin:0;font-size:22px;font-weight:900;color:#f8fafc;">Umumiy Darslar Jadvali va Guruh Sig‘imlari</h2>' +
            '</div>' +
            '<p style="margin:6px 0 0;font-size:13.5px;color:#94a3b8;">O‘qituvchilar dars vaqtlari, xonalar va har bir guruhdagi maksimal o‘quvchilar soni.</p>' +
          '</div>' +
          (isStaff ? '<button id="eeAddScheduleSlotBtn" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:none;border-radius:12px;padding:9px 18px;font-size:13px;font-weight:800;cursor:pointer;">+ Yangi Dars Qo‘shish</button>' : '') +
        '</div>' +
      '</div>';

    // Grid of Timetable
    h += '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;">';
    timetable.forEach(function(slot) {
      var cls = (S.classes || []).find(function(c) { return c.id === slot.classId; });
      var stCount = cls ? (cls.students || []).length : 0;
      var maxCap = cls ? (cls.maxCapacity || 18) : 18;
      var isFull = (stCount >= maxCap);
      var freeSlots = Math.max(0, maxCap - stCount);

      h += '<div style="background:rgba(15,23,42,0.8);border:1px solid ' + (isFull ? 'rgba(239,68,68,0.4)' : 'rgba(56,189,248,0.25)') + ';border-radius:18px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 6px 20px rgba(0,0,0,0.3);">' +
        '<div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">' +
            '<span style="background:rgba(245,158,11,0.15);color:#fcd34d;font-size:11.5px;font-weight:900;padding:3px 10px;border-radius:6px;border:1px solid rgba(245,158,11,0.3);">' + esc(slot.time) + '</span>' +
            '<span style="font-size:11.5px;color:#94a3b8;font-weight:700;">' + esc(slot.days) + '</span>' +
          '</div>' +
          '<div style="font-size:16px;font-weight:900;color:#f8fafc;margin-bottom:6px;">' + esc(slot.className) + '</div>' +
          '<div style="font-size:13px;color:#38bdf8;font-weight:700;margin-bottom:4px;">👨‍🏫 ' + esc(slot.teacherName) + '</div>' +
          '<div style="font-size:12px;color:#94a3b8;margin-bottom:14px;">🚪 ' + esc(slot.room || 'Xona 101') + '</div>' +
        '</div>' +
        '<div>' +
          '<div style="background:rgba(30,41,59,0.7);border-radius:12px;padding:10px 14px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;">' +
            '<span style="font-size:12px;color:#94a3b8;font-weight:700;">Guruh Sig‘imi:</span>' +
            '<span style="font-size:12px;font-weight:900;color:' + (isFull ? '#f87171' : '#34d399') + ';">' +
              stCount + ' / ' + maxCap + ' (' + (isFull ? 'To‘lgan' : freeSlots + ' ta bo‘sh') + ')' +
            '</span>' +
          '</div>' +
          (isStaff ? '<div style="display:flex;justify-content:flex-end;gap:6px;">' +
            '<button class="ee-edit-slot-btn" data-slotid="' + slot.id + '" style="background:rgba(255,255,255,0.08);border:none;color:#cbd5e1;padding:5px 10px;border-radius:6px;font-size:11px;font-weight:800;cursor:pointer;">✏️ Tahrirlash</button>' +
            '<button class="ee-del-slot-btn" data-slotid="' + slot.id + '" style="background:none;border:none;color:#ef4444;font-size:11px;font-weight:800;cursor:pointer;">🗑</button>' +
          '</div>' : '') +
        '</div>' +
      '</div>';
    });
    h += '</div></div>';
    container.innerHTML = h;

    // Add slot button
    var addBtn = container.querySelector('#eeAddScheduleSlotBtn');
    if (addBtn) {
      addBtn.onclick = function() {
        var time = prompt("Dars vaqti (masalan: 08:00 - 09:30):", "08:00 - 09:30");
        if (!time) return;
        var days = prompt("Dars kunlari (masalan: Du-Chor-Jum):", "Du-Chor-Jum");
        var teacher = prompt("O‘qituvchi ismi:", "Zizi Ustoz");
        var clsName = prompt("Guruh nomi:", "IELTS Intensive");
        var room = prompt("Xona:", "Room 101");

        timetable.push({
          id: 'tt_' + Date.now(),
          time: time,
          days: days || 'Du-Chor-Jum',
          teacherName: teacher || 'Ustoz',
          className: clsName || 'General English',
          room: room || 'Room 101',
          classId: (S.classes[0] ? S.classes[0].id : 'cls_1')
        });
        saveStore();
        if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
          window.EthithSync.publishLive({ type: 'TIMETABLE_UPDATED', timetable: S.timetable });
        }
        showToast("Yangi dars jadvalga qo‘shildi!");
        EE.renderTimetableView(container);
      };
    }

    container.querySelectorAll('.ee-edit-slot-btn').forEach(function(b) {
      b.onclick = function() {
        var sid = b.getAttribute('data-slotid');
        var slot = (S.timetable || []).find(function(x) { return x.id === sid; });
        if (!slot) return;
        var nTime = prompt("Dars vaqti:", slot.time || "08:00 - 09:30");
        if (nTime === null) return;
        var nDays = prompt("Dars kunlari:", slot.days || "Du-Chor-Jum");
        if (nDays === null) return;
        var nTeacher = prompt("O‘qituvchi ismi:", slot.teacherName || "Ustoz");
        if (nTeacher === null) return;
        var nClsName = prompt("Guruh nomi:", slot.className || "General English");
        if (nClsName === null) return;
        var nRoom = prompt("Xona:", slot.room || "Room 101");
        if (nRoom === null) return;

        slot.time = nTime.trim() || slot.time;
        slot.days = nDays.trim() || slot.days;
        slot.teacherName = nTeacher.trim() || slot.teacherName;
        slot.className = nClsName.trim() || slot.className;
        slot.room = nRoom.trim() || slot.room;
        saveStore();
        if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
          window.EthithSync.publishLive({ type: 'TIMETABLE_UPDATED', timetable: S.timetable });
        }
        showToast("Dars jadvali muvaffaqiyatli tahrirlandi!");
        EE.renderTimetableView(container);
      };
    });

    container.querySelectorAll('.ee-del-slot-btn').forEach(function(b) {
      b.onclick = function() {
        var sid = b.getAttribute('data-slotid');
        S.timetable = S.timetable.filter(function(x) { return x.id !== sid; });
        saveStore();
        if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
          window.EthithSync.publishLive({ type: 'TIMETABLE_UPDATED', timetable: S.timetable });
        }
        showToast("Dars jadvaldan olib tashlandi");
        EE.renderTimetableView(container);
      };
    });
  };

  // ============================================================================
  // 5. MODERN CLASS ROSTER & INSTANT MEMBER SEARCH (Replacing old separate chat)
  // ============================================================================
  EE.renderClassesView = function(container) {
    if (!container) return;
    if (window.EthithAttendance && typeof window.EthithAttendance.render === 'function') {
      window.EthithAttendance.activeClassId = null;
      window.EthithAttendance.activeTeacherId = null;
      window.EthithAttendance.render(container);
      return;
    }
    var S = getStore();
    var classes = (S.classes || []).slice();
    // Respect global teacher drag-and-drop classOrder in Classes fallback view too
    var teacherOrderRank = {};
    (S.teachers || []).forEach(function(t, tIdx) {
      var ord = (t && (t.classOrder || t.assignedClasses)) || [];
      ord.forEach(function(cid, cIdx) {
        teacherOrderRank[cid] = (tIdx * 1000) + cIdx;
      });
    });
    classes.sort(function(a, b) {
      var ra = (a && teacherOrderRank[a.id] !== undefined) ? teacherOrderRank[a.id] : 999999;
      var rb = (b && teacherOrderRank[b.id] !== undefined) ? teacherOrderRank[b.id] : 999999;
      return ra - rb;
    });
    var isStaff = isAdminOrTeacher();

    var h = '<div class="ee-classes-wrap" style="max-width:1200px;margin:0 auto;padding:16px 20px 80px;">' +
      '<div style="background:linear-gradient(135deg,rgba(15,23,42,0.9),rgba(30,41,59,0.85));border:1px solid rgba(56,189,248,0.25);border-radius:20px;padding:22px 26px;margin-bottom:20px;box-shadow:0 8px 32px rgba(0,0,0,0.35);backdrop-filter:blur(16px);">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:10px;">' +
              '<span style="font-size:26px;">🏫</span>' +
              '<h2 style="margin:0;font-size:22px;font-weight:900;color:#f8fafc;">Sinflar, Guruhlar va O‘quvchilar Boshqaruvi</h2>' +
            '</div>' +
            '<p style="margin:6px 0 0;font-size:13.5px;color:#94a3b8;">Telegram uslubida qidiruv orqali o‘quvchilarni qo‘shish, guruh sig‘imi va davomatga to‘g‘ridan-to‘g‘ri o‘tish.</p>' +
          '</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            (isStaff ? '<button id="eeCreateClassBtn" style="background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;border-radius:12px;padding:9px 18px;font-size:13px;font-weight:800;cursor:pointer;">+ Yangi Guruh Yaratish</button>' : '') +
            '<button id="eeJoinClassByCodeBtn" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.4);border-radius:12px;padding:9px 18px;font-size:13px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">' + (window.ethIcon ? window.ethIcon('key') : '') + ' Kod bilan ulanish</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    // Classes Grid
    h += '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px;">';
    classes.forEach(function(cls) {
      var cIco = window.ethIcon ? window.ethIcon : function() { return ''; };
      var maxCap = cls.maxCapacity || 18;
      var realCount = (cls.students || []).filter(function(s) {
        return !s.isTester && !(s.name || '').startsWith('tester_');
      }).length;
      var isFull = (realCount >= maxCap);
      var pct = Math.min(100, Math.round((realCount / maxCap) * 100));
      var barColor = isFull ? 'linear-gradient(90deg,#ef4444,#dc2626)' : (pct > 75 ? 'linear-gradient(90deg,#f59e0b,#eab308)' : 'linear-gradient(90deg,#10b981,#06b6d4)');
      var ltInfoCls = (window.EA && typeof window.EA.getGroupLevelTestInfo === 'function') ? window.EA.getGroupLevelTestInfo(cls) : null;
      var isSoonCls = !!(ltInfoCls && ltInfoCls.isSoon);

      h += '<div class="ee-class-card' + (isSoonCls ? ' ea-level-test-soon-pulse' : '') + '" style="border-radius:24px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">' +
        '<div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">' +
            '<span style="background:rgba(14,165,233,0.15);color:#38bdf8;font-size:11.5px;font-weight:900;padding:3px 10px;border-radius:8px;border:1px solid rgba(14,165,233,0.35);font-family:monospace;letter-spacing:0.04em;">' + esc(cls.code || 'ETH-CLASS') + '</span>' +
            (isSoonCls ? '<span class="ee-grp-exam-pill">' + cIco('bolt') + ' ' + (ltInfoCls.remainingDays === 0 ? 'Imtihon Bugun!' : ('Imtihonga ' + ltInfoCls.remainingDays + ' kun')) + '</span>' : '') +
            '<button class="ee-quick-edit-cap-btn" data-cid="' + cls.id + '" title="Sig‘imni o‘zgartirish uchun bosing" style="background:' + (isFull ? 'rgba(239,68,68,0.18)' : 'rgba(16,185,129,0.18)') + ';color:' + (isFull ? '#f87171' : '#34d399') + ';font-size:12px;font-weight:900;padding:4px 11px;border-radius:8px;border:1px solid ' + (isFull ? 'rgba(239,68,68,0.4)' : 'rgba(16,185,129,0.4)') + ';cursor:pointer;display:inline-flex;align-items:center;gap:5px;">' +
              '<span>' + realCount + ' / ' + maxCap + ' ta joy</span>' +
              '<span style="display:inline-flex;opacity:0.85;">' + cIco('edit') + '</span>' +
            '</button>' +
          '</div>' +
          '<h3 style="margin:0 0 8px;font-size:18.5px;font-weight:900;color:#f8fafc;letter-spacing:-0.02em;">' + esc(cls.name) + '</h3>' +
          '<div style="display:flex;align-items:center;gap:12px;font-size:13px;color:#94a3b8;margin-bottom:8px;flex-wrap:wrap;">' +
            '<span style="display:inline-flex;align-items:center;gap:5px;">' + cIco('teacher') + ' ' + esc(cls.teacherName || cls.teacher || 'Ustoz') + '</span>' +
            (cls.room ? '<span style="display:inline-flex;align-items:center;gap:5px;">' + cIco('door') + ' ' + esc(cls.room) + '</span>' : '') +
          '</div>' +
          '<div class="ee-occupancy-track" style="width:100%;height:6px;background:rgba(255,255,255,0.08);border-radius:10px;overflow:hidden;margin-top:8px;">' +
            '<div class="ee-occupancy-fill" style="width:' + pct + '%;height:100%;background:' + barColor + ';border-radius:10px;transition:width 0.4s ease;"></div>' +
          '</div>' +
        '</div>' +

        '<div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;">' +
            '<button class="ee-open-attendance-btn" data-cid="' + cls.id + '" style="flex:1;min-width:130px;background:linear-gradient(135deg,#059669,#10b981);color:#fff;border:none;border-radius:10px;padding:9px 12px;font-size:12.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;box-shadow:0 4px 14px rgba(16,185,129,0.3);">' + cIco('clipboard') + ' Davomat Jurnali</button>' +
            (isStaff ? '<button class="ee-add-student-search-btn" data-cid="' + cls.id + '" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.4);border-radius:10px;padding:9px 12px;font-size:12px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">' + cIco('plus') + ' O‘quvchi</button>' : '') +
            (isStaff ? '<button class="ee-edit-class-btn" data-cid="' + cls.id + '" title="Guruh va sig‘imni tahrirlash" style="background:rgba(168,85,247,0.15);color:#c084fc;border:1px solid rgba(168,85,247,0.4);border-radius:10px;padding:9px 12px;font-size:12px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px;">' + cIco('edit') + ' Tahrir</button>' : '') +
          '</div>' +
        '</div>' +
      '</div>';
    });
    h += '</div></div>';
    container.innerHTML = h;

    // Create class
    var createBtn = container.querySelector('#eeCreateClassBtn');
    if (createBtn) {
      createBtn.onclick = function() {
        var n = prompt("Guruh nomini kiriting:", "IELTS B2 Upper-Intensive");
        if (!n || !n.trim()) return;
        var cap = parseInt(prompt("Maksimal o‘quvchilar sig‘imi (Joy soni):", "16"), 10) || 16;
        var code = "ETH-" + Math.random().toString(36).substring(2, 8).toUpperCase();

        classes.push({
          id: 'cls_' + Date.now(),
          name: n.trim(),
          code: code,
          teacherId: getCurrentUser().id,
          teacherName: getCurrentUser().name || 'Ustoz',
          teacher: getCurrentUser().name || 'Ustoz',
          room: '302-xona',
          created: Date.now(),
          maxCapacity: cap,
          startDate: new Date().toISOString().split('T')[0],
          students: [],
          attendance: { records: {}, lessonTypes: {}, holidays: {}, homeworks: {} },
          customStudentNames: {},
          customStudentPhones: {}
        });
        saveStore();
        showToast("Yangi guruh yaratildi! Kod: " + code);
        EE.renderClassesView(container);
      };
    }

    // Join by code (Strict Single-Group Rule)
    var joinBtn = container.querySelector('#eeJoinClassByCodeBtn');
    if (joinBtn) {
      joinBtn.onclick = function() {
        var code = prompt("6 xonali sinf kodini kiriting (masalan: ETH-L6S8CM):");
        if (!code || !code.trim()) return;
        var cls = classes.find(function(c) { return (c.code || '').toUpperCase() === code.trim().toUpperCase(); });
        if (!cls) { alert("Bunday kodli sinf topilmadi!"); return; }
        var curU = getCurrentUser();

        // Check if student is already in this class
        if (cls.students && cls.students.some(function(s) { return (s.id && s.id === curU.id) || (s.email && s.email.toLowerCase().trim() === curU.email.toLowerCase().trim()); })) {
          alert("Siz allaqachon ushbu guruhga a‘zosiz!");
          return;
        }

        var testerSlotIdx = (cls.students || []).findIndex(function(s) {
          return s.isTester || (s.name && s.name.startsWith('tester_'));
        });
        if (testerSlotIdx === -1 && (cls.students || []).length >= (cls.maxCapacity || 18)) {
          alert("Kechirasiz, ushbu guruh to‘lgan! Maksimal sig‘im: " + (cls.maxCapacity || 18) + " ta.");
          return;
        }

        // Strict Single Group Rule: Remove from all other classes
        var prevClsName = '';
        classes.forEach(function(c) {
          if (c.id !== cls.id && Array.isArray(c.students)) {
            var had = c.students.some(function(s) {
              return (s.id && s.id === curU.id) || (s.email && curU.email && s.email.toLowerCase().trim() === curU.email.toLowerCase().trim());
            });
            if (had) prevClsName = c.name;
            var beforeLen = c.students.length;
            c.students = c.students.filter(function(s) {
              return (s.id && s.id !== curU.id) && (!s.email || !curU.email || s.email.toLowerCase().trim() !== curU.email.toLowerCase().trim());
            });
            if (c.students.length !== beforeLen) {
              if (!Array.isArray(c.deletedStudentIds)) c.deletedStudentIds = [];
              if (curU.id && c.deletedStudentIds.indexOf(curU.id) === -1) c.deletedStudentIds.push(curU.id);
            }
          }
        });

        if (!cls.students) cls.students = [];
        var stRec = { id: curU.id, name: curU.name, email: curU.email, classId: cls.id, isTester: false, joinedAt: new Date().toISOString().split('T')[0], enrolledAt: Date.now(), updatedAt: Date.now() };
        if (testerSlotIdx !== -1) {
          cls.students[testerSlotIdx] = stRec;
        } else {
          cls.students.push(stRec);
        }
        saveStore();
        if (prevClsName) {
          showToast("Siz '" + prevClsName + "' guruhidan chiqib, '" + cls.name + "' guruhiga ulandingiz!");
        } else {
          showToast("Siz '" + cls.name + "' guruhiga muvaffaqiyatli a‘zo bo‘ldingiz!");
        }
        EE.renderClassesView(container);
      };
    }

    // Direct attendance link
    container.querySelectorAll('.ee-open-attendance-btn').forEach(function(b) {
      b.onclick = function() {
        var cid = b.getAttribute('data-cid');
        if (window.EthithAttendance) {
          window.EthithAttendance.activeClassId = cid;
        }
        if (window.go) window.go('attendance');
      };
    });

    // Add student search modal (Telegram style)
    container.querySelectorAll('.ee-add-student-search-btn').forEach(function(b) {
      b.onclick = function() {
        var cid = b.getAttribute('data-cid');
        EE.openTelegramSearchStudentModal(cid);
      };
    });

    // Edit class modal triggers
    container.querySelectorAll('.ee-edit-class-btn, .ee-quick-edit-cap-btn').forEach(function(b) {
      b.onclick = function() {
        var cid = b.getAttribute('data-cid');
        EE.openEditClassModal(cid);
      };
    });
  };

  // ============================================================================
  // EDIT CLASS & STUDENT CAPACITY MODAL
  // ============================================================================
  EE.openEditClassModal = function(classId) {
    var S = getStore();
    var cls = (S.classes || []).find(function(c) { return c.id === classId; });
    if (!cls) return;

    var modalRoot = document.getElementById('eaGlobalModalRoot') || document.body;
    var existing = document.getElementById('eeEditClassOverlay');
    if (existing) existing.remove();

    var curCap = cls.maxCapacity || 18;
    var curName = cls.name || '';
    var curTeacher = cls.teacherName || cls.teacher || 'Ustoz';
    var curRoom = cls.room || '302-xona';

    var m = document.createElement('div');
    m.id = 'eeEditClassOverlay';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);z-index:2147483645;display:flex;align-items:center;justify-content:center;padding:16px;';

    m.innerHTML = '<div style="max-width:480px;width:100%;background:rgba(15,23,42,0.95);border:1px solid rgba(56,189,248,0.35);border-radius:24px;padding:26px 28px;box-shadow:0 25px 60px rgba(0,0,0,0.7),0 0 40px rgba(56,189,248,0.15);color:#f8fafc;">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:14px;">' +
        '<div style="display:flex;align-items:center;gap:10px;">' +
          '<span style="font-size:22px;">⚙️</span>' +
          '<div>' +
            '<h3 style="margin:0;font-size:18px;font-weight:900;color:#fff;">Guruhni Tahrirlash</h3>' +
            '<div style="font-size:12px;color:#38bdf8;font-weight:700;">Kod: ' + esc(cls.code || cls.id) + '</div>' +
          '</div>' +
        '</div>' +
        '<button id="eeCloseEditClass" style="background:none;border:none;color:#94a3b8;font-size:22px;cursor:pointer;line-height:1;">✕</button>' +
      '</div>' +

      '<div style="display:flex;flex-direction:column;gap:14px;">' +
        '<div>' +
          '<label style="display:block;font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.04em;margin-bottom:6px;">Guruh Nomi</label>' +
          '<input type="text" id="eeEditClassName" value="' + esc(curName) + '" style="width:100%;padding:12px 14px;background:#1e293b;border:1px solid rgba(56,189,248,0.3);border-radius:12px;color:#fff;font-weight:700;font-size:14px;outline:none;box-sizing:border-box;" />' +
        '</div>' +

        '<div>' +
          '<label style="display:block;font-size:11px;font-weight:800;color:#38bdf8;text-transform:uppercase;letter-spacing:0.04em;margin-bottom:6px;">Maksimal O‘quvchilar Sig‘imi (Joy Soni)</label>' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<input type="number" id="eeEditClassCap" min="1" max="150" value="' + curCap + '" style="flex:1;padding:12px 14px;background:#1e293b;border:1.5px solid #38bdf8;border-radius:12px;color:#38bdf8;font-weight:900;font-size:18px;outline:none;box-sizing:border-box;" />' +
            '<div style="display:flex;gap:6px;">' +
              '<button type="button" class="ee-quick-cap-btn" data-cap="16" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.3);border-radius:8px;padding:8px 10px;font-weight:800;font-size:12px;cursor:pointer;">16</button>' +
              '<button type="button" class="ee-quick-cap-btn" data-cap="20" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.3);border-radius:8px;padding:8px 10px;font-weight:800;font-size:12px;cursor:pointer;">20</button>' +
              '<button type="button" class="ee-quick-cap-btn" data-cap="25" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.3);border-radius:8px;padding:8px 10px;font-weight:800;font-size:12px;cursor:pointer;">25</button>' +
              '<button type="button" class="ee-quick-cap-btn" data-cap="30" style="background:rgba(56,189,248,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.3);border-radius:8px;padding:8px 10px;font-weight:800;font-size:12px;cursor:pointer;">30</button>' +
            '</div>' +
          '</div>' +
          '<div style="font-size:11.5px;color:#94a3b8;margin-top:4px;">Hozirda a‘zo o‘quvchilar soni: <b style="color:#f8fafc;">' + (cls.students || []).length + ' ta</b></div>' +
        '</div>' +

        '<div>' +
          '<label style="display:block;font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.04em;margin-bottom:6px;">Ustoz Ismi</label>' +
          '<input type="text" id="eeEditClassTeacher" value="' + esc(curTeacher) + '" style="width:100%;padding:12px 14px;background:#1e293b;border:1px solid rgba(255,255,255,0.12);border-radius:12px;color:#fff;font-weight:700;font-size:14px;outline:none;box-sizing:border-box;" />' +
        '</div>' +

        '<div>' +
          '<label style="display:block;font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.04em;margin-bottom:6px;">Dars Xonasi</label>' +
          '<input type="text" id="eeEditClassRoom" value="' + esc(curRoom) + '" style="width:100%;padding:12px 14px;background:#1e293b;border:1px solid rgba(255,255,255,0.12);border-radius:12px;color:#fff;font-weight:700;font-size:14px;outline:none;box-sizing:border-box;" />' +
        '</div>' +
      '</div>' +

      '<div style="display:flex;gap:12px;margin-top:24px;">' +
        '<button id="eeCancelEditClass" style="flex:1;background:rgba(255,255,255,0.08);color:#94a3b8;border:none;border-radius:12px;padding:12px;font-weight:800;font-size:14px;cursor:pointer;">Bekor Qilish</button>' +
        '<button id="eeSaveEditClass" style="flex:1;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;border-radius:12px;padding:12px;font-weight:900;font-size:14px;cursor:pointer;box-shadow:0 4px 15px rgba(2,132,199,0.4);">💾 Saqlash</button>' +
      '</div>' +
    '</div>';

    modalRoot.appendChild(m);
    var close = function() { m.remove(); };
    m.querySelector('#eeCloseEditClass').onclick = close;
    m.querySelector('#eeCancelEditClass').onclick = close;

    m.querySelectorAll('.ee-quick-cap-btn').forEach(function(b) {
      b.onclick = function() {
        m.querySelector('#eeEditClassCap').value = b.getAttribute('data-cap');
      };
    });

    m.querySelector('#eeSaveEditClass').onclick = function() {
      var nName = m.querySelector('#eeEditClassName').value.trim();
      var nCap = parseInt(m.querySelector('#eeEditClassCap').value, 10);
      var nTeacher = m.querySelector('#eeEditClassTeacher').value.trim();
      var nRoom = m.querySelector('#eeEditClassRoom').value.trim();

      if (!nName) { alert("Guruh nomini kiriting!"); return; }
      if (!nCap || nCap < 1) nCap = 16;

      cls.name = nName;
      cls.maxCapacity = nCap;
      cls.teacherName = nTeacher || 'Ustoz';
      cls.teacher = nTeacher || 'Ustoz';
      cls.room = nRoom || '302-xona';
      cls.updatedAt = Date.now();

      // Match teacherId if edited teacher matches an existing teacher
      var matchedT = (S.teachers || []).find(function(t) { return t && t.name && t.name.trim().toLowerCase() === (nTeacher || '').toLowerCase(); });
      if (matchedT) cls.teacherId = matchedT.id;

      // Sync updated metadata across all in-memory stores
      var _metaStores = [
        (window.EthithApp && window.EthithApp.state && window.EthithApp.state.classes),
        (window.S && window.S.classes),
        (window.EthithAttendance && window.EthithAttendance.classes),
        (window.ETHITH_INITIAL_STORE && window.ETHITH_INITIAL_STORE.classes)
      ];
      _metaStores.forEach(function(arr) {
        if (!Array.isArray(arr)) return;
        var tgt = arr.find(function(x) { return x && x.id === cls.id; });
        if (tgt && tgt !== cls) {
          tgt.name = cls.name;
          tgt.maxCapacity = cls.maxCapacity;
          tgt.teacherName = cls.teacherName;
          tgt.teacher = cls.teacher;
          tgt.teacherId = cls.teacherId;
          tgt.room = cls.room;
          tgt.updatedAt = cls.updatedAt;
        }
      });

      // Persist compact class metadata override for instant reload durability
      try {
        var ovMap = JSON.parse(localStorage.getItem('ethith_class_overrides_v1') || '{}');
        ovMap[cls.id] = Object.assign(ovMap[cls.id] || {}, {
          name: cls.name,
          maxCapacity: cls.maxCapacity,
          teacherName: cls.teacherName,
          teacher: cls.teacher,
          teacherId: cls.teacherId,
          room: cls.room,
          updatedAt: cls.updatedAt
        });
        localStorage.setItem('ethith_class_overrides_v1', JSON.stringify(ovMap));
      } catch(e) {}

      saveStore();
      if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
        window.EthithSync.publishLive({
          type: 'CLASS_UPDATED',
          classId: cls.id,
          patch: {
            name: cls.name,
            maxCapacity: cls.maxCapacity,
            teacherName: cls.teacherName,
            teacher: cls.teacher,
            teacherId: cls.teacherId,
            room: cls.room,
            updatedAt: cls.updatedAt
          }
        });
      }
      showToast("Guruh ma‘lumotlari va sig‘imi (" + nCap + " ta) muvaffaqiyatli saqlandi!");
      close();

      var classesWrap = document.querySelector('.ee-classes-wrap');
      if (classesWrap && classesWrap.parentElement) {
        EE.renderClassesView(classesWrap.parentElement);
      }
      if (window.EthithApp && typeof window.EthithApp.refreshView === 'function') {
        window.EthithApp.refreshView();
      } else if (window.go && window.location.hash.includes('dash')) {
        window.go('dash');
      }
    };
  };

  // ============================================================================
  // TELEGRAM-STYLE QUICK STUDENT ADDITION & INSTANT REGISTRATION
  // STRICT SINGLE-GROUP RULE ENFORCED
  // ============================================================================
  EE.openTelegramSearchStudentModal = function(classId) {
    var S = getStore();
    var cls = (S.classes || []).find(function(c) { return c.id === classId; });
    if (!cls) return;

    var modalRoot = document.getElementById('eaGlobalModalRoot') || document.body;
    var existing = document.getElementById('eeTgSearchOverlay');
    if (existing) existing.remove();

    var m = document.createElement('div');
    m.id = 'eeTgSearchOverlay';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);z-index:2147483645;display:flex;align-items:center;justify-content:center;padding:16px;';

    var curCap = cls.maxCapacity || 18;
    var realCount = (cls.students || []).filter(function(s) {
      return !s.isTester && !(s.name || '').startsWith('tester_');
    }).length;
    var isFull = realCount >= curCap;

    m.innerHTML = '<div style="background:rgba(15,23,42,0.96);border:1px solid rgba(56,189,248,0.35);border-radius:24px;max-width:560px;width:100%;padding:24px 26px;color:#f8fafc;box-shadow:0 25px 60px rgba(0,0,0,0.7),0 0 40px rgba(56,189,248,0.15);">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:12px;">' +
        '<div style="display:flex;align-items:center;gap:10px;">' +
          '<span style="font-size:22px;">🔍</span>' +
          '<div>' +
            '<h3 style="margin:0;font-size:17.5px;font-weight:900;color:#fff;">Guruhga O‘quvchi Qo‘shish & Boshqarish</h3>' +
            '<div style="font-size:12px;color:#94a3b8;margin-top:2px;">Guruh: <b style="color:#38bdf8;">' + esc(cls.name) + '</b> • O‘quvchilar: <b id="eeTgModalCapText" style="color:' + (isFull ? '#f87171' : '#34d399') + ';">' + realCount + ' / ' + curCap + ' ta joy</b></div>' +
          '</div>' +
        '</div>' +
        '<button id="eeCloseTgSearch" style="background:none;border:none;color:#94a3b8;font-size:22px;cursor:pointer;line-height:1;">✕</button>' +
      '</div>' +

      // Capacity Notice if full
      '<div id="eeTgCapAlert" style="' + (isFull ? 'display:flex;' : 'display:none;') + 'align-items:center;justify-content:space-between;background:rgba(239,68,68,0.15);border:1px solid rgba(239,68,68,0.4);border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:12.5px;color:#fca5a5;">' +
        '<span>⚠️ Guruh sig‘imi to‘lgan (' + realCount + ' / ' + curCap + ').</span>' +
        '<button id="eeTgQuickBumpCapBtn" style="background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;border-radius:8px;padding:5px 12px;font-size:11.5px;font-weight:900;cursor:pointer;">+5 Joy Qo‘shish</button>' +
      '</div>' +

      '<input type="text" id="eeTgSearchInp" placeholder="Ism yoki Gmail bo‘yicha qidiring..." style="width:100%;padding:12px 16px;background:#1e293b;border:1.5px solid rgba(56,189,248,0.4);border-radius:12px;color:#fff;font-weight:700;font-size:14px;box-sizing:border-box;margin-bottom:14px;outline:none;" />' +

      // Quick inline student creator
      '<div style="background:rgba(30,41,59,0.6);border:1px dashed rgba(56,189,248,0.3);border-radius:14px;padding:12px 14px;margin-bottom:14px;">' +
        '<div style="font-size:12px;font-weight:800;color:#38bdf8;margin-bottom:8px;">➕ Yangi O‘quvchini Ro‘yxatga Olish va Ushbu Guruhga Qo‘shish:</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<input type="text" id="eeNewStName" placeholder="Ism va familiyasi" style="flex:1;min-width:140px;padding:8px 12px;background:#0f172a;border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:12.5px;outline:none;" />' +
          '<input type="text" id="eeNewStEmail" placeholder="Gmail yoki telefon" style="flex:1;min-width:140px;padding:8px 12px;background:#0f172a;border:1px solid rgba(255,255,255,0.12);border-radius:8px;color:#fff;font-size:12.5px;outline:none;" />' +
          '<button id="eeCreateAndAddStBtn" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:8px;padding:8px 14px;font-size:12px;font-weight:900;cursor:pointer;white-space:nowrap;">+ Qo‘shish</button>' +
        '</div>' +
      '</div>' +

      '<div style="font-size:11.5px;font-weight:800;color:#94a3b8;text-transform:uppercase;letter-spacing:0.04em;margin-bottom:8px;">Barcha Tizimdagi O‘quvchilar:</div>' +
      '<div id="eeTgSearchResults" style="max-height:280px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding-right:4px;"></div>' +
    '</div>';

    modalRoot.appendChild(m);
    var close = function() {
      m.remove();
      var classesWrap = document.querySelector('.ee-classes-wrap');
      if (classesWrap && classesWrap.parentElement) {
        EE.renderClassesView(classesWrap.parentElement);
      }
      if (window.EthithAttendance && window.EthithAttendance.render) {
        var apV = document.getElementById('apView');
        if (apV && (window._ethithCurrentView === 'classes' || window._ethithCurrentView === 'attendance')) {
          window.EthithAttendance.render(apV);
        }
      }
      if (window.go && window.location.hash.includes('dash')) {
        window.go('dash');
      }
    };
    m.querySelector('#eeCloseTgSearch').onclick = close;

    var inp = m.querySelector('#eeTgSearchInp');
    var resBox = m.querySelector('#eeTgSearchResults');

    // Quick capacity bump handler
    var bumpBtn = m.querySelector('#eeTgQuickBumpCapBtn');
    if (bumpBtn) {
      bumpBtn.onclick = function() {
        cls.maxCapacity = (cls.maxCapacity || 16) + 5;
        saveStore();
        showToast("Guruh sig‘imi 5 taga oshirildi! Yangi sig‘im: " + cls.maxCapacity + " ta.");
        m.querySelector('#eeTgCapAlert').style.display = 'none';
        m.querySelector('#eeTgModalCapText').textContent = (cls.students || []).length + ' / ' + cls.maxCapacity + ' ta joy';
        m.querySelector('#eeTgModalCapText').style.color = '#34d399';
        search(inp.value);
      };
    }

    // Quick new student creator handler
    m.querySelector('#eeCreateAndAddStBtn').onclick = function() {
      var nName = m.querySelector('#eeNewStName').value.trim();
      var nEmail = m.querySelector('#eeNewStEmail').value.trim().toLowerCase();
      if (!nName) { alert("O‘quvchi ism va familiyasini kiriting!"); return; }
      if (!nEmail) nEmail = 'student_' + Date.now() + '@ethith.uz';

      if (!Array.isArray(S.accounts)) S.accounts = [];
      var existAcc = S.accounts.find(function(a) {
        return (a.email && a.email.toLowerCase().trim() === nEmail) || (a.id && a.id === nEmail);
      });

      var stId = existAcc ? existAcc.id : ('st_' + Date.now());
      if (!existAcc) {
        var newAccObj = {
          id: stId,
          name: nName,
          email: nEmail,
          role: 'student',
          coins: 150,
          joinedAt: new Date().toISOString().split('T')[0]
        };
        S.accounts.push(newAccObj);
        try {
          var allU = JSON.parse(localStorage.getItem('ethith_all_registered_users') || '[]');
          allU.push(newAccObj);
          localStorage.setItem('ethith_all_registered_users', JSON.stringify(allU));
        } catch(e) {}
      } else {
        existAcc.name = nName;
      }

      // Enforce strict single group rule: remove from all other groups
      S.classes.forEach(function(other) {
        if (other.id !== cls.id && Array.isArray(other.students)) {
          var beforeLen = other.students.length;
          other.students = other.students.filter(function(s) {
            return (s.id && s.id !== stId) && (!s.email || s.email.toLowerCase().trim() !== nEmail);
          });
          if (other.students.length !== beforeLen) {
            if (!Array.isArray(other.deletedStudentIds)) other.deletedStudentIds = [];
            if (stId && other.deletedStudentIds.indexOf(stId) === -1) other.deletedStudentIds.push(stId);
          }
        }
      });

      // Add to this class (replace tester slot if available)
      if (!cls.students) cls.students = [];
      var alreadyIn = cls.students.some(function(s) {
        return (s.id && s.id === stId) || (s.email && s.email.toLowerCase().trim() === nEmail);
      });

      if (!alreadyIn) {
        var newSt = {
          id: stId,
          name: nName,
          email: nEmail,
          classId: cls.id,
          role: 'student',
          joinedAt: new Date().toISOString().split('T')[0],
          enrolledAt: Date.now(),
          updatedAt: Date.now(),
          isTester: false
        };
        var testerIdx = cls.students.findIndex(function(s) {
          return s.isTester || (s.name && s.name.startsWith('tester_'));
        });
        if (testerIdx !== -1) {
          cls.students[testerIdx] = newSt;
        } else {
          cls.students.push(newSt);
        }
        if (cls.students.length > (cls.maxCapacity || 18)) {
          cls.maxCapacity = cls.students.length;
        }
      }

      saveStore();
      showToast(nName + " ro‘yxatdan o‘tkazildi va guruhga qo‘shildi!");
      m.querySelector('#eeNewStName').value = '';
      m.querySelector('#eeNewStEmail').value = '';
      search(inp.value);
    };

    function search(query) {
      query = (query || '').toLowerCase().trim();

      // Gather ALL known students across the platform
      var allStudentsMap = {};

      // 1. S.accounts
      (S.accounts || []).forEach(function(a) {
        if (!a || a.role === 'teacher' || a.role === 'admin' || a.role === 'administrator') return;
        var key = (a.email || a.id || '').toLowerCase().trim();
        if (!key) return;
        allStudentsMap[key] = {
          id: a.id || key,
          name: a.name || 'O‘quvchi',
          email: a.email || key
        };
      });

      // 2. localStorage 'ethith_all_registered_users'
      try {
        var localUsers = JSON.parse(localStorage.getItem('ethith_all_registered_users') || '[]');
        localUsers.forEach(function(u) {
          if (!u || u.role === 'teacher' || u.role === 'admin' || u.role === 'administrator') return;
          var key = (u.email || u.id || '').toLowerCase().trim();
          if (!key) return;
          if (!allStudentsMap[key]) {
            allStudentsMap[key] = {
              id: u.id || key,
              name: u.name || 'O‘quvchi',
              email: u.email || key
            };
          } else if (u.name && (!allStudentsMap[key].name || allStudentsMap[key].name === 'O‘quvchi')) {
            allStudentsMap[key].name = u.name;
          }
        });
      } catch(e) {}

      // 3. Students from all classes
      (S.classes || []).forEach(function(c) {
        (c.students || []).forEach(function(st) {
          if (!st) return;
          var key = (st.email || st.id || '').toLowerCase().trim();
          if (!key) return;
          if (!allStudentsMap[key]) {
            allStudentsMap[key] = {
              id: st.id || key,
              name: st.name || 'O‘quvchi',
              email: st.email || key
            };
          } else if (st.name && (!allStudentsMap[key].name || allStudentsMap[key].name === 'O‘quvchi')) {
            allStudentsMap[key].name = st.name;
          }
        });
      });

      var studentList = Object.values(allStudentsMap);

      var matches = studentList.filter(function(a) {
        if (!query) return true;
        return (a.name && a.name.toLowerCase().includes(query)) || (a.email && a.email.toLowerCase().includes(query));
      });

      // Sort: unassigned first, then other classes, then already in this class
      matches.sort(function(a, b) {
        var aInThis = (cls.students || []).some(function(s) { return (s.id && s.id === a.id) || (s.email && s.email.toLowerCase().trim() === a.email.toLowerCase().trim()); });
        var bInThis = (cls.students || []).some(function(s) { return (s.id && s.id === b.id) || (s.email && s.email.toLowerCase().trim() === b.email.toLowerCase().trim()); });
        if (aInThis && !bInThis) return 1;
        if (!aInThis && bInThis) return -1;
        return 0;
      });

      if (matches.length === 0) {
        resBox.innerHTML = '<div style="text-align:center;color:#64748b;padding:24px;font-size:13.5px;">Mos o‘quvchilar topilmadi.<br><span style="font-size:12px;color:#94a3b8;">Yuqoridagi shakl orqali yangi o‘quvchi qo‘shishingiz mumkin.</span></div>';
        return;
      }

      var rh = '';
      matches.forEach(function(acc) {
        // Determine current group of this student
        var enrolledClass = null;
        (S.classes || []).forEach(function(c) {
          var found = (c.students || []).some(function(s) {
            return (s.id && s.id === acc.id) || (s.email && acc.email && s.email.toLowerCase().trim() === acc.email.toLowerCase().trim());
          });
          if (found) enrolledClass = c;
        });

        var isInThisClass = enrolledClass && (enrolledClass.id === cls.id);
        var isInOtherClass = enrolledClass && (enrolledClass.id !== cls.id);

        var statusBadge = '';
        var actionBtn = '';

        if (isInThisClass) {
          statusBadge = '<span style="background:rgba(16,185,129,0.15);color:#34d399;border:1px solid rgba(16,185,129,0.3);padding:2px 8px;border-radius:6px;font-size:11px;font-weight:800;">✓ Ushbu guruhda</span>';
          actionBtn = '<button class="ee-remove-st-btn" data-accid="' + acc.id + '" data-accemail="' + esc(acc.email) + '" style="background:rgba(239,68,68,0.15);color:#f87171;border:1px solid rgba(239,68,68,0.4);border-radius:8px;padding:6px 10px;font-size:11.5px;font-weight:800;cursor:pointer;">Chiqarish</button>';
        } else if (isInOtherClass) {
          statusBadge = '<span style="background:rgba(245,158,11,0.15);color:#fbbf24;border:1px solid rgba(245,158,11,0.3);padding:2px 8px;border-radius:6px;font-size:11px;font-weight:800;" title="Boshqa guruh a‘zosi">⚠️ ' + esc(enrolledClass.name) + '</span>';
          actionBtn = '<button class="ee-transfer-st-btn" data-accid="' + acc.id + '" data-accemail="' + esc(acc.email) + '" data-oldclsid="' + enrolledClass.id + '" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:none;border-radius:8px;padding:6px 12px;font-size:11.5px;font-weight:800;cursor:pointer;">⇄ Ko‘chirish</button>';
        } else {
          statusBadge = '<span style="background:rgba(56,189,248,0.12);color:#38bdf8;border:1px solid rgba(56,189,248,0.25);padding:2px 8px;border-radius:6px;font-size:11px;font-weight:800;">Guruhsiz</span>';
          actionBtn = '<button class="ee-add-st-btn" data-accid="' + acc.id + '" data-accemail="' + esc(acc.email) + '" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:8px;padding:6px 12px;font-size:11.5px;font-weight:800;cursor:pointer;">+ Qo‘shish</button>';
        }

        rh += '<div style="background:#1e293b;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
          '<div style="display:flex;align-items:center;gap:10px;min-width:0;">' +
            '<span style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#0284c7,#2563eb);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;flex-shrink:0;">' +
              esc((acc.name || 'O').charAt(0).toUpperCase()) +
            '</span>' +
            '<div style="min-width:0;">' +
              '<div style="font-size:13.5px;font-weight:800;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(acc.name || 'O‘quvchi') + '</div>' +
              '<div style="font-size:11px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(acc.email) + '</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">' +
            statusBadge +
            actionBtn +
          '</div>' +
        '</div>';
      });
      resBox.innerHTML = rh;

      // Bind Add button (Unassigned -> Group)
      resBox.querySelectorAll('.ee-add-st-btn').forEach(function(b) {
        b.onclick = function() {
          var accId = b.getAttribute('data-accid');
          var accEmail = b.getAttribute('data-accemail');
          var acc = studentList.find(function(x) { return x.id === accId || (x.email && x.email === accEmail); });
          if (!acc) return;

          // Strict Single Group Rule: Remove from all other groups
          S.classes.forEach(function(other) {
            if (other.id !== cls.id && Array.isArray(other.students)) {
              var beforeLen = other.students.length;
              other.students = other.students.filter(function(s) {
                return (s.id && s.id !== acc.id) && (!s.email || !acc.email || s.email.toLowerCase().trim() !== acc.email.toLowerCase().trim());
              });
              if (other.students.length !== beforeLen) {
                if (!Array.isArray(other.deletedStudentIds)) other.deletedStudentIds = [];
                if (acc.id && other.deletedStudentIds.indexOf(acc.id) === -1) other.deletedStudentIds.push(acc.id);
              }
            }
          });

          if (!cls.students) cls.students = [];
          var newSt = {
            id: acc.id,
            name: acc.name,
            email: acc.email,
            classId: cls.id,
            role: 'student',
            joinedAt: new Date().toISOString().split('T')[0],
            enrolledAt: Date.now(),
            updatedAt: Date.now(),
            isTester: false
          };
          var testerIdx = cls.students.findIndex(function(s) {
            return s.isTester || (s.name && s.name.startsWith('tester_'));
          });
          if (testerIdx !== -1) {
            cls.students[testerIdx] = newSt;
          } else {
            cls.students.push(newSt);
          }

          if (cls.students.length > (cls.maxCapacity || 18)) {
            cls.maxCapacity = cls.students.length;
          }

          saveStore();
          showToast(acc.name + " '" + cls.name + "' guruhiga qo‘shildi!");
          var realCount = cls.students.filter(function(s) { return !s.isTester && !(s.name || '').startsWith('tester_'); }).length;
          m.querySelector('#eeTgModalCapText').textContent = realCount + ' / ' + (cls.maxCapacity || 18) + ' ta joy';
          search(inp.value);
        };
      });

      // Bind Transfer button (Other Group -> This Group)
      resBox.querySelectorAll('.ee-transfer-st-btn').forEach(function(b) {
        b.onclick = function() {
          var accId = b.getAttribute('data-accid');
          var accEmail = b.getAttribute('data-accemail');
          var oldClsId = b.getAttribute('data-oldclsid');
          var acc = studentList.find(function(x) { return x.id === accId || (x.email && x.email === accEmail); });
          var oldCls = (S.classes || []).find(function(c) { return c.id === oldClsId; });
          if (!acc) return;

          // Remove from old class cleanly (NO fake tester slots + record in deletedStudentIds!)
          if (oldCls && Array.isArray(oldCls.students)) {
            oldCls.students = oldCls.students.filter(function(s) {
              return (s.id && s.id !== acc.id) && (!s.email || !acc.email || s.email.toLowerCase().trim() !== acc.email.toLowerCase().trim());
            });
            if (!Array.isArray(oldCls.deletedStudentIds)) oldCls.deletedStudentIds = [];
            if (acc.id && oldCls.deletedStudentIds.indexOf(acc.id) === -1) oldCls.deletedStudentIds.push(acc.id);
          }

          // Strict Single Group Rule: remove from any other class too
          S.classes.forEach(function(other) {
            if (other.id !== cls.id && other.id !== oldClsId && Array.isArray(other.students)) {
              var beforeLen = other.students.length;
              other.students = other.students.filter(function(s) {
                return (s.id && s.id !== acc.id) && (!s.email || !acc.email || s.email.toLowerCase().trim() !== acc.email.toLowerCase().trim());
              });
              if (other.students.length !== beforeLen) {
                if (!Array.isArray(other.deletedStudentIds)) other.deletedStudentIds = [];
                if (acc.id && other.deletedStudentIds.indexOf(acc.id) === -1) other.deletedStudentIds.push(acc.id);
              }
            }
          });

          if (!cls.students) cls.students = [];
          var movingSt = {
            id: acc.id,
            name: acc.name,
            email: acc.email,
            classId: cls.id,
            role: 'student',
            joinedAt: new Date().toISOString().split('T')[0],
            transferredAt: Date.now(),
            updatedAt: Date.now(),
            isTester: false
          };
          var testerIdx = cls.students.findIndex(function(s) {
            return s.isTester || (s.name && s.name.startsWith('tester_'));
          });
          if (testerIdx !== -1) {
            cls.students[testerIdx] = movingSt;
          } else {
            cls.students.push(movingSt);
          }

          if (cls.students.length > (cls.maxCapacity || 18)) {
            cls.maxCapacity = cls.students.length;
          }

          saveStore();
          showToast(acc.name + " '" + (oldCls ? oldCls.name : 'avvalgi') + "' guruhidan ushbu guruhga ko‘chirildi!");
          var realCount = cls.students.filter(function(s) { return !s.isTester && !(s.name || '').startsWith('tester_'); }).length;
          m.querySelector('#eeTgModalCapText').textContent = realCount + ' / ' + (cls.maxCapacity || 18) + ' ta joy';
          search(inp.value);
        };
      });

      // Bind Remove button (Remove from this group)
      resBox.querySelectorAll('.ee-remove-st-btn').forEach(function(b) {
        b.onclick = function() {
          var accId = b.getAttribute('data-accid');
          var accEmail = b.getAttribute('data-accemail');
          var acc = studentList.find(function(x) { return x.id === accId || (x.email && x.email === accEmail); });
          var stName = acc ? acc.name : 'O‘quvchi';

          if (!confirm(stName + " ni guruhdan chiqarishni tasdiqlaysizmi?")) return;

          cls.students = (cls.students || []).filter(function(s) {
            return (s.id && s.id !== accId) && (!s.email || !accEmail || s.email.toLowerCase().trim() !== accEmail.toLowerCase().trim());
          });
          if (window.ethithReplenishTesterSlots) window.ethithReplenishTesterSlots(cls);

          saveStore();
          if (window.ethithBroadcastStudentExpulsion) {
            window.ethithBroadcastStudentExpulsion(cls.id, accId, accEmail, (acc && acc.phone), stName);
          }
          showToast(stName + " guruhdan chiqarildi!");
          var realCount = cls.students.filter(function(s) { return !s.isTester && !(s.name || '').startsWith('tester_'); }).length;
          m.querySelector('#eeTgModalCapText').textContent = realCount + ' / ' + (cls.maxCapacity || 18) + ' ta joy';
          search(inp.value);
        };
      });
    }

    inp.oninput = function() { search(inp.value); };
    search('');
    setTimeout(function() { inp.focus(); }, 60);
  };

  // ============================================================================
  // 6. ONLINE CONTESTS & TOURNAMENTS (Top-5 Coin Rewards)
  // ============================================================================
  EE.distributeContestPrizes = function(c) {
    if (!c) return;
    var S = getStore();
    var parts = Object.values(c.participants || {}).sort(function(a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return (a.timeSec || 999) - (b.timeSec || 999);
    });

    if (parts.length === 0) {
      // Allow ending tournament even if no one has participated yet
      c.status = 'finished';
      c.coinsDistributed = true;
      c.endDate = Date.now();
      saveStore();
      if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
        window.EthithSync.publishLive({
          type: 'CONTEST_FINISHED',
          contestId: c.id,
          contestTitle: c.title,
          winners: [],
          timestamp: Date.now()
        });
      }
      if (window.EthithSync && typeof window.EthithSync.pushRemoteStore === 'function') {
        window.EthithSync.pushRemoteStore();
      }
      showToast("🏁 Turnir yakunlandi (ishtirokchilar bo‘lmagan)!");
      return;
    }

    var baseCoin = Number(c.prizeCoins) || 1000;
    var coinTiers = (c.prizes && Array.isArray(c.prizes.coinTiers) && c.prizes.coinTiers.length >= 5) ?
      c.prizes.coinTiers :
      [baseCoin, Math.round(baseCoin * 0.9), Math.round(baseCoin * 0.8), Math.round(baseCoin * 0.7), Math.round(baseCoin * 0.6)];

    var awarded = 0;
    var winners = [];
    var avatarObj = (c.prizes && c.prizes.avatar) ? ((window.ETHITH_AVATARS || []).find(function(a) { return a.id === c.prizes.avatar; })) : null;

    for (var i = 0; i < Math.min(parts.length, 5); i++) {
      var p = parts[i];
      var amount = Number(coinTiers[i]) || 600;
      var acc = (S.accounts || []).find(function(a) {
        return (p.id && a.id === p.id) || (p.login && a.login === p.login) || (p.email && a.email === p.email) || (p.name && a.name && a.name.toLowerCase() === p.name.toLowerCase());
      });
      if (acc) {
        acc.coins = (Number(acc.coins) || 0) + amount;

        // Award avatar
        if (avatarObj) {
          if (!Array.isArray(acc.unlockedAvatars)) acc.unlockedAvatars = [];
          if (!acc.unlockedAvatars.includes(avatarObj.id)) acc.unlockedAvatars.push(avatarObj.id);
        }

        // Award emoji
        if (c.prizes && c.prizes.emoji) {
          if (!Array.isArray(acc.unlockedEmojis)) acc.unlockedEmojis = [];
          if (!acc.unlockedEmojis.includes(c.prizes.emoji)) acc.unlockedEmojis.push(c.prizes.emoji);
        }

        // Award gift
        if (c.prizes && c.prizes.gift) {
          if (!Array.isArray(acc.gifts)) acc.gifts = [];
          acc.gifts.push({
            id: 'gft_' + Date.now() + '_' + i,
            title: c.prizes.gift,
            icon: c.prizes.giftIcon || '🏆',
            from: (c.authorName || 'Musobaqa') + ' (O‘rin: ' + (i + 1) + ')',
            date: Date.now()
          });
        }

        awarded++;
        winners.push({ rank: i + 1, name: acc.name, login: acc.login || acc.id, coins: amount });
      }

      // Also update student inside classes
      if (Array.isArray(S.classes)) {
        S.classes.forEach(function(cls) {
          if (Array.isArray(cls.students)) {
            cls.students.forEach(function(st) {
              if ((p.id && st.id === p.id) || (p.login && st.login === p.login) || (p.email && st.email === p.email) || (p.name && st.name && st.name.toLowerCase() === p.name.toLowerCase())) {
                st.coins = (Number(st.coins) || 0) + amount;
                if (avatarObj) {
                  if (!Array.isArray(st.unlockedAvatars)) st.unlockedAvatars = [];
                  if (!st.unlockedAvatars.includes(avatarObj.id)) st.unlockedAvatars.push(avatarObj.id);
                }
                if (c.prizes && c.prizes.emoji) {
                  if (!Array.isArray(st.unlockedEmojis)) st.unlockedEmojis = [];
                  if (!st.unlockedEmojis.includes(c.prizes.emoji)) st.unlockedEmojis.push(c.prizes.emoji);
                }
                if (c.prizes && c.prizes.gift) {
                  if (!Array.isArray(st.gifts)) st.gifts = [];
                  st.gifts.push({
                    id: 'gft_' + Date.now() + '_' + i,
                    title: c.prizes.gift,
                    icon: c.prizes.giftIcon || '🏆',
                    from: (c.authorName || 'Musobaqa') + ' (O‘rin: ' + (i + 1) + ')',
                    date: Date.now()
                  });
                }
              }
            });
          }
        });
      }
    }

    c.status = 'finished';
    c.coinsDistributed = true;
    c.endDate = Date.now();
    saveStore();

    // Broadcast instant real-time finish event via MQTT to all students
    if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
      window.EthithSync.publishLive({
        type: 'CONTEST_FINISHED',
        contestId: c.id,
        contestTitle: c.title,
        winners: winners,
        prizes: c.prizes,
        timestamp: Date.now()
      });
    }
    if (window.EthithSync && typeof window.EthithSync.pushRemoteStore === 'function') {
      window.EthithSync.pushRemoteStore();
    }

    showToast("🎉 Turnir yakunlandi! Top-5 g‘olibga barcha sovrinlar (Coin, Avatar, Emoji, Sovg‘alar) to‘liq taqsimlandi!");
  };

  // MODAL: EDIT CONTEST PRIZES (Coins, Avatars, Emojis, Gifts)
  EE.openEditContestPrizesModal = function(c, container) {
    if (!c) return;
    var old = document.getElementById('eeEditContestPrizesModalOverlay');
    if (old) old.remove();

    var curPrizes = c.prizes || {};
    var curCoin1 = c.prizeCoins || (curPrizes.coinTiers && curPrizes.coinTiers[0]) || 1000;
    var curAvatar = curPrizes.avatar || '';
    var curEmoji = curPrizes.emoji || '';
    var curGift = curPrizes.gift || '';

    var avatars = window.ETHITH_AVATARS || [];
    var avatarOptions = '<option value="">— Avatarsiz (Sovrin berilmaydi) —</option>';
    avatars.forEach(function(av) {
      avatarOptions += '<option value="' + esc(av.id) + '"' + (curAvatar === av.id ? ' selected' : '') + '>' + esc(av.name) + ' (' + esc(av.rarity || 'Maxsus') + ')</option>';
    });

    var emojiOptions = '<option value="">— Emojisiz —</option>' +
      '<option value="🏆"' + (curEmoji === '🏆' ? ' selected' : '') + '>🏆 Oltin Kubok Emojisi</option>' +
      '<option value="👑"' + (curEmoji === '👑' ? ' selected' : '') + '>👑 Qirollik Toji Emojisi</option>' +
      '<option value="💎"' + (curEmoji === '💎' ? ' selected' : '') + '>💎 Qimmatbaho Brilliant Emojisi</option>' +
      '<option value="🔥"' + (curEmoji === '🔥' ? ' selected' : '') + '>🔥 Olov Emojisi</option>' +
      '<option value="⚡"' + (curEmoji === '⚡' ? ' selected' : '') + '>⚡ Chaqmoq Emojisi</option>' +
      '<option value="🚀"' + (curEmoji === '🚀' ? ' selected' : '') + '>🚀 Kosmik Raketa Emojisi</option>' +
      '<option value="🦾"' + (curEmoji === '🦾' ? ' selected' : '') + '>🦾 Kiber Qo‘l Emojisi</option>' +
      '<option value="🌟"' + (curEmoji === '🌟' ? ' selected' : '') + '>🌟 Yulduz Emojisi</option>';

    var giftOptions = '<option value="">— Sovg‘asiz —</option>' +
      '<option value="🏆 Oltin Chempion Kubogi"' + (curGift === '🏆 Oltin Chempion Kubogi' ? ' selected' : '') + '>🏆 Oltin Chempion Kubogi</option>' +
      '<option value="🥇 1-O‘rin Oltin Medali"' + (curGift === '🥇 1-O‘rin Oltin Medali' ? ' selected' : '') + '>🥇 1-O‘rin Oltin Medali</option>' +
      '<option value="👑 Sharafli Qirol Toji"' + (curGift === '👑 Sharafli Qirol Toji' ? ' selected' : '') + '>👑 Sharafli Qirol Toji</option>' +
      '<option value="💎 Brilliant Qutisi"' + (curGift === '💎 Brilliant Qutisi' ? ' selected' : '') + '>💎 Brilliant Qutisi</option>' +
      '<option value="🎖️ Turnir G‘olibi Sertifikati"' + (curGift === '🎖️ Turnir G‘olibi Sertifikati' ? ' selected' : '') + '>🎖️ Turnir G‘olibi Sertifikati</option>' +
      '<option value="🚀 Kosmik G‘oliblik Raketasi"' + (curGift === '🚀 Kosmik G‘oliblik Raketasi' ? ' selected' : '') + '>🚀 Kosmik G‘oliblik Raketasi</option>';

    var overlay = document.createElement('div');
    overlay.id = 'eeEditContestPrizesModalOverlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.85);backdrop-filter:blur(18px);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px;';

    overlay.innerHTML = '<div style="background:linear-gradient(145deg,#0f172a,#1e293b);border:1.5px solid rgba(245,158,11,0.5);border-radius:24px;width:100%;max-width:520px;padding:26px;box-shadow:0 25px 60px rgba(0,0,0,0.85);color:#fff;font-family:inherit;">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:12px;">' +
        '<div style="display:flex;align-items:center;gap:10px;">' +
          '<span style="font-size:28px;">🎁</span>' +
          '<div>' +
            '<h3 style="margin:0;font-size:18px;font-weight:900;color:#fcd34d;">Musobaqa Sovrinlarini Belgilash</h3>' +
            '<div style="font-size:12px;color:#94a3b8;margin-top:2px;">' + esc(c.title) + '</div>' +
          '</div>' +
        '</div>' +
        '<button id="eeClosePrizeModalBtn" style="background:transparent;border:none;color:#94a3b8;font-size:22px;cursor:pointer;">&times;</button>' +
      '</div>' +

      '<div style="display:flex;flex-direction:column;gap:14px;">' +
        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#f59e0b;text-transform:uppercase;margin-bottom:6px;">💰 1-O‘rin Sovrin Coini (Asosiy miqdor):</label>' +
          '<input type="number" id="eePrizeCoinInp" min="100" max="100000" step="50" value="' + curCoin1 + '" style="width:100%;padding:10px 14px;background:#0f172a;border:1.5px solid rgba(245,158,11,0.4);border-radius:12px;color:#fff;font-size:15px;font-weight:900;outline:none;box-sizing:border-box;" />' +
          '<div style="font-size:11.5px;color:#94a3b8;margin-top:4px;">Top-5 ga mutanosib taqsimlanadi: 1-o‘rin (100%), 2-o‘rin (90%), 3-o‘rin (80%), 4-o‘rin (70%), 5-o‘rin (60%).</div>' +
        '</div>' +

        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#c084fc;text-transform:uppercase;margin-bottom:6px;">👤 Sovrin Avatari (Top-5 o‘quvchi profiliga tekin beriladi):</label>' +
          '<select id="eePrizeAvatarInp" style="width:100%;padding:10px 14px;background:#0f172a;border:1.5px solid rgba(168,85,247,0.4);border-radius:12px;color:#fff;font-size:13px;font-weight:800;outline:none;box-sizing:border-box;cursor:pointer;">' +
            avatarOptions +
          '</select>' +
        '</div>' +

        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#38bdf8;text-transform:uppercase;margin-bottom:6px;">💬 Sovrin Emojisi (Chatda foydalanish uchun ochiladi):</label>' +
          '<select id="eePrizeEmojiInp" style="width:100%;padding:10px 14px;background:#0f172a;border:1.5px solid rgba(56,189,248,0.4);border-radius:12px;color:#fff;font-size:13px;font-weight:800;outline:none;box-sizing:border-box;cursor:pointer;">' +
            emojiOptions +
          '</select>' +
        '</div>' +

        '<div>' +
          '<label style="display:block;font-size:11.5px;font-weight:800;color:#34d399;text-transform:uppercase;margin-bottom:6px;">🏆 Maxsus Sovg‘a (Profil "Gifts" kolleksiyasiga tushadi):</label>' +
          '<select id="eePrizeGiftInp" style="width:100%;padding:10px 14px;background:#0f172a;border:1.5px solid rgba(52,211,153,0.4);border-radius:12px;color:#fff;font-size:13px;font-weight:800;outline:none;box-sizing:border-box;cursor:pointer;">' +
            giftOptions +
          '</select>' +
        '</div>' +

        '<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:10px;">' +
          '<button id="eeCancelPrizeBtn" style="background:rgba(255,255,255,0.08);color:#cbd5e1;border:1px solid rgba(255,255,255,0.15);border-radius:12px;padding:10px 18px;font-size:13px;font-weight:800;cursor:pointer;">Bekor Qilish</button>' +
          '<button id="eeSavePrizeBtn" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:none;border-radius:12px;padding:10px 24px;font-size:13px;font-weight:900;cursor:pointer;box-shadow:0 4px 16px rgba(245,158,11,0.45);">✓ Sovrinlarni Saqlash</button>' +
        '</div>' +

      '</div></div>';

    document.body.appendChild(overlay);

    overlay.querySelector('#eeClosePrizeModalBtn').onclick = function() { overlay.remove(); };
    overlay.querySelector('#eeCancelPrizeBtn').onclick = function() { overlay.remove(); };

    overlay.querySelector('#eeSavePrizeBtn').onclick = function() {
      var coinVal = Math.max(0, parseInt(overlay.querySelector('#eePrizeCoinInp').value, 10) || 1000);
      var avId = overlay.querySelector('#eePrizeAvatarInp').value;
      var avMatch = (window.ETHITH_AVATARS || []).find(function(a) { return a.id === avId; });
      var emVal = overlay.querySelector('#eePrizeEmojiInp').value;
      var gVal = overlay.querySelector('#eePrizeGiftInp').value;

      var coinTiers = [
        coinVal,
        Math.round(coinVal * 0.9),
        Math.round(coinVal * 0.8),
        Math.round(coinVal * 0.7),
        Math.round(coinVal * 0.6)
      ];

      c.prizeCoins = coinVal;
      c.prizes = {
        coinTiers: coinTiers,
        avatar: avId || '',
        avatarName: avMatch ? avMatch.name : '',
        emoji: emVal || '',
        gift: gVal || '',
        giftIcon: gVal ? gVal.split(' ')[0] : '🏆'
      };

      saveStore();

      if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
        window.EthithSync.publishLive({
          type: 'CONTEST_PRIZES_UPDATED',
          contestId: c.id,
          prizeCoins: coinVal,
          prizes: c.prizes,
          timestamp: Date.now()
        });
      }
      if (window.EthithSync && typeof window.EthithSync.pushRemoteStore === 'function') {
        window.EthithSync.pushRemoteStore();
      }

      showToast("✓ Musobaqa sovrinlari (Coin, Avatar, Emoji, Sovg‘a) saqlandi!");
      overlay.remove();
      if (container && typeof EE.renderContestsView === 'function') {
        EE.renderContestsView(container);
      }
    };
  };

  EE.openNewContestModal = function(container) {
    var curUser = getCurrentUser() || {};
    var isTeacher = (curUser.role === 'teacher') || (curUser.email === 'joraboyevmuhammad85@gmail.com');
    if (!isTeacher) {
      alert("Faqat o‘qituvchilar yangi musobaqa (turnir) yaratishi mumkin!");
      return;
    }

    if (window.EthithViews && typeof window.EthithViews.showWaygroundStudioModal === 'function') {
      window.EthithViews.showWaygroundStudioModal({
        title: 'Haftalik Onlayn Musobaqa',
        isContest: true,
        onSave: function(addedQuestions, meta) {
          if (!addedQuestions || addedQuestions.length === 0) {
            alert("Iltimos, musobaqa uchun kamida 1 ta savol qo‘shing!");
            return;
          }

          var S_cur = getStore();
          if (!S_cur.fileExplorer) S_cur.fileExplorer = { tests: [], folders: [] };
          if (!Array.isArray(S_cur.fileExplorer.tests)) S_cur.fileExplorer.tests = [];
          if (!Array.isArray(S_cur.contests)) S_cur.contests = [];

          var u = getCurrentUser() || {};
          var testId = 'tst_' + Date.now();
          var contestTitle = (meta && meta.title ? meta.title.trim() : '') || 'Haftalik Onlayn Musobaqa';
          var contestCode = (meta && meta.code ? meta.code.trim().toUpperCase() : '') || ('QZ-' + Math.random().toString(36).substr(2, 6).toUpperCase());

          var newTest = {
            id: testId,
            title: contestTitle,
            code: contestCode,
            type: 'standard_quiz',
            folderId: 'f_root',
            createdAt: Date.now(),
            authorId: u.id || 'teacher',
            authorName: (function(){
              var tA = (S_cur.teachers || []).find(function(t) {
                return (t.id && u.id && t.id === u.id) ||
                       (t.email && u.email && t.email.toLowerCase() === u.email.toLowerCase()) ||
                       (t.login && u.login && t.login.toLowerCase() === u.login.toLowerCase());
              });
              return (tA && tA.name) ? tA.name : ((u.name && u.name.toLowerCase() !== 'ustoz') ? u.name : 'Azizbek Urolov');
            })(),
            authorEmail: u.email || '',
            maxAttempts: 1,
            questions: addedQuestions
          };
          S_cur.fileExplorer.tests.push(newTest);

          var newC = {
            id: 'cnt_' + Date.now(),
            title: contestTitle,
            code: contestCode,
            desc: "Barcha guruhlar o‘rtasida onlayn musobaqa! Top-5 eng yuqori natija qayd etgan o‘quvchilarga 1,000 coindan boshlab sovrinlar beriladi.",
            testId: testId,
            authorId: u.id || 'teacher',
            authorName: (function(){
              var tA = (S_cur.teachers || []).find(function(t) {
                return (t.id && u.id && t.id === u.id) ||
                       (t.email && u.email && t.email.toLowerCase() === u.email.toLowerCase()) ||
                       (t.login && u.login && t.login.toLowerCase() === u.login.toLowerCase());
              });
              return (tA && tA.name) ? tA.name : ((u.name && u.name.toLowerCase() !== 'ustoz') ? u.name : 'Azizbek Urolov');
            })(),
            authorEmail: u.email || '',
            startDate: Date.now(),
            endDate: Date.now() + (7 * 86400000), // 7 kun
            participants: {},
            status: 'active',
            coinsDistributed: false
          };

          S_cur.contests.unshift(newC);
          saveStore();

          // INSTANT REAL-TIME BROADCAST TO ALL STUDENTS AND TEACHERS WORLDWIDE
          if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
            window.EthithSync.publishLive({
              type: 'NEW_CONTEST_ANNOUNCED',
              contest: newC,
              test: newTest,
              timestamp: Date.now()
            });
          }
          if (window.EthithSync && typeof window.EthithSync.pushRemoteStore === 'function') {
            window.EthithSync.pushRemoteStore();
          }

          showToast("🎉 Yangi musobaqa va uning savollari muvaffaqiyatli saqlandi va hammaga e'lon qilindi!");
          if (container && typeof EE.renderContestsView === 'function') {
            EE.renderContestsView(container);
          }
        }
      });
    } else {
      alert("Onlayn musobaqa studio tizimi yuklanmadi, iltimos sahifani yangilang!");
    }
  };

  EE.renderContestsView = function(container) {
    if (!container) return;
    var S = getStore();
    var contests = S.contests || [];
    var curUser = getCurrentUser() || (S.user || {});
    var isTeacher = (curUser.role === 'teacher') || (curUser.email === 'joraboyevmuhammad85@gmail.com');
    var isAdmin = (curUser.role === 'admin') || (curUser.role === 'superadmin');

    var h = '<div class="ee-contests-wrap" style="max-width:1200px;margin:0 auto;padding:16px 20px 80px;">' +
      '<div style="background:linear-gradient(135deg,rgba(15,23,42,0.9),rgba(30,41,59,0.85));border:1px solid rgba(245,158,11,0.25);border-radius:20px;padding:22px 26px;margin-bottom:20px;box-shadow:0 8px 32px rgba(0,0,0,0.35);backdrop-filter:blur(16px);">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:10px;">' +
              '<span style="font-size:26px;">🏆</span>' +
              '<h2 style="margin:0;font-size:22px;font-weight:900;color:#f8fafc;">Onlayn Musobaqalar va Turnirlar</h2>' +
            '</div>' +
            '<p style="margin:6px 0 0;font-size:13.5px;color:#94a3b8;">Ustozlar tuzgan onlayn musobaqalar. Top-5 g‘olibga 1000 coindan boshlab avtomatik taqsimlanadi.</p>' +
          '</div>' +
          (isTeacher ? '<button id="eeNewContestBtn" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:none;border-radius:12px;padding:11px 22px;font-size:13.5px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 16px rgba(245,158,11,0.4);"><span>➕</span> Yangi Musobaqa E‘lon Qilish</button>' : '') +
        '</div>' +
      '</div>';

    if (contests.length === 0) {
      h += '<div style="background:rgba(15,23,42,0.7);border:1.5px dashed rgba(245,158,11,0.3);border-radius:20px;padding:48px 24px;text-align:center;color:#94a3b8;">' +
        '<div style="font-size:42px;margin-bottom:12px;">🏆</div>' +
        '<h3 style="margin:0 0 8px;font-size:18px;font-weight:900;color:#fff;">Hozirda faol musobaqalar mavjud emas</h3>' +
        '<p style="margin:0 0 20px;font-size:13px;color:#94a3b8;max-width:500px;margin-left:auto;margin-right:auto;">' +
          (isTeacher ? 'Yangi onlayn musobaqa tuzib ushbu bo‘limda e‘lon qilishingiz mumkin.' : 'Ustozlar tez orada yangi onlayn turnir e‘lon qilishadi.') +
        '</p>' +
        (isTeacher ? '<button id="eeNewContestBtnEmpty" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:none;border-radius:12px;padding:10px 20px;font-size:13px;font-weight:900;cursor:pointer;">+ Birinchi Musobaqani E‘lon Qilish</button>' : '') +
      '</div>';
    } else {
      contests.forEach(function(c) {
        var parts = Object.values(c.participants || {}).sort(function(a, b) {
          if (b.score !== a.score) return b.score - a.score;
          return (a.timeSec || 999) - (b.timeSec || 999);
        });

        var baseCoin = Number(c.prizeCoins) || 1000;
        var prizeTiers = (c.prizes && Array.isArray(c.prizes.coinTiers) && c.prizes.coinTiers.length >= 5) ?
          c.prizes.coinTiers :
          [baseCoin, Math.round(baseCoin * 0.9), Math.round(baseCoin * 0.8), Math.round(baseCoin * 0.7), Math.round(baseCoin * 0.6)];

        var prizeSummary = baseCoin.toLocaleString() + ' Coin';
        if (c.prizes) {
          if (c.prizes.avatarName) prizeSummary += ' + 👤 ' + c.prizes.avatarName;
          if (c.prizes.emoji) prizeSummary += ' + ' + c.prizes.emoji;
          if (c.prizes.gift) prizeSummary += ' + ' + c.prizes.gift;
        }

        var prizePillHtml = (isTeacher || isAdmin) ?
          ('<button type="button" class="ee-edit-prize-btn" data-cid="' + esc(c.id) + '" style="background:linear-gradient(135deg,rgba(245,158,11,0.25),rgba(217,119,6,0.3));color:#fbbf24;border:1.5px solid #f59e0b;padding:4px 12px;border-radius:8px;font-weight:900;font-size:11.5px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 0 12px rgba(245,158,11,0.35);transition:all 0.2s;" title="Sovrinlarni tahrirlash (Coin, Avatar, Emoji, Sovg‘a)">🎁 Sovrin: ' + esc(prizeSummary) + ' <span style="font-size:12px;">✏️</span></button>') :
          ('<span style="background:rgba(245,158,11,0.18);color:#fbbf24;border:1px solid rgba(245,158,11,0.4);padding:4px 10px;border-radius:8px;font-weight:900;font-size:11.5px;">🎁 Sovrin: ' + esc(prizeSummary) + '</span>');

        // Calculate Remaining Days & Hours
        var now = Date.now();
        var end = c.endDate || (c.startDate + 7 * 86400000);
        var diffMs = Math.max(0, end - now);
        var daysLeft = Math.floor(diffMs / 86400000);
        var hoursLeft = Math.floor((diffMs % 86400000) / 3600000);
        var timeLeftBadge = (diffMs <= 0) ?
          '<span style="background:rgba(239,68,68,0.2);color:#f87171;border:1px solid #ef4444;padding:4px 10px;border-radius:8px;font-weight:900;font-size:11.5px;">🔴 Yakunlangan</span>' :
          ('<span style="background:rgba(56,189,248,0.18);color:#38bdf8;border:1px solid #38bdf8;padding:4px 10px;border-radius:8px;font-weight:900;font-size:11.5px;">⏳ ' + (daysLeft > 0 ? (daysLeft + ' kun qoldi') : (hoursLeft + ' soat qoldi')) + '</span>');

        // Teacher privacy check: only the teacher who created this tournament can see & edit questions/answers!
        var isMyContest = isTeacher && (
          (c.authorId && curUser.id && c.authorId === curUser.id) ||
          (c.authorEmail && curUser.email && c.authorEmail.toLowerCase() === curUser.email.toLowerCase()) ||
          (c.authorName && curUser.name && c.authorName.toLowerCase() === curUser.name.toLowerCase())
        );

        var authorDisplayName = (c.authorName && c.authorName !== 'Ustoz') ? c.authorName : 'Azizbek Urolov';
        var tMatch = (S.teachers || []).find(function(t) {
          return (t.id && c.authorId && t.id === c.authorId) ||
                 (t.email && c.authorEmail && t.email.toLowerCase() === c.authorEmail.toLowerCase()) ||
                 (t.login && c.authorId && t.login.toLowerCase() === c.authorId.toLowerCase());
        });
        if (tMatch && tMatch.name) authorDisplayName = tMatch.name;
        else if ((!authorDisplayName || authorDisplayName === 'Ustoz') && curUser && curUser.name && curUser.name !== 'Ustoz' && isMyContest) {
          authorDisplayName = curUser.name;
        } else if (!authorDisplayName || authorDisplayName === 'Ustoz') {
          authorDisplayName = 'Azizbek Urolov';
        }

        h += '<div style="background:rgba(15,23,42,0.85);border:1px solid rgba(245,158,11,0.3);border-radius:20px;padding:24px;margin-bottom:20px;box-shadow:0 8px 30px rgba(0,0,0,0.3);">' +
          '<div style="display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;">' +
            '<div>' +
              '<h3 style="margin:0 0 6px;font-size:20px;font-weight:900;color:#fcd34d;">' + esc(c.title) + '</h3>' +
              '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span style="background:rgba(168,85,247,0.18);color:#c084fc;border:1px solid rgba(168,85,247,0.4);padding:4px 10px;border-radius:8px;font-weight:800;font-size:11.5px;">👨‍🏫 Ustoz: ' + esc(authorDisplayName) + '</span>' +
                prizePillHtml +
                timeLeftBadge +
              '</div>' +
            '</div>' +

            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              (isMyContest ? '<button class="ee-edit-my-contest-btn" data-cid="' + c.id + '" style="background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;border-radius:10px;padding:8px 16px;font-size:12px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px rgba(2,132,199,0.35);">👁️ Savollar &amp; Javoblarni Ko‘rish / Tahrirlash</button>' : '') +
              (isAdmin ? '<button class="ee-distribute-coins-btn" data-cid="' + c.id + '" style="background:linear-gradient(135deg,#059669,#10b981);color:#fff;border:none;border-radius:10px;padding:8px 14px;font-size:12px;font-weight:900;cursor:pointer;">' + (c.coinsDistributed ? '✓ Coinlar Berilgan' : '🎁 Top-5 ga Coin Berish') + '</button>' : '') +
              ((isAdmin || isMyContest) ? '<button class="ee-delete-contest-btn" data-cid="' + c.id + '" title="Musobaqani o‘chirish" style="background:rgba(239,68,68,0.15);border:1px solid #ef4444;color:#f87171;border-radius:8px;padding:7px 10px;font-size:12px;cursor:pointer;">🗑️</button>' : '') +
            '</div>' +
          '</div>' +

          '<p style="font-size:13.5px;color:#94a3b8;margin:0 0 16px;">' + esc(c.desc) + '</p>' +

          '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;">' +
            '<div style="font-size:14px;font-weight:800;color:#fff;">🥇 Top-50 Reyting Jadvali (' + parts.length + ' nafar topshirdi):</div>' +
            (function() {
              var isFinished = (c.status === 'finished') || (c.coinsDistributed === true);
              if (isTeacher || isAdmin) {
                if (isFinished) {
                  return '<button disabled style="background:rgba(100,116,139,0.3);border:1px solid #64748b;color:#94a3b8;border-radius:10px;padding:9px 18px;font-size:13px;font-weight:900;cursor:not-allowed;display:inline-flex;align-items:center;gap:6px;">🏁 Turnir Tugatilgan (Top-5 ga Coin berildi)</button>';
                } else {
                  return '<button class="ee-finish-contest-btn" data-cid="' + c.id + '" style="background:linear-gradient(135deg,#ef4444,#dc2626);color:#fff;border:none;border-radius:10px;padding:9px 20px;font-size:13px;font-weight:900;cursor:pointer;box-shadow:0 4px 16px rgba(239,68,68,0.45);display:inline-flex;align-items:center;gap:6px;">🏁 Turnirni Tugatish</button>';
                }
              } else {
                if (isFinished) {
                  return '<button disabled style="background:rgba(100,116,139,0.3);border:1px solid #64748b;color:#94a3b8;border-radius:10px;padding:9px 18px;font-size:13px;font-weight:900;cursor:not-allowed;display:inline-flex;align-items:center;gap:6px;">🏁 Turnir Tugatilgan</button>';
                } else {
                  return '<button class="ee-participate-btn" data-cid="' + c.id + '" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:10px;padding:9px 20px;font-size:13px;font-weight:900;cursor:pointer;box-shadow:0 4px 16px rgba(16,185,129,0.4);display:inline-flex;align-items:center;gap:6px;">🚀 Musobaqada Qatnashish</button>';
                }
              }
            })() +
          '</div>' +

          '<div style="background:rgba(30,41,59,0.5);border-radius:14px;overflow-x:auto;">' +
            '<table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">' +
              '<thead>' +
                '<tr style="background:rgba(0,0,0,0.25);color:#94a3b8;font-size:11px;text-transform:uppercase;white-space:nowrap;">' +
                  '<th style="padding:10px 14px;width:70px;">O‘rin</th>' +
                  '<th style="padding:10px 14px;">O‘quvchi</th>' +
                  '<th style="padding:10px 14px;">Natija (Ball)</th>' +
                  '<th style="padding:10px 14px;">Vaqt</th>' +
                  '<th style="padding:10px 14px;text-align:right;">Sovrin</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>';

          if (parts.length === 0) {
            h += '<tr style="border-top:1px solid rgba(255,255,255,0.05);">' +
              '<td colspan="5" style="padding:22px;text-align:center;color:#94a3b8;font-weight:700;">Hozircha hech kim test topshirmadi. Birinchi bo‘lib topshiring va 1,000 Coin yutib oling!</td>' +
            '</tr>';
          } else {
            parts.slice(0, 50).forEach(function(p, idx) {
              var medal = (idx === 0 ? '🥇 1' : (idx === 1 ? '🥈 2' : (idx === 2 ? '🥉 3' : (idx + 1))));
              var coinText = '—';
              if (idx < 5) {
                coinText = '+' + (prizeTiers[idx] || 600) + ' 🪙';
                if (c.prizes) {
                  if (c.prizes.avatarName) coinText += ' + 👤';
                  if (c.prizes.emoji) coinText += ' ' + c.prizes.emoji;
                  if (c.prizes.gift) coinText += ' 🏆';
                }
              }
              var colorCoin = (idx < 5) ? '#f59e0b' : '#64748b';

              h += '<tr style="border-top:1px solid rgba(255,255,255,0.05);">' +
                '<td style="padding:10px 14px;font-weight:900;color:' + (idx < 3 ? '#fcd34d' : '#fff') + ';">' + medal + '</td>' +
                '<td style="padding:10px 14px;font-weight:800;color:#fff;">' + esc(p.name) + '</td>' +
                '<td style="padding:10px 14px;color:#34d399;font-weight:900;">' + p.score + '%</td>' +
                '<td style="padding:10px 14px;color:#94a3b8;">' + (p.timeSec || '—') + 's</td>' +
                '<td style="padding:10px 14px;color:' + colorCoin + ';font-weight:900;text-align:right;">' + coinText + '</td>' +
              '</tr>';
            });
          }

          h += '</tbody></table></div></div>';
      });
    }

    h += '</div>';
    container.innerHTML = h;

    // Edit Contest Prizes (Coins, Avatars, Emojis, Gifts) by clicking the prize badge
    container.querySelectorAll('.ee-edit-prize-btn').forEach(function(btn) {
      btn.onclick = function(e) {
        e.stopPropagation();
        var cid = btn.getAttribute('data-cid');
        var c = contests.find(function(x) { return x.id === cid; });
        if (!c) return;
        EE.openEditContestPrizesModal(c, container);
      };
    });

    // Distribute coins button / Finish Contest button (Teachers & Admins)
    container.querySelectorAll('.ee-finish-contest-btn, .ee-distribute-coins-btn').forEach(function(b) {
      b.onclick = function() {
        var cid = b.getAttribute('data-cid');
        var c = contests.find(function(x) { return x.id === cid; });
        if (!c) return;
        var pCount = Object.keys(c.participants || {}).length;
        var confirmMsg = (pCount === 0) ?
          "Ushbu turnirda hali hech kim qatnashmagan. Haqiqatan ham turnirni hoziroq tugatmoqchimisiz?" :
          ("Haqiqatan ham turnirni tugatib, TOP-5 o‘quvchilarga sovrinlarni (Coin, Avatar, Emoji, Sovg‘a) taqsimlamoqchimisiz?\n\n(Qatnashuvchilar: " + pCount + " nafar)");
        if (!confirm(confirmMsg)) {
          return;
        }
        EE.distributeContestPrizes(c);
        EE.renderContestsView(container);
      };
    });

    // Edit My Contest (Questions & Secret Answers only for the creator teacher!)
    container.querySelectorAll('.ee-edit-my-contest-btn').forEach(function(b) {
      b.onclick = function() {
        var cid = b.getAttribute('data-cid');
        var c = contests.find(function(x) { return x.id === cid; });
        if (!c) return;

        var S_live = getStore();
        var tObj = (S_live.fileExplorer && S_live.fileExplorer.tests) ? S_live.fileExplorer.tests.find(function(t) { return t.id === c.testId; }) : null;
        var existingQ = tObj ? tObj.questions : [];

        if (window.EthithViews && typeof window.EthithViews.showWaygroundStudioModal === 'function') {
          window.EthithViews.showWaygroundStudioModal({
            title: c.title,
            isContest: true,
            existingQuestions: existingQ,
            onSave: function(updatedQ, meta) {
              if (tObj) tObj.questions = updatedQ;
              if (meta && meta.title) {
                c.title = meta.title;
                if (tObj) tObj.title = meta.title;
              }
              saveStore();
              showToast("✓ Musobaqa savollari va to‘g‘ri javoblari saqlandi!");
              EE.renderContestsView(container);
            }
          });
        }
      };
    });

    // Delete contest button (Admin or author teacher)
    container.querySelectorAll('.ee-delete-contest-btn').forEach(function(b) {
      b.onclick = function() {
        var cid = b.getAttribute('data-cid');
        if (!confirm("Haqiqatan ham ushbu musobaqani o‘chirmoqchimisiz?")) return;
        var S_del = getStore();
        S_del.contests = (S_del.contests || []).filter(function(x) { return x.id !== cid; });
        if (!Array.isArray(S_del.deletedContestIds)) S_del.deletedContestIds = [];
        if (S_del.deletedContestIds.indexOf(cid) === -1) S_del.deletedContestIds.push(cid);
        try {
          var dcLs = JSON.parse(localStorage.getItem('ethith_deleted_contest_ids') || '[]');
          if (!Array.isArray(dcLs)) dcLs = [];
          if (dcLs.indexOf(cid) === -1) dcLs.push(cid);
          localStorage.setItem('ethith_deleted_contest_ids', JSON.stringify(dcLs));
        } catch(e) {}
        saveStore();
        if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
          window.EthithSync.publishLive({ type: 'CONTEST_DELETED', contestId: cid });
        }
        showToast("Musobaqa o‘chirildi!");
        EE.renderContestsView(container);
      };
    });

    // Participate in contest
    container.querySelectorAll('.ee-participate-btn').forEach(function(b) {
      b.onclick = function() {
        var cid = b.getAttribute('data-cid');
        var c = contests.find(function(x) { return x.id === cid; });
        if (!c) return;
        if (!c.testId) { alert("Ushbu musobaqaga test biriktirilmagan!"); return; }
        EE.openTakeTestModal(c.testId, c.id);
      };
    });

    // Create contest buttons (Teacher only)
    container.querySelectorAll('#eeNewContestBtn, #eeNewContestBtnEmpty').forEach(function(btn) {
      btn.onclick = function() {
        EE.openNewContestModal(container);
      };
    });
  };

  // ============================================================================
  // 7. 3-MONTH LEVEL TEST MILESTONE & AUTO-DROP ASSESSMENT MODAL
  // ============================================================================
  EE.openLevelTestModal = function(cls, dateKey) {
    if (!cls) {
      if (window.EthithAttendance && typeof window.EthithAttendance.getActiveOrFirstClass === 'function') {
        cls = window.EthithAttendance.getActiveOrFirstClass();
      }
      if (!cls && window.S && Array.isArray(window.S.classes)) {
        cls = window.S.classes[0];
      }
    }
    if (!cls) return;
    var S = getStore();
    var modalRoot = document.getElementById('eaGlobalModalRoot') || document.body;

    var S_app = window.S || (window.EthithApp && window.EthithApp.state) || {};
    var curUser = S_app.user || {};
    var isStudent = curUser && curUser.role === 'student';
    if (isStudent) {
      if (window.EthithApp && typeof window.EthithApp.toast === 'function') {
        window.EthithApp.toast("Level test imtihonini faqat o‘qituvchilar va admin boshqara oladi.");
      }
      return;
    }
    var isAdmin = curUser.role === 'admin' || (curUser.email && curUser.email.toLowerCase().includes('admin'));
    var isTeacher = isAdmin || curUser.role === 'teacher';
    if (!isAdmin && !isTeacher) {
      return;
    }

    if (!cls.levelTestResults) cls.levelTestResults = {};

    var students = cls.students || [];

    // Ensure all students have a record without fake defaults
    students.forEach(function(st) {
      var stId = st.id || st.email;
      if (!cls.levelTestResults[stId]) {
        cls.levelTestResults[stId] = {
          score: null,
          passed: null,
          updatedAt: Date.now()
        };
      }
    });

    function getActiveClassStudents() {
      return (cls.students || []).filter(function(st) {
        return st && !st.isTester && !String(st.name || '').toLowerCase().startsWith('tester_');
      });
    }

    function getFailedStudentsList() {
      var list = [];
      getActiveClassStudents().forEach(function(st) {
        var stId = st.id || st.email;
        var r = cls.levelTestResults[stId];
        if (r && r.passed === false) {
          var badge = (r.score !== null && r.score !== undefined && r.score !== '')
            ? (r.score + ' ball • ✕ Yiqildi')
            : '✕ Yiqildi';
          var copy = Object.assign({}, st);
          copy._transferBadge = badge;
          list.push(copy);
        }
      });
      return list;
    }

    function getStats() {
      var passedCount = 0;
      var failedCount = 0;
      var totalScore = 0;
      var scoredCount = 0;

      getActiveClassStudents().forEach(function(st) {
        var stId = st.id || st.email;
        var r = cls.levelTestResults[stId];
        if (r) {
          if (r.passed === true) {
            passedCount++;
          } else if (r.passed === false) {
            failedCount++;
          }
          if (r.score !== null && r.score !== undefined && r.score !== '' && !isNaN(r.score)) {
            totalScore += Number(r.score);
            scoredCount++;
          }
        }
      });

      var avgScore = scoredCount > 0 ? Math.round(totalScore / scoredCount) : 0;
      return { passedCount: passedCount, failedCount: failedCount, avgScore: avgScore };
    }

    var stats = getStats();

    var m = document.createElement('div');
    m.id = 'eeLevelTestOverlay';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);z-index:2147483640;display:flex;align-items:center;justify-content:center;padding:16px;';

    var mHtml = '<div style="background:linear-gradient(145deg,rgba(15,23,42,0.98),rgba(30,41,59,0.96));border:2px solid #10b981;border-radius:24px;max-width:800px;width:100%;max-height:92vh;overflow-y:auto;padding:28px 30px;color:#f8fafc;box-shadow:0 24px 60px rgba(0,0,0,0.8),0 0 30px rgba(16,185,129,0.25);">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:14px;">' +
        '<div style="display:flex;align-items:center;gap:12px;">' +
          '<div style="width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg,#10b981,#059669);display:flex;align-items:center;justify-content:center;font-size:22px;box-shadow:0 6px 16px rgba(16,185,129,0.4);">🎯</div>' +
          '<div>' +
            '<h3 style="margin:0;font-size:20px;font-weight:900;color:#34d399;">3 Oylik Level Test Imtihoni & Saralash</h3>' +
            '<div style="font-size:12.5px;color:#94a3b8;margin-top:2px;">Guruh: <b style="color:#fff;">' + esc(cls.name) + '</b> • O‘tish bali: <b style="color:#38bdf8;">70%</b>' +
              (isTeacher ? ' <span style="background:rgba(56,189,248,0.18);color:#38bdf8;padding:2px 8px;border-radius:6px;font-size:11px;font-weight:800;margin-left:6px;">⚡ Tahrirlash Faol (Real-vaqt)</span>' : '') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<button id="eeCloseLevelTestModal" style="background:rgba(255,255,255,0.08);border:none;color:#94a3b8;font-size:20px;cursor:pointer;border-radius:8px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;">✕</button>' +
      '</div>' +

      // Top Stats Cards
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-bottom:20px;">' +
        '<div style="background:rgba(16,185,129,0.12);border:1.5px solid rgba(16,185,129,0.35);border-radius:16px;padding:14px;text-align:center;">' +
          '<div style="font-size:11px;font-weight:800;color:#6ee7b7;text-transform:uppercase;letter-spacing:0.5px;">Keyingi Levelga O‘tganlar</div>' +
          '<div id="eeLevelPassedCount" style="font-size:26px;font-weight:900;color:#34d399;margin-top:4px;">' + stats.passedCount + ' ta</div>' +
        '</div>' +
        '<div style="background:rgba(239,68,68,0.12);border:1.5px solid rgba(239,68,68,0.35);border-radius:16px;padding:14px;text-align:center;">' +
          '<div style="font-size:11px;font-weight:800;color:#fca5a5;text-transform:uppercase;letter-spacing:0.5px;">Yiqilganlar (Qoladi)</div>' +
          '<div id="eeLevelFailedCount" style="font-size:26px;font-weight:900;color:#f87171;margin-top:4px;">' + stats.failedCount + ' ta</div>' +
        '</div>' +
        '<div style="background:rgba(56,189,248,0.12);border:1.5px solid rgba(56,189,248,0.35);border-radius:16px;padding:14px;text-align:center;">' +
          '<div style="font-size:11px;font-weight:800;color:#7dd3fc;text-transform:uppercase;letter-spacing:0.5px;">O‘rtacha Natija</div>' +
          '<div id="eeLevelAvgScore" style="font-size:26px;font-weight:900;color:#38bdf8;margin-top:4px;">' + stats.avgScore + '%</div>' +
        '</div>' +
      '</div>' +

      // Action toolbar
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:18px;">' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button id="eeExportLevelXlsx" style="background:#059669;color:#fff;border:none;border-radius:10px;padding:8px 16px;font-size:12.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">📊 Excel (.xlsx)</button>' +
          '<button id="eeExportLevelDoc" style="background:#0284c7;color:#fff;border:none;border-radius:10px;padding:8px 16px;font-size:12.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">📄 Word (.doc)</button>' +
        '</div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
          (isTeacher ? '<button id="eeTransferFailedBtn" style="background:linear-gradient(135deg,#8b5cf6,#6366f1);color:#fff;border:none;border-radius:10px;padding:9px 16px;font-size:12.5px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 15px rgba(139,92,246,0.4);" title="Imtihondan yiqilgan barcha o‘quvchilarni bittada boshqa guruhga ko‘chirish">🔄 Yiqilganlarni Ko‘chirish (<span id="eeTransferFailedCount">' + stats.failedCount + '</span> ta)</button>' : '') +
          (isTeacher ? '<button id="eeSendFailedSmsBtn" style="background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:none;border-radius:10px;padding:9px 16px;font-size:12.5px;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 15px rgba(245,158,11,0.35);" title="Imtihondan yiqilgan o‘quvchilarning ota-onalariga smsapi.uz orqali avtomatik SMS yuborish">📱 Yiqilganlarga SMS</button>' : '') +
          (isTeacher ? '<button id="eeSaveLevelScoresBtn" style="background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:10px;padding:9px 18px;font-size:12.5px;font-weight:900;cursor:pointer;box-shadow:0 4px 16px rgba(16,185,129,0.4);display:inline-flex;align-items:center;gap:6px;" title="Barcha ballarni saqlash va platformaga jonli tezlikda joylash">💾 Ballarni saqlash</button>' : '') +
        '</div>' +
      '</div>' +

      // Table Container
      '<div style="background:#1e293b;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.08);">' +
        '<table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">' +
          '<thead>' +
            '<tr style="background:rgba(15,23,42,0.85);color:#94a3b8;font-size:11.5px;font-weight:900;text-transform:uppercase;letter-spacing:0.5px;border-bottom:1px solid rgba(255,255,255,0.08);">' +
              '<th style="padding:12px 14px;width:40px;text-align:center;">#</th>' +
              '<th style="padding:12px 14px;">O‘quvchi</th>' +
              '<th style="padding:12px 14px;width:160px;text-align:center;">Imtihon Bali</th>' +
              '<th style="padding:12px 14px;width:210px;text-align:center;">Qaror</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody id="eeLevelTestTbody"></tbody>' +
        '</table>' +
      '</div></div>';

    m.innerHTML = mHtml;
    modalRoot.appendChild(m);

    m.querySelector('#eeCloseLevelTestModal').onclick = function() { m.remove(); };

    function getSortedStudents() {
      return getActiveClassStudents().slice().sort(function(a, b) {
        var idA = a.id || a.email;
        var idB = b.id || b.email;
        var rA = cls.levelTestResults[idA] || {};
        var rB = cls.levelTestResults[idB] || {};
        var sA = (rA.score !== null && rA.score !== undefined && rA.score !== '') ? Number(rA.score) : -1;
        var sB = (rB.score !== null && rB.score !== undefined && rB.score !== '') ? Number(rB.score) : -1;
        if (sA !== sB) return sB - sA; // Baland to'plaganlar tepaga, past to'plaganlar pastga
        var nA = (cls.customStudentNames && cls.customStudentNames[idA]) || a.name || '';
        var nB = (cls.customStudentNames && cls.customStudentNames[idB]) || b.name || '';
        return nA.localeCompare(nB);
      });
    }

    function renderTableRows() {
      var tbody = m.querySelector('#eeLevelTestTbody');
      if (!tbody) return;
      var sorted = getSortedStudents();
      var bHtml = '';

      sorted.forEach(function(st, idx) {
        var stId = st.id || st.email;
        var r = cls.levelTestResults[stId] || { score: null, passed: false };
        var stName = (cls.customStudentNames && cls.customStudentNames[stId]) || st.name || stId;

        bHtml += '<tr class="ee-level-row" data-stid="' + esc(stId) + '" style="border-top:1px solid rgba(255,255,255,0.05);background:' + (r.passed ? 'rgba(16,185,129,0.04)' : (r.score !== null ? 'rgba(239,68,68,0.04)' : 'transparent')) + ';">' +
          '<td style="padding:11px 14px;color:#94a3b8;font-weight:800;text-align:center;">' + (idx + 1) + '</td>' +
          '<td style="padding:11px 14px;font-weight:800;color:#fff;">' + esc(stName) + '</td>' +
          '<td style="padding:11px 14px;text-align:center;">' +
            (isTeacher ? (
              '<div style="display:inline-flex;align-items:center;gap:6px;">' +
                '<input type="number" min="0" max="100" class="ee-level-score-input" data-stid="' + esc(stId) + '" value="' + (r.score !== null && r.score !== undefined ? esc(r.score) : '') + '" placeholder="0-100" style="width:75px;padding:6px 8px;background:rgba(8,13,26,0.95);border:1.5px solid ' + (r.passed ? '#10b981' : (r.score !== null ? '#ef4444' : 'rgba(255,255,255,0.2)')) + ';border-radius:8px;color:#fff;font-weight:900;font-size:14px;text-align:center;outline:none;" />' +
                '<span style="font-weight:800;color:#38bdf8;font-size:12px;">ball</span>' +
              '</div>'
            ) : (
              '<span style="font-weight:900;font-size:14px;color:' + (r.passed ? '#34d399' : (r.score !== null ? '#f87171' : '#94a3b8')) + ';">' + (r.score !== null && r.score !== undefined ? (r.score + ' ball') : '—') + '</span>'
            )) +
          '</td>' +
          '<td style="padding:11px 14px;text-align:center;">' +
            (isTeacher ? (
              '<div style="display:inline-flex;align-items:center;gap:6px;justify-content:center;">' +
                '<button type="button" class="ee-level-toggle-decision-btn" data-stid="' + esc(stId) + '" style="background:' + (r.passed ? 'rgba(16,185,129,0.18)' : 'rgba(239,68,68,0.18)') + ';border:1.5px solid ' + (r.passed ? '#10b981' : '#ef4444') + ';color:' + (r.passed ? '#4ade80' : '#fca5a5') + ';padding:5px 12px;border-radius:10px;font-weight:900;font-size:12px;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:all 0.15s;" title="Bosish: Qarorni o‘zgartirish">' +
                  (r.passed ? '✓ Keyingi Levelga O‘tdi' : '✕ Yiqildi (Qoladi)') +
                '</button>' +
                (r.passed === false
                  ? '<button type="button" class="ee-level-transfer-one-btn" data-stid="' + esc(stId) + '" style="background:rgba(139,92,246,0.22);border:1px solid rgba(139,92,246,0.55);color:#c4b5fd;padding:5px 9px;border-radius:9px;font-weight:900;font-size:12px;cursor:pointer;" title="Ushbu o‘quvchini boshqa guruhga ko‘chirish">🔄</button>'
                  : '') +
              '</div>'
            ) : (
              '<span style="background:' + (r.passed ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)') + ';color:' + (r.passed ? '#34d399' : '#f87171') + ';padding:4px 10px;border-radius:8px;font-weight:800;font-size:11.5px;">' +
                (r.passed ? '✓ Keyingi Levelga O‘tdi' : '✕ Yiqildi') +
              '</span>'
            )) +
          '</td>' +
        '</tr>';
      });

      tbody.innerHTML = bHtml;
      attachTableListeners();
    }

    function attachTableListeners() {
      m.querySelectorAll('.ee-level-score-input').forEach(function(inp) {
        inp.oninput = function() {
          var stId = inp.dataset.stid;
          var val = inp.value.trim();
          var num = val === '' ? null : Math.max(0, Math.min(100, parseInt(val, 10)));
          if (!cls.levelTestResults[stId]) cls.levelTestResults[stId] = {};
          cls.levelTestResults[stId].score = num;

          if (num !== null) {
            cls.levelTestResults[stId].passed = (num >= 70);
          } else {
            cls.levelTestResults[stId].passed = false;
          }
          cls.levelTestResults[stId].updatedAt = Date.now();

          inp.style.borderColor = cls.levelTestResults[stId].passed ? '#10b981' : (num !== null ? '#ef4444' : 'rgba(255,255,255,0.2)');
          var row = inp.closest('.ee-level-row');
          if (row) {
            row.style.background = cls.levelTestResults[stId].passed ? 'rgba(16,185,129,0.04)' : (num !== null ? 'rgba(239,68,68,0.04)' : 'transparent');
            var btn = row.querySelector('.ee-level-toggle-decision-btn');
            if (btn) {
              var p = cls.levelTestResults[stId].passed;
              btn.style.background = p ? 'rgba(16,185,129,0.18)' : 'rgba(239,68,68,0.18)';
              btn.style.borderColor = p ? '#10b981' : '#ef4444';
              btn.style.color = p ? '#4ade80' : '#fca5a5';
              btn.innerHTML = p ? '✓ Keyingi Levelga O‘tdi' : '✕ Yiqildi (Qoladi)';
            }
          }
          refreshStatsUI();
          persistLevelTestResults();
        };

        // On change/blur, re-sort table so higher scores move to top
        inp.onchange = function() {
          renderTableRows();
        };
      });

      m.querySelectorAll('.ee-level-toggle-decision-btn').forEach(function(btn) {
        btn.onclick = function() {
          var stId = btn.dataset.stid;
          if (!cls.levelTestResults[stId]) cls.levelTestResults[stId] = { score: null, passed: false };
          cls.levelTestResults[stId].passed = !cls.levelTestResults[stId].passed;
          cls.levelTestResults[stId].updatedAt = Date.now();

          var p = cls.levelTestResults[stId].passed;
          btn.style.background = p ? 'rgba(16,185,129,0.18)' : 'rgba(239,68,68,0.18)';
          btn.style.borderColor = p ? '#10b981' : '#ef4444';
          btn.style.color = p ? '#4ade80' : '#fca5a5';
          btn.innerHTML = p ? '✓ Keyingi Levelga O‘tdi' : '✕ Yiqildi (Qoladi)';

          var row = btn.closest('.ee-level-row');
          if (row) {
            row.style.background = p ? 'rgba(16,185,129,0.04)' : 'rgba(239,68,68,0.04)';
            var inp = row.querySelector('.ee-level-score-input');
            if (inp) {
              inp.style.borderColor = p ? '#10b981' : (inp.value ? '#ef4444' : 'rgba(255,255,255,0.2)');
            }
          }
          refreshStatsUI();
          persistLevelTestResults();
          renderTableRows();
        };
      });

      m.querySelectorAll('.ee-level-transfer-one-btn').forEach(function(tBtn) {
        tBtn.onclick = function() {
          var stId = tBtn.dataset.stid;
          var stObj = getActiveClassStudents().find(function(s) { return (s.id || s.email) === stId; });
          if (!stObj) return;
          var eaRef = window.EA || window.EthithAttendance;
          if (!eaRef || typeof eaRef.openTransferStudentModal !== 'function') {
            alert("Guruhga ko‘chirish moduli yuklanmagan!");
            return;
          }
          eaRef.openTransferStudentModal(cls, stObj, function() {
            renderTableRows();
            refreshStatsUI();
          });
        };
      });
    }

    renderTableRows();

    function persistLevelTestResults() {
      if (typeof saveStore === 'function') saveStore();
      if (window.EthithApp && typeof window.EthithApp.saveState === 'function') window.EthithApp.saveState();
      try {
        localStorage.setItem('ethith_enterprise_store', JSON.stringify(getStore()));
      } catch(e) {}
      if (window.EthithSync && typeof window.EthithSync.publishLive === 'function') {
        window.EthithSync.publishLive({
          type: 'LEVEL_TEST_UPDATE',
          classId: cls.id,
          results: cls.levelTestResults
        });
      }
      if (window.EthithSync && typeof window.EthithSync.pushRemoteStore === 'function') {
        window.EthithSync.pushRemoteStore();
      }
    }

    function refreshStatsUI() {
      var s = getStats();
      var pEl = m.querySelector('#eeLevelPassedCount');
      var fEl = m.querySelector('#eeLevelFailedCount');
      var aEl = m.querySelector('#eeLevelAvgScore');
      var trCntEl = m.querySelector('#eeTransferFailedCount');
      if (pEl) pEl.textContent = s.passedCount + ' ta';
      if (fEl) fEl.textContent = s.failedCount + ' ta';
      if (aEl) aEl.textContent = s.avgScore + '%';
      if (trCntEl) trCntEl.textContent = s.failedCount;
    }

    // Bulk Transfer ALL Failed Students to Another Group in One Click
    var transferFailedBtn = m.querySelector('#eeTransferFailedBtn');
    if (transferFailedBtn) {
      transferFailedBtn.onclick = function() {
        var failedStudents = getFailedStudentsList();
        if (failedStudents.length === 0) {
          alert("Imtihondan yiqilgan o‘quvchilar topilmadi! Avval o‘quvchilarning ballarini kiriting yoki 'Yiqildi' holatini belgilang.");
          return;
        }
        var eaRef = window.EA || window.EthithAttendance;
        if (!eaRef || typeof eaRef.openBulkTransferModal !== 'function') {
          alert("Ommaviy guruhga ko‘chirish moduli yuklanmagan!");
          return;
        }
        eaRef.openBulkTransferModal(cls, failedStudents, {
          isBulk: true,
          title: '🎯 Imtihondan Yiqilganlarni Boshqa Guruhga Ko‘chirish',
          subtitle: 'Yiqilgan o‘quvchilarning hammasini bittada tanlangan guruhga shundoqligicha ko‘chiring',
          onComplete: function() {
            renderTableRows();
            refreshStatsUI();
          }
        });
      };
    }

    // Automatic SMS to Failed Students via smsapi.uz API
    var sendFailedSmsBtn = m.querySelector('#eeSendFailedSmsBtn');
    if (sendFailedSmsBtn) {
      sendFailedSmsBtn.onclick = async function() {
        var failedList = [];
        getActiveClassStudents().forEach(function(st) {
          var stId = st.id || st.email;
          var r = cls.levelTestResults[stId];
          if (r && !r.passed) {
            var phone = (cls.customStudentPhones && cls.customStudentPhones[stId]) || st.parentPhone || st.phone || '';
            var name = (cls.customStudentNames && cls.customStudentNames[stId]) || st.name || stId;
            var sc = (r.score !== null && r.score !== undefined) ? (r.score + ' ball') : 'yetarli bo‘lmagan';
            if (phone) {
              failedList.push({ phone: phone, name: name, score: sc, id: stId });
            }
          }
        });

        if (failedList.length === 0) {
          alert("Guruhda yiqilgan o‘quvchilar yo‘q yoki ularning telefon raqami kiritilmagan!");
          return;
        }

        var defaultMsg = "Hurmatli ota-ona! Farzandingiz level test imtihonidan o'ta olmadi. Sababini bilish uchun ustoz bilan bog'laning. English House o'quv markazi.";
        var confirmText = "Jami " + failedList.length + " nafar yiqilgan o‘quvchining ota-onalariga rasmiy smsapi.uz shlyuzi orqali SMS xabar yuborilsinmi?\n\n" +
          "Xabar matni (" + defaultMsg.length + " belgi, 1 SMS):\n" +
          "\"" + defaultMsg + "\"";

        if (!confirm(confirmText)) return;

        sendFailedSmsBtn.disabled = true;
        sendFailedSmsBtn.innerHTML = '⏳ SMS yuborilmoqda (3 ta shlyuz)...';

        var sendFn = (window.EA && window.EA.sendSmsApiUz) || (window.EthithAttendance && window.EthithAttendance.sendSmsApiUz);
        if (typeof sendFn !== 'function') {
          alert("SMS yuborish moduli yuklanmagan!");
          sendFailedSmsBtn.disabled = false;
          sendFailedSmsBtn.innerHTML = '📱 Yiqilganlarga SMS Yuborish';
          return;
        }

        try {
          var res = await sendFn(failedList, defaultMsg);
          if (res && res.success) {
            alert("✓ Muvaffaqiyatli! " + res.count + " nafar yiqilgan o‘quvchining ota-onasiga SMS (" + (res.gateway || 'SMS Shlyuz') + ") orqali yuborildi!");
          } else {
            alert("SMS yuborishda xatolik: " + ((res && res.error) || 'Noma‘lum xato'));
          }
        } catch(err) {
          alert("SMS yuborishda xatolik yuz berdi: " + err.message);
        }

        sendFailedSmsBtn.disabled = false;
        sendFailedSmsBtn.innerHTML = '📱 Yiqilganlarga SMS Yuborish';
      };
    }

    // Save Level Test Scores (To'plagan ballarni saqlash - NO STUDENT REMOVAL!)
    var saveScoresBtn = m.querySelector('#eeSaveLevelScoresBtn');
    if (saveScoresBtn) {
      saveScoresBtn.onclick = function() {
        saveScoresBtn.disabled = true;
        saveScoresBtn.innerHTML = '⏳ Saqlanmoqda...';

        persistLevelTestResults();

        // Sync into attendance journal level test column
        var targetDateKey = dateKey || (function() {
          if (window.EA && typeof window.EA.getJournalDates === 'function') {
            var jDates = window.EA.getJournalDates(cls, 'window');
            if (jDates && jDates.length > 0) {
              return window.EA.formatDateKey(jDates[jDates.length - 1]);
            }
          }
          return null;
        })();

        if (targetDateKey) {
          if (!cls.attendance) cls.attendance = {};
          if (!cls.attendance.records) cls.attendance.records = {};
          if (!cls.attendance.records[targetDateKey]) cls.attendance.records[targetDateKey] = {};

          (cls.students || []).forEach(function(st) {
            var stId = st.id || st.email;
            var r = cls.levelTestResults[stId];
            if (r && r.score !== null && r.score !== undefined && r.score !== '') {
              cls.attendance.records[targetDateKey][stId] = {
                status: String(r.score),
                score: String(r.score),
                passed: r.passed,
                isLevelTest: true
              };
            }
          });

          if (window.EA && typeof window.EA.persistAttendance === 'function') {
            window.EA.persistAttendance(cls);
          }
        }

        if (typeof saveStore === 'function') saveStore();
        if (window.EthithApp && typeof window.EthithApp.saveState === 'function') window.EthithApp.saveState();
        try {
          localStorage.setItem('ethith_enterprise_store', JSON.stringify(getStore()));
          localStorage.setItem('ethith_v2_state', JSON.stringify(window.EthithApp.state));
        } catch(e) {}

        if (window.EthithSync) {
          if (typeof window.EthithSync.publishLive === 'function') {
            window.EthithSync.publishLive({
              type: 'LEVEL_TEST_UPDATE',
              classId: cls.id,
              results: cls.levelTestResults,
              attendance: cls.attendance,
              ts: Date.now()
            });
          }
          if (typeof window.EthithSync.broadcastLocal === 'function' && window.S) {
            window.EthithSync.broadcastLocal(window.S.classes, window.S.exams);
          }
          if (typeof window.EthithSync.pushRemoteStore === 'function') {
            window.EthithSync.pushRemoteStore();
          }
        }

        if (window.EthithApp && typeof window.EthithApp.toast === 'function') {
          window.EthithApp.toast("✓ Level test ballari saqlandi va platformaga joylandi!");
        } else {
          alert("✓ Level test ballari saqlandi va platformaga joylandi!");
        }

        saveScoresBtn.disabled = false;
        saveScoresBtn.innerHTML = '💾 To‘plagan ballarni saqlash';

        if (window.EthithAttendance && typeof window.EthithAttendance.renderCurrentView === 'function') {
          window.EthithAttendance.renderCurrentView();
        }
      };
    }

    // Excel Export with RED for Failed & GREEN for Passed
    m.querySelector('#eeExportLevelXlsx').onclick = function() {
      var sorted = getSortedStudents();
      var stats = getStats();
      var cleanName = (cls.name || 'Guruh').replace(/[^a-zA-Z0-9_\-]/g, '_');
      var fileName = "ETHITH_Level_Test_" + cleanName + ".xls";

      var rowsHtml = '';
      sorted.forEach(function(st, idx) {
        var stId = st.id || st.email;
        var r = cls.levelTestResults[stId] || { score: null, passed: false };
        var stName = (cls.customStudentNames && cls.customStudentNames[stId]) || st.name || stId;
        var scDisp = (r.score !== null && r.score !== undefined && r.score !== '') ? r.score : '—';
        var isPassed = r.passed === true;

        var rowBg = isPassed ? '#dcfce7' : '#fee2e2';
        var textCol = isPassed ? '#15803d' : '#b91c1c';
        var statusText = isPassed ? "✓ Keyingi Levelga O‘tdi" : "✕ Yiqildi (Qoladi)";
        var badgeBg = isPassed ? '#10b981' : '#ef4444';

        rowsHtml += '<tr style="background:' + rowBg + ';color:' + textCol + ';font-size:13px;height:30px;">' +
          '<td style="text-align:center;font-weight:bold;border:1px solid #cbd5e1;">' + (idx + 1) + '</td>' +
          '<td style="font-weight:bold;padding-left:8px;border:1px solid #cbd5e1;">' + esc(stName) + '</td>' +
          '<td style="text-align:center;font-weight:bold;font-size:14px;border:1px solid #cbd5e1;">' + scDisp + '</td>' +
          '<td style="text-align:center;font-weight:bold;border:1px solid #cbd5e1;background:' + badgeBg + ';color:#ffffff;">' + statusText + '</td>' +
        '</tr>';
      });

      var excelHtml = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">' +
        '<head><meta charset="utf-8"><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Level_Test</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]></head>' +
        '<body style="font-family:Arial,sans-serif;">' +
        '<h2 style="color:#0f172a;margin-bottom:4px;">ETHITH Learning Center — 3 Oylik Level Test Natijalari</h2>' +
        '<p style="color:#64748b;font-size:13px;margin:2px 0 12px;"><b>Guruh:</b> ' + esc(cls.name) + ' | <b>O‘tish bali:</b> 70 ball | <b>O‘tganlar (Yashil):</b> ' + stats.passedCount + ' ta | <b>Yiqilganlar (Qizil):</b> ' + stats.failedCount + ' ta</p>' +
        '<table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;width:100%;font-family:Arial,sans-serif;">' +
          '<thead>' +
            '<tr style="background:#0f172a;color:#ffffff;font-size:13px;font-weight:bold;height:32px;">' +
              '<th style="width:50px;text-align:center;">№</th>' +
              '<th style="width:250px;text-align:left;padding-left:8px;">O‘quvchi F.I.SH</th>' +
              '<th style="width:120px;text-align:center;">Imtihon Bali</th>' +
              '<th style="width:180px;text-align:center;">Qaror / Natija</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody>' +
            rowsHtml +
          '</tbody>' +
        '</table>' +
        '</body></html>';

      var blob = new Blob([excelHtml], { type: 'application/vnd.ms-excel;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
    };

    // Word Export (.doc)
    m.querySelector('#eeExportLevelDoc').onclick = function() {
      var docHtml = '<html><head><meta charset="utf-8"><title>Level Test Natijalari</title></head><body style="font-family:Arial,sans-serif;">' +
        '<h2>ETHITH Learning Center — 3 Oylik Level Test Natijalari</h2>' +
        '<p><b>Guruh:</b> ' + esc(cls.name) + ' | <b>O‘tish bali:</b> 70%</p>' +
        '<table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;">' +
          '<tr style="background:#f1f5f9;"><th>#</th><th>O‘quvchi</th><th>Ball</th><th>Holat</th></tr>';
      students.forEach(function(st, idx) {
        var stId = st.id || st.email;
        var r = cls.levelTestResults[stId] || { score: null, passed: false };
        var stName = (cls.customStudentNames && cls.customStudentNames[stId]) || st.name || stId;
        docHtml += '<tr><td>' + (idx + 1) + '</td><td>' + esc(stName) + '</td><td>' + (r.score !== null ? (r.score + '%') : '—') + '</td><td>' + (r.passed ? "Keyingi Levelga o'tdi" : "Yiqildi") + '</td></tr>';
      });
      docHtml += '</table></body></html>';

      var blob = new Blob([docHtml], { type: 'application/msword;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = "ETHITH_Level_Test_" + (cls.name || 'Guruh') + ".doc";
      a.click();
      URL.revokeObjectURL(url);
    };
  };

EE.getStore = getStore;
  EE.saveStore = saveStore;

})(window);
