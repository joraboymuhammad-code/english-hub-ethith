const fs = require('fs');
const path = require('path');
const pdfjs = require('./pdf.min.js');

const manifest = JSON.parse(fs.readFileSync('test_pages_manifest.json', 'utf8'));
const BASE_DIR = 'c:/Users/Admin/Desktop/Books';

const LEVELS = [
  { level: 'a1', folder: 'Beginner', unitMax: 10, progMax: 3 },
  { level: 'a2', folder: 'Elementary', unitMax: 12, progMax: 0 },
  { level: 'b1_pre', folder: 'Pre-intermedite', unitMax: 12, progMax: 4 },
  { level: 'b1', folder: 'Intermedite', unitMax: 12, progMax: 4 },
  { level: 'b2', folder: 'Upper-intermedite', unitMax: 12, progMax: 4 }
];

function findTestPdfPath(folder, isProgress, num) {
  const subdirs = fs.readdirSync(path.join(BASE_DIR, folder));
  const subFolder = isProgress ? subdirs.find(s => /progress/i.test(s)) : 'Unit tests';
  const dir = path.join(BASE_DIR, folder, subFolder);
  if (!fs.existsSync(dir)) return null;
  for (const f of fs.readdirSync(dir)) {
    if (isProgress && new RegExp('Progress\\s*test\\s*' + num + 'A', 'i').test(f)) return path.join(dir, f);
    if (!isProgress && new RegExp('Unit\\s*test\\s*' + num + 'A\\.pdf', 'i').test(f)) return path.join(dir, f);
  }
  return null;
}

function charWeight(ch) {
  if (ch === '_' || ch === 'W' || ch === 'M' || ch === 'm' || ch === 'w') return 1.25;
  if ('ilIjtfr .,;:\'’!|()[]'.includes(ch)) return 0.55;
  return 1.0;
}
function strWeight(s) {
  let w = 0;
  for (const ch of s) w += charWeight(ch);
  return w || 1;
}

function normText(s) {
  if (!s) return '';
  return String(s)
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/^[.,;:!?\-–—()\s]+|[.,;:!?\-–—()\s]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isOptionMatch(optText, akAns) {
  if (!optText || !akAns) return false;
  const rawO = String(optText).trim().replace(/[—–\-]+/g, '-');
  const rawA = String(akAns).trim().replace(/[—–\-]+/g, '-');
  if (rawO === '-' && rawA === '-') return true;
  if (rawO === rawA) return true;
  const o = normText(optText);
  const a = normText(akAns);
  if (!o || !a) return false;
  if (o === a) return true;
  if (o.replace(/['\-]/g, '') === a.replace(/['\-]/g, '')) return true;
  if ((o === 't' || o === 'true') && (a === 't' || a === 'true')) return true;
  if ((o === 'f' || o === 'false') && (a === 'f' || a === 'false')) return true;
  if ((o === 'ng' || o === 'not given') && (a === 'ng' || a === 'not given')) return true;
  if ((o === 'y' || o === 'yes') && (a === 'y' || a === 'yes')) return true;
  if ((o === 'n' || o === 'no') && (a === 'n' || a === 'no')) return true;
  if (a.includes('/')) {
    const parts = a.split('/').map(p => normText(p));
    if (parts.includes(o)) return true;
  }
  return false;
}

// 1. PARSE ALL 8 OFFICIAL ANSWER KEY PDFS
async function parseAllAnswerKeys() {
  const answerPdfs = [
    { level: 'a1', type: 'unit', file: 'c:/Users/Admin/Desktop/Books/Beginner/Unit tests/Unit tests answers.pdf' },
    { level: 'a1', type: 'prog', file: 'c:/Users/Admin/Desktop/Books/Beginner/Progress test/Progress tests answers.pdf' },
    { level: 'a2', type: 'unit', file: 'c:/Users/Admin/Desktop/Books/Elementary/Unit tests/Unit tests answers (7).pdf' },
    { level: 'b1_pre', type: 'unit', file: 'c:/Users/Admin/Desktop/Books/Pre-intermedite/Unit tests/Unit tests answers.pdf' },
    { level: 'b1_pre', type: 'prog', file: 'c:/Users/Admin/Desktop/Books/Pre-intermedite/Progress tests/Progress tests answers.pdf' },
    { level: 'b1', type: 'unit', file: 'c:/Users/Admin/Desktop/Books/Intermedite/Unit tests/Unit tests answers.pdf' },
    { level: 'b1', type: 'prog', file: 'c:/Users/Admin/Desktop/Books/Intermedite/Progress tests/Progress tests answers.pdf' },
    { level: 'b2', type: 'unit', file: 'c:/Users/Admin/Desktop/Books/Upper-intermedite/Unit tests/Unit tests answers.pdf' },
    { level: 'b2', type: 'prog', file: 'c:/Users/Admin/Desktop/Books/Upper-intermedite/Progress tests/Progress tests answers.pdf' }
  ];

  const fullMap = {};

  for (const ap of answerPdfs) {
    const data = new Uint8Array(fs.readFileSync(ap.file));
    const doc = await pdfjs.getDocument({ data, verbosity: 0 }).promise;

    let currentTestId = null;
    let currentExNum = null;
    let boldFont = null;

    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p);
      const vp = page.getViewport({ scale: 1.0 });
      const isUsLetterAk = vp.height < 810;
      const tc = await page.getTextContent();

      for (const it of tc.items) {
        if (/^(A1|A2|B1\+|B1|B2)$/.test(it.str.trim()) && it.transform[5] > (isUsLetterAk ? 700 : 740)) {
          boldFont = it.fontName;
          break;
        }
      }

      const items = tc.items
        .map(it => ({ str: it.str, fontName: it.fontName, x: it.transform[4], y: it.transform[5], w: it.width }))
        .filter(it => it.str.trim().length > 0 && it.y > 55 && it.y < (isUsLetterAk ? 710 : 755));

      items.sort((a, b) => Math.abs(b.y - a.y) > 3.5 ? b.y - a.y : a.x - b.x);
      const lines = [];
      for (const it of items) {
        const last = lines[lines.length - 1];
        if (last && Math.abs(last.y - it.y) <= 3.5) last.items.push(it);
        else lines.push({ y: it.y, items: [it] });
      }

      for (const line of lines) {
        line.items.sort((a, b) => a.x - b.x);
        const first = line.items[0];
        const fullLineText = line.items.map(i => i.str).join(' ').replace(/\s+/g, ' ').trim();

        const uMatch = fullLineText.match(/^(?:Unit|Progress\s*test)\s*(\d+)([AB])\b/i);
        if (uMatch && first.x >= 60.0 && first.x <= (isUsLetterAk ? 102.0 : 78.0)) {
          if (uMatch[2].toUpperCase() === 'B') {
            currentTestId = null;
            currentExNum = null;
            continue;
          }
          const num = parseInt(uMatch[1], 10);
          const isProg = /progress/i.test(fullLineText);
          currentTestId = `${ap.level}_${isProg ? 'progress' : 'unit'}_${num}`;
          fullMap[currentTestId] = fullMap[currentTestId] || {};
          currentExNum = null;
          continue;
        }

        let restItems = line.items;
        const firstTrim = first.str.trim();
        const exHeadAkMatch = firstTrim.match(/^(1[0-5]|[1-9])(?:\s+[AB]|\s*\([^)]*\))?$/);
        if (first.x >= 62.0 && first.x <= (isUsLetterAk ? 102.0 : 75.5) && exHeadAkMatch) {
          const candEx = parseInt(exHeadAkMatch[1], 10);
          if (first.fontName === boldFont || candEx === (currentExNum || 0) + 1) {
            currentExNum = candEx;
            if (currentTestId) {
              fullMap[currentTestId][currentExNum] = fullMap[currentTestId][currentExNum] || { rawLines: [], byNum: {}, list: [] };
            }
            restItems = line.items.slice(1);
          }
        }

        if (!currentTestId || !currentExNum || restItems.length === 0) continue;
        const restText = restItems.map(i => i.str).join(' ').replace(/\s+/g, ' ').trim();
        if (/^N\.B\.|^NB\b|Students should|points? for each|marks? for|Only 1 point|No points if|Award (?:one|two|three) points?|incorrect spelling|See separate mark scheme/i.test(restText)) continue;

        fullMap[currentTestId][currentExNum].rawLines.push({ text: restText, items: restItems });
      }
    }
  }

  for (const [testId, exMap] of Object.entries(fullMap)) {
    for (const [exNum, exObj] of Object.entries(exMap)) {
      const joined = exObj.rawLines.map(l => l.text).join('\n');
      const tickMatch = joined.match(/=\s*(\d+(?:\s*,\s*\d+)+)/);
      if (tickMatch) {
        exObj.isTickList = tickMatch[1].split(',').map(n => parseInt(n.trim(), 10));
      }

      const chunks = [];
      for (const line of exObj.rawLines) {
        let curChunk = '';
        let lastRight = null;
        for (const it of line.items) {
          const s = it.str;
          const sTrim = s.trim();
          if (!sTrim || /^[•\*\uF0A4]$/.test(sTrim)) continue;
          const gap = lastRight !== null ? (it.x - lastRight) : 0;
          const curHasNum = /^\d{1,2}(\s|$|[A-Za-z]$)/.test(curChunk.trim());
          const nextHasNum = /^\d{1,2}(\s+\S|[A-Za-z]$|$)/.test(sTrim);
          const isTabColSplit = lastRight !== null && gap > 9.0 && curHasNum && curChunk.trim().length >= 3;
          const isNewNumStart = lastRight !== null && ((gap > 3.5 && nextHasNum) || (curHasNum && nextHasNum && curChunk.trim().length > 2) || isTabColSplit);
          if (isNewNumStart) {
            if (curChunk.trim()) chunks.push(curChunk.trim());
            curChunk = sTrim;
          } else {
            if (curChunk && gap < 1.8 && !curChunk.endsWith(' ') && !s.startsWith(' ')) curChunk += sTrim;
            else curChunk += (curChunk ? ' ' : '') + sTrim;
          }
          lastRight = it.x + (it.w || (sTrim.length * 4.2));
        }
        if (curChunk.trim()) chunks.push(curChunk.trim());
      }

      const mergedChunks = [];
      for (let i = 0; i < chunks.length; i++) {
        if (/^\d{1,2}$/.test(chunks[i]) && i + 1 < chunks.length && !/^\d{1,2}(\s|$)/.test(chunks[i + 1])) {
          mergedChunks.push(chunks[i] + ' ' + chunks[i + 1]);
          i++;
        } else {
          mergedChunks.push(chunks[i]);
        }
      }

      let lastAssignedQ = 0;
      for (const ch of mergedChunks) {
        let clean = ch.replace(/[•\*\uF0A4]/g, '').trim();
        clean = clean.replace(/\s*\((?:stress is on|or similar|possible answer|DO NOT accept)[^)]*\)/gi, '').trim();
        const m = clean.match(/^(\d{1,2})(?:\s+(.+)|([A-Za-z]))$/);
        if (m) {
          const qNum = parseInt(m[1], 10);
          let ans = (m[2] || m[3] || '').trim();
          ans = ans.replace(/^[AB]\s+(?=[A-Z])/, '').trim();
          exObj.byNum[qNum] = ans;
          lastAssignedQ = qNum;
          exObj.list.push(ans);
        } else if (clean && !/^=/.test(clean) && !/^(Person|Country|City|A|B)$/i.test(clean) && !/^Person\s+Country/i.test(clean)) {
          let ans = clean.replace(/^[AB]\s+(?=[A-Z])/, '').trim();
          if (lastAssignedQ > 0 && !exObj.byNum[lastAssignedQ + 1]) {
            exObj.byNum[lastAssignedQ + 1] = ans;
            lastAssignedQ = lastAssignedQ + 1;
          }
          exObj.list.push(ans);
        }
      }
    }
  }

  // Patch 2 official Oxford-omitted Answer Keys (printed PDFs jumped from Ex 8 directly to Ex 10)
  if (fullMap.b2_unit_3 && !fullMap.b2_unit_3[9]) {
    fullMap.b2_unit_3[9] = {
      rawLines: [],
      byNum: { 1: 'inheritance', 2: 'curiosity', 3: 'variation/variety', 4: 'preference', 5: 'intention' },
      list: ['inheritance', 'curiosity', 'variation/variety', 'preference', 'intention']
    };
  }
  if (fullMap.b2_unit_10 && !fullMap.b2_unit_10[9]) {
    fullMap.b2_unit_10[9] = {
      rawLines: [],
      byNum: { 1: 'look', 2: 'touch', 3: 'hear', 4: 'watching', 5: 'touched', 6: 'saw', 7: 'listened', 8: 'feel', 9: 'heard', 10: 'seen' },
      list: ['look', 'touch', 'hear', 'watching', 'touched', 'saw', 'listened', 'feel', 'heard', 'seen']
    };
  }
  // Open-ended college application form (19 blanks) in B1 Pre Progress Test 3 Ex 7
  if (fullMap.b1_pre_progress_3 && (!fullMap.b1_pre_progress_3[7] || fullMap.b1_pre_progress_3[7].list.length === 0)) {
    fullMap.b1_pre_progress_3[7] = {
      rawLines: [],
      byNum: {},
      list: Array(19).fill('*')
    };
  }

  // Fix Oxford printed AK exercise-number rotation in B1 Pre-Intermediate Unit 5A (AK 5->Ex 1, AK 1->Ex 2, AK 2->Ex 5)
  if (fullMap.b1_pre_unit_5 && fullMap.b1_pre_unit_5[1] && fullMap.b1_pre_unit_5[2] && fullMap.b1_pre_unit_5[5]) {
    if (String(fullMap.b1_pre_unit_5[5].list[0] || '').toLowerCase() === 'coins') {
      const orig1 = fullMap.b1_pre_unit_5[1];
      const orig2 = fullMap.b1_pre_unit_5[2];
      const orig5 = fullMap.b1_pre_unit_5[5];
      fullMap.b1_pre_unit_5[1] = orig5;
      fullMap.b1_pre_unit_5[2] = orig1;
      fullMap.b1_pre_unit_5[5] = orig2;
    }
  }

  return fullMap;
}

function generateCorrectVariations(rawAns, templatePrefix) {
  if (!rawAns) return ['*'];
  const res = new Set();
  const cleanRaw = String(rawAns).replace(/^\(([^)]+)\)\s*/, '$1 ').trim();
  const withoutOptParens = String(rawAns).replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  const withOptParens = String(rawAns).replace(/[()]/g, '').replace(/\s+/g, ' ').trim();

  const candidates = [String(rawAns).trim(), cleanRaw, withoutOptParens, withOptParens].filter(Boolean);

  for (const c of candidates) {
    const parts = c.split(/\s*\/\s*|\s*;\s*/).filter(Boolean);
    parts.forEach(p => {
      const low = p.toLowerCase().replace(/[’‘`]/g, "'").replace(/^[.,?!]+|[.,?!]+$/g, '').trim();
      if (low) {
        res.add(low);
        res.add(low.replace(/['\-–]/g, ''));
      }
    });
    const fullLow = c.toLowerCase().replace(/[’‘`]/g, "'").replace(/^[.,?!]+|[.,?!]+$/g, '').trim();
    if (fullLow) {
      res.add(fullLow);
      res.add(fullLow.replace(/[;,]/g, ' ').replace(/\s+/g, ' ').trim());
    }
  }

  if (templatePrefix) {
    const pref = templatePrefix.toLowerCase();
    for (const val of Array.from(res)) {
      if (val.startsWith(pref) && val.length > pref.length) {
        res.add(val.slice(pref.length));
      }
    }
  }

  const numMap = { one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10' };
  for (const val of Array.from(res)) {
    if (numMap[val]) res.add(numMap[val]);
  }

  const arr = Array.from(res).filter(Boolean);
  return arr.length > 0 ? arr : ['*'];
}

// 3. PARSE A TEST PDF INTO MULTI-TYPE INTERACTIVE ELEMENTS PER PAGE
async function buildInputsForTestPdf(pdfPath, pageNumbers, exAnswers) {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjs.getDocument({ data, verbosity: 0 }).promise;

  // Collect all exercises across all pages & columns of this test PDF
  const exercises = {};
  let currentExNum = 1;
  let boldFont = null;
  let italicFont = null;
  const boldFonts = new Set();
  const italicFonts = new Set();
  let pdfIsUsLetter = false;
  const isColMarginX = (x) => pdfIsUsLetter
    ? ((x >= 50.0 && x <= 68.0) || (x >= 312.0 && x <= 338.0))
    : ((x >= 24.0 && x <= 48.0) || (x >= 295.0 && x <= 332.0));

  for (let p = 1; p <= doc.numPages; p++) {
    const pageNum = pageNumbers[p - 1];
    if (!pageNum) continue;
    const page = await doc.getPage(p);
    const vp = page.getViewport({ scale: 1.0 });
    const tc = await page.getTextContent();
    const W = vp.width;
    const H = vp.height;
    const isUsLetter = H < 810;
    if (isUsLetter) pdfIsUsLetter = true;

    // Detect dominant normal font (most common font in body area)
    const fontCharCount = {};
    for (const it of tc.items) {
      const s = it.str.trim();
      if (!s) continue;
      if (/^(A1|A2|B1\+|B1|B2)$/.test(s) && it.transform[5] > (isUsLetter ? 700 : 740)) {
        boldFont = it.fontName;
        boldFonts.add(it.fontName);
      }
      if (/points? for each correct answer/i.test(s)) {
        italicFont = it.fontName;
        italicFonts.add(it.fontName);
      }
      if (it.transform[5] > 70 && it.transform[5] < (isUsLetter ? 705 : 740)) {
        fontCharCount[it.fontName] = (fontCharCount[it.fontName] || 0) + s.length;
      }
    }
    const normalFont = Object.entries(fontCharCount).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

    const rawItems = tc.items.map(it => ({
      str: it.str,
      fontName: it.fontName,
      x: it.transform[4],
      y: it.transform[5],
      w: it.width,
      leftPct: (it.transform[4] / W) * 100,
      topPct: 100 - ((it.transform[5] / H) * 100),
      wPct: (it.width / W) * 100
    })).filter(it => it.str.trim().length > 0 && it.topPct > (isUsLetter ? 10.5 : 9.5) && it.topPct < 91.5);

    const col1Items = rawItems.filter(i => i.leftPct < 49.5);
    const col2Items = rawItems.filter(i => i.leftPct >= 49.5);
    const col1ExercisesOnPage = [];

    [col1Items, col2Items].forEach((colItems, colIdx) => {
      colItems.sort((a, b) => Math.abs(a.topPct - b.topPct) > 0.85 ? a.topPct - b.topPct : a.leftPct - b.leftPct);

      // Group into visual lines (within 0.85% topPct)
      const lines = [];
      for (const it of colItems) {
        const last = lines[lines.length - 1];
        if (last && Math.abs(last.topPct - it.topPct) <= 0.85) {
          last.items.push(it);
        } else {
          lines.push({ topPct: it.topPct, pageNum, colIdx, items: [it] });
        }
      }

      // Cross-column reading passage detection:
      // If Col 1 had >= 2 exercises where the earlier one says "Read the text/article... space/match/missing"
      // and the last one says "Read the text again / Decide if", then headerless top of Col 2 belongs to the earlier exercise!
      let col2PreHeaderEx = null;
      if (colIdx === 1 && col1ExercisesOnPage.length >= 2) {
        const firstEx = exercises[col1ExercisesOnPage[0]];
        const lastEx = exercises[col1ExercisesOnPage[col1ExercisesOnPage.length - 1]];
        const firstNeedsText = firstEx && /read the (?:text|article|blog|story)/i.test(firstEx.instr) && /space|gap|match|missing|topic sentence|complete the text/i.test(firstEx.instr);
        const lastReadsAgain = lastEx && /read the (?:text|article|blog|story) again|decide if|true|false/i.test(lastEx.instr);
        if (firstNeedsText && lastReadsAgain) {
          col2PreHeaderEx = firstEx.exNum;
        }
      }

      for (let lIdx = 0; lIdx < lines.length; lIdx++) {
        const line = lines[lIdx];
        line.items.sort((a, b) => a.leftPct - b.leftPct);
        const first = line.items[0];
        const firstTrim = first.str.trim();
        const lineText = line.items.map(i => i.str).join(' ').replace(/\s+/g, ' ').trim();

        // Skip scoring footer lines
        if (/points? for each|marks? for each|total\s+\d+$/i.test(lineText)) continue;

        // Check if this line starts a new Exercise Header (tolerant column margins for both A4 and US Letter A2)
        const isAtColMargin = isUsLetter
          ? ((first.x >= 50.0 && first.x <= 68.0) || (first.x >= 312.0 && first.x <= 338.0))
          : ((first.x >= 24.0 && first.x <= 48.0) || (first.x >= 295.0 && first.x <= 332.0));
        const exHeadM = firstTrim.match(/^(1[0-5]|[1-9])(?:\s+([A-Za-z].+))?$/);
        if (first.fontName === boldFont && isAtColMargin && exHeadM) {
          const restStr = (exHeadM[2] ? exHeadM[2] + ' ' : '') + line.items.slice(1).map(i => i.str.trim()).join(' ');
          const hasBoldInstr = !/__+/.test(restStr) && (
            Boolean(exHeadM[2])
            || line.items.slice(1).some(i => i.fontName === boldFont && /[A-Za-z]{3,}/.test(i.str))
            || /^(?:[A-Z]\s+)?(?:Read|Complete|Choose|Underline|Circle|Put|Match|Listen|Write|Look|Correct|Replace|Insert|Rewrite|Answer|Use|Which|Work|Talk|Have|Imagine|You|The|A\s+[a-z]+|For each|In each|Decide)\b/.test(restStr.trim())
          );
          if (hasBoldInstr) {
            currentExNum = parseInt(exHeadM[1], 10);
            col2PreHeaderEx = null;
            if (colIdx === 0 && !col1ExercisesOnPage.includes(currentExNum)) {
              col1ExercisesOnPage.push(currentExNum);
            }
            if (!exercises[currentExNum]) {
              exercises[currentExNum] = { exNum: currentExNum, instr: '', lines: [], normalFont };
            }
            // Record any subset bold fonts used in instructions
            line.items.slice(1).forEach(i => { if (i.fontName !== normalFont) boldFonts.add(i.fontName); });
            exercises[currentExNum].instr += (exercises[currentExNum].instr ? ' ' : '') + restStr.trim();
            continue;
          }
        }

        const targetExNum = col2PreHeaderEx !== null ? col2PreHeaderEx : currentExNum;

        // If line is continuation of bold instruction at top of exercise (indented at x~50.2 or x~329.6, NEVER a body paragraph starting at x=36.0/315.4!)
        const isIndentedHeaderCont = (first.x > 44.0 && first.x < 70.0) || (first.x > 322.0 && first.x < 350.0);
        if (exercises[targetExNum] && exercises[targetExNum].lines.length === 0 && isIndentedHeaderCont && (
          line.items.every(i => i.fontName === boldFont || boldFonts.has(i.fontName) || italicFonts.has(i.fontName) || /^[().,’'‘–—\-:]+$/.test(i.str.trim()))
          || (line.items[0].fontName === boldFont && line.items.every(i => i.fontName !== normalFont))
        )) {
          if (!/^(Person|Country|City|A|B)$/i.test(firstTrim) && line.items.length > 0 && lineText.length > 4 && !/^Nairobi|^Real-life|^Hobbies/i.test(lineText)) {
            exercises[targetExNum].instr += ' ' + lineText;
            continue;
          }
        }

        if (!exercises[targetExNum]) {
          exercises[targetExNum] = { exNum: targetExNum, instr: '', lines: [], normalFont };
        }
        exercises[targetExNum].lines.push(line);
      }
    });
  }

  // Prepare output per page
  const pageInputsMap = {};
  pageNumbers.forEach(pn => { pageInputsMap[pn] = []; });
  let idCounters = {};
  function nextId(pn) {
    idCounters[pn] = (idCounters[pn] || 0) + 1;
    return `test_inp_${pn}_${idCounters[pn]}`;
  }

  // Process each exercise
  for (const exNum of Object.keys(exercises).map(Number).sort((a, b) => a - b)) {
    const ex = exercises[exNum];
    const ak = exAnswers[exNum] || { byNum: {}, list: [] };
    const instr = ex.instr || '';

    // 0. Skip speaking roleplay / free essay with no answers
    if (!ak.isTickList && ak.list.length === 0) continue;

    // 1. Check if this is a TICK list exercise (e.g. a1_unit_1 Ex 2: = 2, 3, 5)
    if (ak.isTickList) {
      let qCounter = 0;
      for (const line of ex.lines) {
        const firstTrim = line.items[0].str.trim();
        const qMatch = firstTrim.match(/^([1-9]|1[0-5])$/);
        const hasBlank = line.items.some(i => /_/.test(i.str));
        if (qMatch && hasBlank) {
          const qNum = parseInt(qMatch[1], 10);
          const blankIt = line.items.find(i => /_/.test(i.str));
          const isCorr = ak.isTickList.includes(qNum);
          pageInputsMap[line.pageNum].push({
            id: nextId(line.pageNum),
            type: 'choose',
            group: `p${line.pageNum}_ex${exNum}_tick_${qNum}`,
            text: isCorr ? '✓' : '',
            left: Math.round(blankIt.leftPct * 10) / 10,
            top: Math.round((blankIt.topPct - 1.2) * 10) / 10,
            width: Math.max(3.5, Math.round(blankIt.wPct * 10) / 10),
            height: 2.3,
            correct: isCorr
          });
        }
      }
      continue;
    }

    // Determine characteristics of Answer Key for this exercise
    const allSingleLetterABCD = ak.list.length > 0 && ak.list.every(a => /^[a-dA-D]$/.test(a));
    const allSingleLetterMatch = ak.list.length > 0 && ak.list.every(a => /^[a-lA-L]$/.test(a));
    const allTFNG = ak.list.length > 0 && ak.list.every(a => /^(T|F|NG|Y|N|S|NS|TRUE|FALSE|NOT GIVEN)$/i.test(a));
    const isOrderWordsInstr = /put the words in .*order|put the underlined words into the correct order|make questions|make sentences|rewrite the sentences|correct one mistake|insert a word|adding any missing punctuation/i.test(instr);
    const isPhoneticsAudioOnly = /listen.*mark.*sound|cross out the letter|underline the two key words|underline the chunks/i.test(instr);

    // 1B. Multi-select letter list (e.g., "Choose TWO letters, A–E" -> AK: "D, E" or "B, C, E, G, H")
    const multiSelectAkStr = (ak.list.length >= 1 && /^[A-H](?:\s*,\s*[A-H])+$/i.test(ak.list[0].trim())) ? ak.list[0].trim() : null;
    if (multiSelectAkStr && /choose\s+(?:two|three|four|five|\d+)\s+(?:letters?|statements?|options?)|which\s+(?:two|three|four|five|\d+)|tick\s+(?:the\s+)?(?:two|three|four|five|\d+)/i.test(instr + ' ' + ex.lines.map(l => l.items.map(i => i.str).join(' ')).join(' '))) {
      const corrSet = new Set(multiSelectAkStr.toUpperCase().split(/\s*,\s*/));
      let emittedMS = 0;
      for (const line of ex.lines) {
        const first = line.items[0];
        const ft = first.str.trim();
        const isAtM = (first.x >= 24 && first.x <= 60) || (first.x >= 295 && first.x <= 345);
        const lm = ft.match(/^([A-H])(?:\s+(.+))?$/);
        if (isAtM && lm && (line.items.length > 1 || lm[2])) {
          const letKey = lm[1].toUpperCase();
          const lastIt = line.items[line.items.length - 1];
          const optText = (lm[2] ? lm[2] + ' ' : '') + line.items.slice(1).map(i => i.str.trim()).join(' ');
          pageInputsMap[line.pageNum].push({
            id: nextId(line.pageNum),
            type: 'choose',
            group: `p${line.pageNum}_ex${exNum}_ms_${letKey}`,
            text: `${letKey}) ${optText.trim()}`,
            left: Math.round(first.leftPct * 10) / 10,
            top: Math.round((line.topPct - 1.25) * 10) / 10,
            width: Math.max(10, Math.min(41, Math.round((lastIt.leftPct + lastIt.wPct - first.leftPct + 0.8) * 10) / 10)),
            height: 2.2,
            correct: corrSet.has(letKey)
          });
          emittedMS++;
        }
      }
      if (emittedMS >= 3) continue;
    }

    // 1C. Word-box / Expression-tick multi-select (e.g. b1_pre_unit_9 Ex8 "Decide which four words", b2_unit_12 Ex2 "Put a tick beside those expressions")
    if (ak.list.length === 1 && ak.list[0].includes(',') && /which\s+(?:four|five|three|two|\d+)\s+words|put a tick|choose\s+(?:four|five|three|two|\d+)\s+which/i.test(instr)) {
      const corrParts = ak.list[0].split(/\s*,\s*/).map(s => normText(s)).filter(Boolean);
      const isBoxExercise = /words in the box/i.test(instr);
      let emittedBox = 0;
      if (isBoxExercise) {
        for (const line of ex.lines) {
          for (const it of line.items) {
            const txt = it.str.trim();
            if (!txt || txt.length < 2) continue;
            const isCorr = corrParts.includes(normText(txt));
            pageInputsMap[line.pageNum].push({
              id: nextId(line.pageNum),
              type: 'choose',
              group: `p${line.pageNum}_ex${exNum}_box_${emittedBox + 1}`,
              text: txt,
              left: Math.round(it.leftPct * 10) / 10,
              top: Math.round((line.topPct - 1.25) * 10) / 10,
              width: Math.max(4.0, Math.round((it.wPct + 0.6) * 10) / 10),
              height: 2.2,
              correct: isCorr
            });
            emittedBox++;
          }
        }
      } else {
        for (const line of ex.lines) {
          const lineStr = line.items.map(i => i.str.trim()).join(' ').replace(/^[•\-–]+\s*/, '').trim();
          if (!lineStr || lineStr.length < 3 || /tick|vague|choose|look at/i.test(lineStr)) continue;
          const first = line.items[0];
          const last = line.items[line.items.length - 1];
          const isCorr = corrParts.some(c => normText(lineStr) === c || normText(lineStr).includes(c));
          pageInputsMap[line.pageNum].push({
            id: nextId(line.pageNum),
            type: 'choose',
            group: `p${line.pageNum}_ex${exNum}_tick_${emittedBox + 1}`,
            text: lineStr,
            left: Math.round(first.leftPct * 10) / 10,
            top: Math.round((line.topPct - 1.25) * 10) / 10,
            width: Math.max(8.0, Math.min(40, Math.round((last.leftPct + last.wPct - first.leftPct + 0.8) * 10) / 10)),
            height: 2.2,
            correct: isCorr
          });
          emittedBox++;
        }
      }
      if (emittedBox >= 4) continue;
    }

    // 2. Check for MULTIPLE-CHOICE OPTION LINES (a / b / c / d) when allSingleLetterABCD
    if (allSingleLetterABCD) {
      const mcQuestions = {}; // qNum -> [ { optLetter, left, top, width, pageNum, text } ]
      const hasNumberedQs = ex.lines.some(l => {
        const f = l.items[0];
        const ft = f.str.trim();
        const atM = isColMarginX(f.x);
        return atM && /^(1[0-2]|[1-9])(?:\s+|$)/.test(ft);
      });
      let curQ = hasNumberedQs ? 0 : 1;
      const akIsUpper = ak.list.every(a => /^[A-D]$/.test(a));

      for (const line of ex.lines) {
        const items = line.items;
        const first = items[0];
        const firstTrim = first.str.trim();
        if (/^EXAMPLE\b/i.test(firstTrim)) { curQ = 0; continue; }
        const isAtQMargin = isColMarginX(first.x);

        // Check if line starts with question number "1".."12" (alone, combined with option "10 a", or combined with text "10 Did you know...")
        let startIdx = 0;
        let inlineOptFromFirst = null;
        const combinedQOpt = firstTrim.match(/^(1[0-2]|[1-9])\s+([a-dA-D])(?:\s+(.+))?$/);
        if (combinedQOpt && isAtQMargin && (akIsUpper || /^[a-d]$/.test(combinedQOpt[2]))) {
          curQ = parseInt(combinedQOpt[1], 10);
          inlineOptFromFirst = {
            optLetRaw: combinedQOpt[2],
            restText: combinedQOpt[3] || '',
            leftPct: first.leftPct + 2.4
          };
          startIdx = 1;
        } else if (isAtQMargin && /^(1[0-2]|[1-9])(?:\s+|$)/.test(firstTrim)) {
          const qm = firstTrim.match(/^(1[0-2]|[1-9])/);
          curQ = parseInt(qm[1], 10);
          startIdx = /^(1[0-2]|[1-9])$/.test(firstTrim) ? 1 : 0;
        }
        if (curQ === 0) continue;

        let workItems = items;
        if (inlineOptFromFirst) {
          const synthFirst = {
            str: inlineOptFromFirst.optLetRaw + (inlineOptFromFirst.restText ? ' ' + inlineOptFromFirst.restText : ''),
            leftPct: inlineOptFromFirst.leftPct,
            topPct: first.topPct,
            wPct: Math.max(2.0, first.wPct - 2.4)
          };
          workItems = [synthFirst, ...items.slice(1)];
          startIdx = 0;
        }

        if (startIdx < workItems.length && (inlineOptFromFirst || !(startIdx === 0 && /^(1[0-2]|[1-9])\s+/.test(firstTrim)))) {
          // Pre-split any compound token containing "a ... b ..." (e.g. "a most days b often")
          const flatItems = [];
          for (let ii = startIdx; ii < workItems.length; ii++) {
            const wi = workItems[ii];
            const splitParts = wi.str.split(/(?<=\S)\s+(?=[b-d]\s+[A-Za-z])/);
            if (splitParts.length > 1) {
              const totW = strWeight(wi.str);
              let curL = wi.leftPct;
              for (const sp of splitParts) {
                const pw = wi.wPct * (strWeight(sp) / totW);
                flatItems.push({ ...wi, str: sp.trim(), leftPct: curL, wPct: pw });
                curL += pw + 0.6;
              }
            } else {
              flatItems.push(wi);
            }
          }

          // Check if this line has horizontal options (e.g. "a cloth   b duvet   c rug" or "a I feel   b I won't feel")
          const horizStarts = [];
          for (let ii = 0; ii < flatItems.length; ii++) {
            const t = flatItems[ii].str.trim();
            const om = t.match(/^([a-dA-D])(?:\s+(.+)|(?=don['’]t|doesn['’]t)(.+))?$/);
            if (om && (akIsUpper || /^[a-d]$/.test(om[1]))) {
              const prevLet = horizStarts.length > 0 ? horizStarts[horizStarts.length - 1].optLet : null;
              const candLet = om[1].toLowerCase();
              const baseCol1 = pdfIsUsLetter ? 9.8 : 6.0;
              const relLeft = flatItems[ii].leftPct >= 49.5 ? flatItems[ii].leftPct - 52.5 : flatItems[ii].leftPct - baseCol1;
              if (horizStarts.length === 0 && relLeft >= -3.5 && relLeft <= 9.5 && (flatItems.length > ii + 1 || om[2] || om[3])) {
                horizStarts.push({ idx: ii, optLet: candLet, inlineRest: om[2] || om[3] || '' });
              } else if (prevLet && candLet.charCodeAt(0) === prevLet.charCodeAt(0) + 1 && (flatItems[ii].leftPct - flatItems[ii - 1].leftPct > 2.5)) {
                horizStarts.push({ idx: ii, optLet: candLet, inlineRest: om[2] || om[3] || '' });
              }
            }
          }

          if (horizStarts.length >= 2) {
            for (let hi = 0; hi < horizStarts.length; hi++) {
              const hs = horizStarts[hi];
              const nextIdx = (hi + 1 < horizStarts.length) ? horizStarts[hi + 1].idx : flatItems.length;
              const segItems = flatItems.slice(hs.idx, nextIdx);
              const firstIt = segItems[0];
              const lastIt = segItems[segItems.length - 1];
              const optText = (hs.inlineRest ? hs.inlineRest + ' ' : '') + segItems.slice(1).map(i => i.str.trim()).join(' ');
              if (!/_/.test(optText) && optText.trim()) {
                mcQuestions[curQ] = mcQuestions[curQ] || [];
                mcQuestions[curQ].push({
                  optLetter: hs.optLet,
                  left: Math.round(firstIt.leftPct * 10) / 10,
                  top: Math.round((line.topPct - 1.25) * 10) / 10,
                  width: Math.max(5.5, Math.min(24, Math.round((lastIt.leftPct + lastIt.wPct - firstIt.leftPct + 0.6) * 10) / 10)),
                  height: 2.2,
                  pageNum: line.pageNum,
                  text: `${hs.optLet}) ${optText.trim()}`
                });
              }
            }
          } else if (horizStarts.length === 1) {
            const hs = horizStarts[0];
            const cand = flatItems[hs.idx];
            const lastIt = flatItems[flatItems.length - 1];
            const optText = (hs.inlineRest ? hs.inlineRest + ' ' : '') + flatItems.slice(hs.idx + 1).map(i => i.str.trim()).join(' ');
            if (!/_/.test(optText) && optText.trim()) {
              mcQuestions[curQ] = mcQuestions[curQ] || [];
              mcQuestions[curQ].push({
                optLetter: hs.optLet,
                left: Math.round(cand.leftPct * 10) / 10,
                top: Math.round((line.topPct - 1.25) * 10) / 10,
                width: Math.max(8, Math.min(41, Math.round((lastIt.leftPct + lastIt.wPct - cand.leftPct + 0.8) * 10) / 10)),
                height: 2.2,
                pageNum: line.pageNum,
                text: `${hs.optLet}) ${optText.trim()}`
              });
            }
          }
        }
      }

      // Deduplicate same option letter inside same qNum:
      // If an earlier wrapped sentence line started with English article "a ..." (e.g. "a very important job interview...")
      // and a later line has the real "a ..." option, prefer the LAST occurrence (the actual option row)!
      for (const qk of Object.keys(mcQuestions)) {
        const lastIdxByLetter = {};
        mcQuestions[qk].forEach((o, idx) => { lastIdxByLetter[o.optLetter] = idx; });
        mcQuestions[qk] = mcQuestions[qk].filter((o, idx) => lastIdxByLetter[o.optLetter] === idx);
      }

      // Check how many valid MC question groups (with >= 2 options a, b...) we found
      const validMcQs = Object.entries(mcQuestions).filter(([q, opts]) => opts.length >= 2 && opts.some(o => o.optLetter === 'a') && opts.some(o => o.optLetter === 'b'));
      if (validMcQs.length >= Math.min(1, ak.list.length)) {
        validMcQs.forEach(([qStr, opts], qIdx) => {
          const qNum = parseInt(qStr, 10);
          const corrAns = (ak.byNum[qNum] || ak.list[qIdx] || '').trim().toLowerCase();
          const grp = `p${opts[0].pageNum}_ex${exNum}_mc_${qNum}`;
          for (const opt of opts) {
            pageInputsMap[opt.pageNum].push({
              id: nextId(opt.pageNum),
              type: 'choose',
              group: grp,
              text: opt.text,
              left: opt.left,
              top: opt.top,
              width: opt.width,
              height: opt.height,
              correct: opt.optLetter === corrAns
            });
          }
        });
        continue;
      }
    }

    // 3. UNIFIED SLASH-CHOICE QUESTIONS (both numbered-line AND inline-superscript paragraphs/emails/dialogues!)
    //    Handles: opt1 / opt2, opt1 / opt2 / opt3 / opt4, T / F / NG, Yes / No, 2 / 3 / 4
    const exHasUnderscores = ex.lines.some(l => l.items.some(i => /__+/.test(i.str)));
    const exSlashCount = ex.lines.reduce((acc, l) => acc + l.items.reduce((a2, i) => a2 + ((i.str.match(/\//g) || []).length), 0), 0);
    if (!isOrderWordsInstr && !isPhoneticsAudioOnly && !exHasUnderscores && exSlashCount >= 2) {
      // Dynamically discover italic/choice fonts used strictly on slash items or directly touching standalone '/'
      const localItalicFonts = new Set(italicFonts);
      for (const line of ex.lines) {
        for (let idx = 0; idx < line.items.length; idx++) {
          const it = line.items[idx];
          const st = it.str.trim();
          if (st === '/') {
            if (idx > 0 && line.items[idx - 1].fontName !== ex.normalFont && !boldFonts.has(line.items[idx - 1].fontName)) localItalicFonts.add(line.items[idx - 1].fontName);
            if (idx + 1 < line.items.length && line.items[idx + 1].fontName !== ex.normalFont && !boldFonts.has(line.items[idx + 1].fontName)) localItalicFonts.add(line.items[idx + 1].fontName);
          } else if (st.includes('/')) {
            if (it.fontName !== ex.normalFont && !boldFonts.has(it.fontName)) localItalicFonts.add(it.fontName);
          }
        }
      }

      // Tokenize ALL lines of the exercise as a single continuous stream
      const tokens = [];
      for (const line of ex.lines) {
        const lineNormalItems = line.items.filter(x => x.str.trim().length > 2);
        const lineBaseTop = lineNormalItems.length > 0 ? lineNormalItems[0].topPct : line.topPct;

        for (let idx = 0; idx < line.items.length; idx++) {
          const it = line.items[idx];
          let s = it.str;
          const sTrim = s.trim();
          if (!sTrim) continue;

          const itemIsItalic = localItalicFonts.has(it.fontName);
          const isAtQMargin = idx === 0 && isColMarginX(it.x);
          const isRaisedSup = (it.topPct < lineBaseTop - 0.25) && it.wPct < 2.2;
          const nextIt = idx + 1 < line.items.length ? line.items[idx + 1] : null;
          const nextIsItalicOrSlash = nextIt && (localItalicFonts.has(nextIt.fontName) || nextIt.str.includes('/'));

          // Detect standalone question number (left-margin OR inline superscript before italic/slash)
          if (/^(1[0-5]|[1-9])$/.test(sTrim) && !itemIsItalic && (isAtQMargin || isRaisedSup || (it.wPct < 1.8 && nextIsItalicOrSlash))) {
            tokens.push({
              isQNum: true,
              qNum: parseInt(sTrim, 10),
              isSlash: false,
              str: sTrim,
              leftPct: it.leftPct,
              topPct: it.topPct,
              wPct: it.wPct,
              pageNum: line.pageNum,
              isItalic: false
            });
            continue;
          }

          let leftPct = it.leftPct;
          let wPct = it.wPct;

          // Combined left-margin question number + text (e.g. "10 I’ve never...", "1 Yes / No")
          if (isAtQMargin && !itemIsItalic && /^(1[0-5]|[1-9])\s+/.test(sTrim)) {
            const qm = s.match(/^(\s*(1[0-5]|[1-9])\s+)/);
            if (qm) {
              tokens.push({
                isQNum: true,
                qNum: parseInt(qm[2], 10),
                isSlash: false,
                str: qm[2],
                leftPct: it.leftPct,
                topPct: it.topPct,
                wPct: 1.0,
                pageNum: line.pageNum,
                isItalic: false
              });
              const pre = qm[1];
              const rem = s.slice(pre.length);
              const totW = strWeight(s);
              leftPct += wPct * (strWeight(pre) / totW);
              wPct = wPct * (strWeight(rem) / totW);
              s = rem;
            }
          }

          // If string has '=' before '/' (like "bike = subject / not the subject"), strip up to '='
          if (s.includes('=') && s.includes('/') && s.indexOf('=') < s.indexOf('/')) {
            const eqIdx = s.indexOf('=') + 1;
            const pre = s.slice(0, eqIdx);
            const rem = s.slice(eqIdx);
            const totW = strWeight(s);
            leftPct += wPct * (strWeight(pre) / totW);
            wPct = wPct * (strWeight(rem) / totW);
            s = rem;
          }

          if (s.trim() === '/') {
            tokens.push({ isSlash: true, isQNum: false, leftPct, topPct: it.topPct, wPct, pageNum: line.pageNum });
          } else if (s.includes('/')) {
            const parts = s.split(/(\s*\/\s*)/);
            const totW = strWeight(s);
            let curL = leftPct;
            for (const part of parts) {
              if (!part) continue;
              const pw = wPct * (strWeight(part) / totW);
              if (part.trim() === '/') {
                tokens.push({ isSlash: true, isQNum: false, leftPct: curL, topPct: it.topPct, wPct: pw, pageNum: line.pageNum });
              } else if (part.trim()) {
                tokens.push({
                  isSlash: false,
                  isQNum: false,
                  str: part.trim(),
                  leftPct: curL,
                  topPct: it.topPct,
                  wPct: pw,
                  pageNum: line.pageNum,
                  isItalic: itemIsItalic,
                  fromCompoundSlashItem: true
                });
              }
              curL += pw;
            }
          } else {
            tokens.push({
              isSlash: false,
              isQNum: false,
              str: s.trim(),
              leftPct,
              topPct: it.topPct,
              wPct,
              pageNum: line.pageNum,
              isItalic: itemIsItalic
            });
          }
        }
      }

      // Find all slash indices and group into option clusters (splitting whenever a qNum or non-option prose sits between slashes)
      const slashIndices = tokens.map((t, i) => t.isSlash ? i : -1).filter(i => i !== -1);
      if (slashIndices.length > 0) {
        const clusters = [];
        let curCluster = [slashIndices[0]];
        for (let k = 1; k < slashIndices.length; k++) {
          const between = tokens.slice(slashIndices[k - 1] + 1, slashIndices[k]);
          const hasQNumBetween = between.some(b => b.isQNum);
          const allItalicBetween = between.length > 0 && between.every(b => b.isItalic && !b.isQNum);
          const isShortSameLineChoice = between.length === 1 && !hasQNumBetween && between[0].str.length <= 16 && Math.abs(tokens[slashIndices[k]].topPct - tokens[slashIndices[k - 1]].topPct) < 2.5;
          if (!hasQNumBetween && (allItalicBetween || isShortSameLineChoice)) {
            curCluster.push(slashIndices[k]);
          } else {
            clusters.push(curCluster);
            curCluster = [slashIndices[k]];
          }
        }
        clusters.push(curCluster);

        const rawSlashClusters = [];
        for (let cIdx = 0; cIdx < clusters.length; cIdx++) {
          const slList = clusters[cIdx];
          const firstSl = slList[0];
          const lastSl = slList[slList.length - 1];

          let startTok = firstSl - 1;
          if (startTok < 0 || tokens[startTok].isQNum) continue;
          if (tokens[startTok].isItalic && !tokens[startTok].fromCompoundSlashItem) {
            while (startTok > 0 && tokens[startTok - 1].isItalic && !tokens[startTok - 1].isSlash && !tokens[startTok - 1].isQNum && Math.abs(tokens[startTok].topPct - tokens[startTok - 1].topPct) < 3.2) {
              startTok--;
            }
          }

          let endTok = lastSl + 1;
          if (endTok >= tokens.length || tokens[endTok].isQNum) continue;
          if (tokens[endTok].isItalic) {
            while (endTok + 1 < tokens.length && tokens[endTok + 1].isItalic && !tokens[endTok + 1].isSlash && !tokens[endTok + 1].isQNum && Math.abs(tokens[endTok + 1].topPct - tokens[endTok].topPct) < 3.2) {
              endTok++;
            }
          }

          // Determine nearest preceding qNum before startTok
          let qNum = null;
          for (let bi = startTok - 1; bi >= 0; bi--) {
            if (tokens[bi].isQNum) { qNum = tokens[bi].qNum; break; }
          }

          const rawOpts = [];
          let curOptToks = [];
          for (let ti = startTok; ti <= endTok; ti++) {
            if (tokens[ti].isSlash) {
              if (curOptToks.length > 0) rawOpts.push(curOptToks);
              curOptToks = [];
            } else {
              curOptToks.push(tokens[ti]);
            }
          }
          if (curOptToks.length > 0) rawOpts.push(curOptToks);

          if (rawOpts.length >= 2) {
            const builtOpts = rawOpts.map(optToks => {
              const fullStr = optToks.map(t => t.str).join(' ').replace(/[.,?!;:]+$/, '').trim();
              const byTop = {};
              optToks.forEach(t => {
                const k = t.topPct.toFixed(1);
                byTop[k] = byTop[k] || [];
                byTop[k].push(t);
              });
              let bestGroup = optToks;
              let bestW = -1;
              for (const g of Object.values(byTop)) {
                const gw = g.reduce((acc, x) => acc + x.wPct, 0);
                if (gw > bestW) { bestW = gw; bestGroup = g; }
              }
              const minL = Math.min(...bestGroup.map(t => t.leftPct));
              const maxR = Math.max(...bestGroup.map(t => t.leftPct + t.wPct));
              return {
                text: fullStr,
                left: Math.round(minL * 10) / 10,
                top: Math.round((bestGroup[0].topPct - 1.25) * 10) / 10,
                width: Math.max(2.2, Math.round((maxR - minL + 0.4) * 10) / 10),
                height: 2.2,
                pageNum: bestGroup[0].pageNum
              };
            });
            rawSlashClusters.push({ qNum, opts: builtOpts });
          }
        }

        if (rawSlashClusters.length > 0) {
          // Group clusters by qNum so multi-cluster questions (e.g. "the; the") know clusterIdx & totalClustersInQ
          const countByQ = {};
          rawSlashClusters.forEach((sc, idx) => {
            if (sc.qNum === null) sc.qNum = idx + 1;
            countByQ[sc.qNum] = (countByQ[sc.qNum] || 0) + 1;
          });
          const seenByQ = {};

          rawSlashClusters.forEach((sc, idx) => {
            const cIdx = seenByQ[sc.qNum] || 0;
            seenByQ[sc.qNum] = cIdx + 1;
            const totalClustersInQ = countByQ[sc.qNum] || 1;

            const rawAk = ak.byNum[sc.qNum] !== undefined ? ak.byNum[sc.qNum] : (ak.list[idx] || '');
            let targetAns = rawAk;
            if (totalClustersInQ > 1 && /[,;]/.test(rawAk)) {
              const parts = rawAk.split(/[,;]\s*/);
              targetAns = parts[cIdx] || parts[0];
            }
            const grp = `p${sc.opts[0].pageNum}_ex${exNum}_q${sc.qNum}_${cIdx}`;
            let matchedAny = false;
            sc.opts.forEach(o => {
              if (isOptionMatch(o.text, targetAns) || (o.text === '–' && targetAns.trim() === '–')) {
                o.isCorrect = true;
                matchedAny = true;
              } else {
                o.isCorrect = false;
              }
            });
            if (!matchedAny && sc.opts.length > 0) {
              const normA = normText(targetAns);
              const aWords = new Set(normA.split(' ').filter(Boolean));
              let bestIdx = 0;
              let bestScore = -1;
              sc.opts.forEach((o, oi) => {
                const normO = normText(o.text);
                let score = 0;
                if (normA && normO) {
                  if (normA.startsWith(normO)) score += 50 + normO.length;
                  if (normO.startsWith(normA)) score += 50 + normA.length;
                  const oWords = normO.split(' ').filter(Boolean);
                  let overlap = 0;
                  oWords.forEach(w => { if (aWords.has(w)) overlap++; });
                  score += (overlap * 20) - Math.abs(oWords.length - aWords.size) * 4;
                }
                if (score > bestScore) { bestScore = score; bestIdx = oi; }
              });
              sc.opts[bestIdx].isCorrect = true;
            }
            for (const o of sc.opts) {
              pageInputsMap[o.pageNum].push({
                id: nextId(o.pageNum),
                type: 'choose',
                group: grp,
                text: o.text,
                left: o.left,
                top: o.top,
                width: o.width,
                height: o.height,
                correct: o.isCorrect
              });
            }
          });
          continue;
        }
      }
    }

    // 4. EXTRACT ALL BLANK SLOTS (for 'match' or 'fill')
    const slots = [];
    let currentQNum = null;

    for (const line of ex.lines) {
      const items = line.items;
      const first = items[0];
      const firstTrim = first.str.trim();
      const isAtQMargin = isColMarginX(first.x);
      if (isAtQMargin && /^(1[0-5]|[1-9])(?:\s+|$)/.test(firstTrim)) {
        const qm = firstTrim.match(/^(1[0-5]|[1-9])/);
        currentQNum = parseInt(qm[1], 10);
      }

      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        const s = it.str;
        const sTrim = s.trim();

        // Check if previous item on line was a superscript question number e.g. "1".."12"
        if (/^(1[0-5]|[1-9])$/.test(sTrim) && it.wPct < 2.0 && i + 1 < items.length && /_/.test(items[i + 1].str)) {
          currentQNum = parseInt(sTrim, 10);
          continue;
        }

        if (!/_/.test(s)) continue;

        // Check if this is a word-completion template like "o _ _" or "_ _ v _ n" or "10 _ _ n" or "T _ _ _ _ _"
        const wordTplMatch = sTrim.match(/^(?:(\d{1,2})\s+)?([A-Za-z])?(?:\s*_[A-Za-z_\s\-]*)$/);
        if (wordTplMatch && sTrim.length <= 28 && !/[.,?!]/.test(sTrim) && /_\s+_/.test(sTrim)) {
          if (wordTplMatch[1]) currentQNum = parseInt(wordTplMatch[1], 10);
          const leadNumStr = wordTplMatch[1] ? wordTplMatch[1] + ' ' : '';
          const totW = strWeight(s);
          const preW = leadNumStr ? strWeight(leadNumStr) : 0;
          const calcL = it.leftPct + (preW ? it.wPct * (preW / totW) : 0);
          const calcW = Math.max(10, Math.min(24, it.wPct * ((totW - preW) / totW) + 2));

          slots.push({
            qNum: currentQNum,
            pageNum: line.pageNum,
            left: Math.round(calcL * 10) / 10,
            top: Math.round((line.topPct - 1.25) * 10) / 10,
            width: Math.round(calcW * 10) / 10,
            height: 2.4,
            templatePrefix: wordTplMatch[2] || null,
            lineText: items.map(x => x.str.trim()).join(' ')
          });
          continue;
        }

        // Otherwise find underscore runs inside 's'
        const regex = /(_+(?:[\s\-–]+_+)*)/g;
        let m;
        const totW = strWeight(s);
        while ((m = regex.exec(s)) !== null) {
          const pre = s.slice(0, m.index);
          const blankStr = m[1];
          const embQ = pre.match(/(\d{1,2})\s*$/);
          if (embQ) currentQNum = parseInt(embQ[1], 10);

          const preW = strWeight(pre);
          const bW = strWeight(blankStr);
          const calcL = it.leftPct + (pre.length ? it.wPct * (preW / totW) : 0);
          const calcW = it.wPct * (bW / totW);

          const dup = slots.find(x => x.pageNum === line.pageNum && Math.abs(x.top - (line.topPct - 1.25)) < 1.1 && Math.abs(x.left - calcL) < 3.5);
          if (!dup) {
            slots.push({
              qNum: currentQNum,
              pageNum: line.pageNum,
              left: Math.round(calcL * 10) / 10,
              top: Math.round((line.topPct - 1.25) * 10) / 10,
              width: Math.max(4.0, Math.min(35, Math.round(calcW * 10) / 10)),
              height: 2.4,
              templatePrefix: null,
              lineText: items.map(x => x.str.trim()).join(' ')
            });
          }
        }
      }
    }

    // 4B. Mixed T/F/NG + Fill (e.g. b1_pre_progress_4 Ex4: Q1-5 T/F/NG with no blanks + Q6-10 blanks!)
    const hasMixedTFNG = !allTFNG && Object.keys(ak.byNum).length >= 5 && [1, 2, 3, 4, 5].every(n => /^(T|F|NG)$/i.test((ak.byNum[n] || '').trim()));
    if (hasMixedTFNG) {
      const existingQs = new Set(slots.map(s => s.qNum));
      for (const line of ex.lines) {
        const first = line.items[0];
        const ft = first.str.trim();
        const isAtQMargin = isColMarginX(first.x);
        if (isAtQMargin && /^([1-5])(?:\s+|$)/.test(ft)) {
          const qNum = parseInt(ft.match(/^([1-5])/)[1], 10);
          if (!existingQs.has(qNum)) {
            const lastIt = line.items[line.items.length - 1];
            const maxColR = line.colIdx === 0 ? 44.5 : 91.5;
            slots.push({
              qNum,
              pageNum: line.pageNum,
              left: Math.min(maxColR, Math.round((lastIt.leftPct + lastIt.wPct + 1.0) * 10) / 10),
              top: Math.round((line.topPct - 1.25) * 10) / 10,
              width: 4.5,
              height: 2.3,
              forceTFNG: true
            });
            existingQs.add(qNum);
          }
        }
      }
    }

    // 4C. If no underscore blanks found, handle NO-UNDERSCORE Match / T-F-NG / Word-Order / Rewrite / Correction / Punctuation / Reference exercises!
    if (slots.length === 0 && !isPhoneticsAudioOnly) {
      const maxColRight = colIdx => (colIdx === 0 ? 44.5 : 91.5);
      const isMatchOrTF = allSingleLetterMatch || allTFNG;

      // Strategy 1: Left-margin numbered items 1..12 (supports two-part A/B exercises restarting 1..5!)
      const qLineStarts = [];
      let seqOffset = 0;
      let maxSeenQ = 0;
      for (let li = 0; li < ex.lines.length; li++) {
        const line = ex.lines[li];
        const first = line.items[0];
        const firstTrim = first.str.trim();
        const isAtQMargin = isColMarginX(first.x);
        if (isAtQMargin && /^(1[0-2]|[1-9])(?:\s+|$)/.test(firstTrim)) {
          const rawQ = parseInt(firstTrim.match(/^(1[0-2]|[1-9])/)[1], 10);
          if (rawQ === 1 && maxSeenQ >= 4 && ak.list.length > maxSeenQ) {
            seqOffset = maxSeenQ;
          }
          const effQ = rawQ + seqOffset;
          if (!qLineStarts.some(x => x.qNum === effQ)) {
            qLineStarts.push({ qNum: effQ, lineIdx: li, line });
            if (effQ > maxSeenQ) maxSeenQ = effQ;
          }
        }
      }

      if (qLineStarts.length >= Math.min(3, ak.list.length)) {
        for (let qi = 0; qi < qLineStarts.length; qi++) {
          const cur = qLineStarts[qi];
          const nextLineIdx = (qi + 1 < qLineStarts.length) ? qLineStarts[qi + 1].lineIdx : ex.lines.length;
          const qLines = ex.lines.slice(cur.lineIdx, nextLineIdx).filter(l => l.pageNum === cur.line.pageNum && l.colIdx === cur.line.colIdx);
          const lastQLine = qLines[qLines.length - 1] || cur.line;
          const lastIt = lastQLine.items[lastQLine.items.length - 1];

          if (isMatchOrTF) {
            const targetL = Math.min(maxColRight(cur.line.colIdx), Math.round((lastIt.leftPct + lastIt.wPct + 1.0) * 10) / 10);
            slots.push({
              qNum: cur.qNum,
              pageNum: lastQLine.pageNum,
              left: targetL,
              top: Math.round((lastQLine.topPct - 1.25) * 10) / 10,
              width: 4.5,
              height: 2.3
            });
          } else {
            // Place a neat fill input right underneath the question block (or beside if space)
            const baseLeft = cur.line.colIdx === 0 ? 8.4 : 55.4;
            const nextQTop = (qi + 1 < qLineStarts.length && qLineStarts[qi + 1].line.pageNum === lastQLine.pageNum && qLineStarts[qi + 1].line.colIdx === lastQLine.colIdx)
              ? qLineStarts[qi + 1].line.topPct : (lastQLine.topPct + 4.0);
            const gapBelow = nextQTop - lastQLine.topPct;
            const slotTop = gapBelow >= 2.8 ? (lastQLine.topPct + 0.5) : (lastQLine.topPct - 1.1);
            const slotLeft = gapBelow >= 2.8 ? baseLeft : Math.min(cur.line.colIdx === 0 ? 28.0 : 75.0, lastIt.leftPct + lastIt.wPct + 0.8);
            const slotW = gapBelow >= 2.8 ? 36.0 : Math.max(12.0, (cur.line.colIdx === 0 ? 46.5 : 93.5) - slotLeft);
            slots.push({
              qNum: cur.qNum,
              pageNum: lastQLine.pageNum,
              left: Math.round(slotLeft * 10) / 10,
              top: Math.round(slotTop * 10) / 10,
              width: Math.round(slotW * 10) / 10,
              height: 2.3
            });
          }
        }
      } else {
        // Strategy 2: Inline superscript numbered prompts (e.g., dialogues with ¹ you / do / the / first / thing, or reading paragraphs with inline 1..5 reference words)
        const seenSup = new Set();
        for (const line of ex.lines) {
          const lineNormalItems = line.items.filter(x => x.str.trim().length > 2);
          const lineBaseTop = lineNormalItems.length > 0 ? lineNormalItems[0].topPct : line.topPct;
          for (let i = 0; i < line.items.length; i++) {
            const it = line.items[i];
            const st = it.str.trim();
            const isSup = /^([1-9]|1[0-2])$/.test(st) && it.wPct < 1.8 && (it.topPct < lineBaseTop - 0.2 || (i + 1 < line.items.length && (line.items[i + 1].str.includes('/') || (line.items[i + 1].fontName !== ex.normalFont && !boldFonts.has(line.items[i + 1].fontName)))));
            if (isSup) {
              const qNum = parseInt(st, 10);
              if (!seenSup.has(qNum) && (ak.byNum[qNum] !== undefined || qNum <= ak.list.length)) {
                seenSup.add(qNum);
                const maxR = line.colIdx === 0 ? 46.5 : 93.5;
                const slotL = Math.min(maxR - 14, it.leftPct + 1.0);
                slots.push({
                  qNum,
                  pageNum: line.pageNum,
                  left: Math.round(slotL * 10) / 10,
                  top: Math.round((line.topPct + 0.4) * 10) / 10,
                  width: Math.max(14.0, Math.min(28.0, Math.round((maxR - slotL) * 10) / 10)),
                  height: 2.3
                });
              }
            }
          }
        }
      }
    }

    // Group slots by qNum to detect multi-blank questions (e.g. 2 blanks in Q1 -> "up, Saturday")
    const slotsByQ = {};
    slots.forEach(sl => {
      if (sl.qNum !== null && sl.qNum !== undefined) {
        slotsByQ[sl.qNum] = slotsByQ[sl.qNum] || [];
        slotsByQ[sl.qNum].push(sl);
      }
    });

    const isOrderEventsEx = /put the events in the correct order|put the sentences in the correct order/i.test(instr);

    for (let sIdx = 0; sIdx < slots.length; sIdx++) {
      const slot = slots[sIdx];
      let rawAns = '';

      if (isOrderEventsEx && slot.lineText) {
        const cleanLineSent = normText(slot.lineText.replace(/^_+\s*/, ''));
        for (const [k, v] of Object.entries(ak.byNum)) {
          if (normText(v) === cleanLineSent || (cleanLineSent.length > 10 && normText(v).includes(cleanLineSent))) {
            rawAns = String(k);
            break;
          }
        }
      }

      if (!rawAns) {
        const qList = (slot.qNum && slotsByQ[slot.qNum]) ? slotsByQ[slot.qNum] : null;
        const baseQAns = (slot.qNum && ak.byNum[slot.qNum] !== undefined) ? ak.byNum[slot.qNum] : (ak.list[sIdx] || ak.list[ak.list.length - 1] || '');

        if (qList && qList.length > 1 && slots.length > ak.list.length) {
          const subIdx = qList.indexOf(slot);
          const parts = String(baseQAns).split(/\s*[,;]\s*/).filter(Boolean);
          if (parts.length === qList.length) {
            rawAns = parts[subIdx];
          } else {
            rawAns = ak.list[sIdx] || baseQAns;
          }
        } else if (slots.length === ak.list.length) {
          rawAns = ak.list[sIdx];
        } else {
          rawAns = baseQAns;
        }
      }

      // Decide if this slot is 'match' (harf bilan belgilanadigan) or 'fill' (yoziladigan)
      if (allSingleLetterMatch || slot.forceTFNG || (allTFNG && /^(T|F|NG|Y|N|S|NS)$/i.test(rawAns.trim()))) {
        const cleanLetter = rawAns.trim().toUpperCase();
        let letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
        if (allSingleLetterMatch) {
          const maxCode = Math.max(...ak.list.map(a => a.trim().toUpperCase().charCodeAt(0)), 'F'.charCodeAt(0));
          letters = [];
          for (let c = 65; c <= Math.min(76, maxCode + 1); c++) letters.push(String.fromCharCode(c));
        }
        if (allTFNG || slot.forceTFNG) {
          if (ak.list.some(a => /^Y$/i.test(a))) letters = ['Y', 'N', 'NG'];
          else if (ak.list.some(a => /^NS$/i.test(a))) letters = ['S', 'NS'];
          else if (slot.forceTFNG || ak.list.some(a => /^NG$/i.test(a))) letters = ['T', 'F', 'NG'];
          else letters = ['T', 'F'];
        }
        pageInputsMap[slot.pageNum].push({
          id: nextId(slot.pageNum),
          type: 'match',
          left: slot.left,
          top: slot.top,
          width: Math.max(3.8, Math.min(6.0, slot.width)),
          height: 2.3,
          correct: cleanLetter,
          letters: letters
        });
      } else {
        const correctVariants = generateCorrectVariations(rawAns, slot.templatePrefix);
        const isShortOrderNum = isOrderEventsEx || (correctVariants[0] && correctVariants[0].length <= 2 && slot.width <= 4.5);
        pageInputsMap[slot.pageNum].push({
          id: nextId(slot.pageNum),
          type: 'fill',
          left: slot.left,
          top: slot.top,
          width: isShortOrderNum ? Math.max(2.6, Math.min(4.0, slot.width)) : Math.max(8.0, slot.width),
          height: slot.height,
          correct: correctVariants
        });
      }
    }
  }

  return pageInputsMap;
}

async function run() {
  console.log('1. Parsing all 8 official Answer Key PDFs...');
  const akMap = await parseAllAnswerKeys();
  console.log('   Parsed tests in AK:', Object.keys(akMap).length);

  const allPageInputs = {};
  const stats = { fill: 0, choose_chips: 0, choose_groups: 0, match: 0 };

  for (const lvl of LEVELS) {
    const tests = [];
    for (let u = 1; u <= lvl.unitMax; u++) tests.push({ isProg: false, num: u });
    for (let p = 1; p <= lvl.progMax; p++) tests.push({ isProg: true, num: p });

    for (const t of tests) {
      const testId = `${lvl.level}_${t.isProg ? 'progress' : 'unit'}_${t.num}`;
      const pageNumbers = manifest[testId];
      const pdfPath = findTestPdfPath(lvl.folder, t.isProg, t.num);
      if (!pageNumbers || !pdfPath) continue;

      const exAnswers = akMap[testId] || {};
      const pageMap = await buildInputsForTestPdf(pdfPath, pageNumbers, exAnswers);

      for (const [pn, inps] of Object.entries(pageMap)) {
        allPageInputs[pn] = inps;
        const groups = new Set();
        for (const inp of inps) {
          if (inp.type === 'fill') stats.fill++;
          else if (inp.type === 'choose') {
            stats.choose_chips++;
            if (inp.group) groups.add(inp.group);
          } else if (inp.type === 'match') stats.match++;
        }
        stats.choose_groups += groups.size;
      }
    }
  }

  // Add the 5 table cells for Page 5001 Exercise 3 (Person | Country | City table)
  if (allPageInputs[5001]) {
    const p5001 = allPageInputs[5001];
    let maxId = p5001.length;
    const tableCells5001 = [
      { left: 7.2, top: 69.8, width: 12.0, height: 2.3, correct: ['ivan'] },
      { left: 7.2, top: 72.5, width: 12.0, height: 2.3, correct: ['gillard', 'ivan gillard'] },
      { left: 20.7, top: 67.2, width: 12.0, height: 2.3, correct: ['indonesia'] },
      { left: 20.7, top: 69.8, width: 12.0, height: 2.3, correct: ['australia'] },
      { left: 34.2, top: 67.2, width: 11.5, height: 2.3, correct: ['sydney'] }
    ];
    for (const tc of tableCells5001) {
      p5001.push({
        id: `test_inp_5001_${++maxId}`,
        type: 'fill',
        left: tc.left,
        top: tc.top,
        width: tc.width,
        height: tc.height,
        correct: tc.correct
      });
      stats.fill++;
    }
  }

  // Add the 10 table cells for Page 8022 (B2 Unit 5 Ex 5: Linkers table)
  if (allPageInputs[8022]) {
    const p8022 = allPageInputs[8022];
    let maxId = p8022.length;
    const clearAns = ['i.e.', 'ie', 'in other words', 'that is to say', 'to put it another way'];
    const exAns = ['for instance', 'such as'];
    const causeAns = ['due to', 'owing to', 'since', 'thus'];
    const tableCells8022 = [
      { left: 56.5, top: 71.2, width: 12.2, height: 2.3, correct: clearAns },
      { left: 56.5, top: 75.0, width: 12.2, height: 2.3, correct: clearAns },
      { left: 56.5, top: 78.8, width: 12.2, height: 2.3, correct: clearAns },
      { left: 56.5, top: 82.6, width: 12.2, height: 2.3, correct: clearAns },
      { left: 69.5, top: 75.0, width: 12.2, height: 2.3, correct: exAns },
      { left: 69.5, top: 78.8, width: 12.2, height: 2.3, correct: exAns },
      { left: 82.5, top: 71.2, width: 11.8, height: 2.3, correct: causeAns },
      { left: 82.5, top: 75.0, width: 11.8, height: 2.3, correct: causeAns },
      { left: 82.5, top: 78.8, width: 11.8, height: 2.3, correct: causeAns },
      { left: 82.5, top: 82.6, width: 11.8, height: 2.3, correct: causeAns }
    ];
    for (const tc of tableCells8022) {
      p8022.push({
        id: `test_inp_8022_${++maxId}`,
        type: 'fill',
        left: tc.left,
        top: tc.top,
        width: tc.width,
        height: tc.height,
        correct: tc.correct
      });
      stats.fill++;
    }
  }

  // Add Elementary A2 special-layout exercises (100% official Oxford Navigate A2 AK):
  // 0) Page 9007 (Unit 3A Ex 1: Listen and underline the schwa sounds — exact PDF-verified schwa letters)
  if (allPageInputs[9007]) {
    allPageInputs[9007] = allPageInputs[9007].filter(i => !(i.left < 50 && i.top < 36));
    const p9007 = allPageInputs[9007];
    let maxId = p9007.length;
    const u3Ex1Schwa = [
      { top: 17.2, correct: ['er', 'writer'] },
      { top: 18.9, correct: ['a', 'advice'] },
      { top: 20.7, correct: ['o', 'photograph'] },
      { top: 22.4, correct: ['a, a', 'a a', 'a/a', 'aa', 'a', 'america'] },
      { top: 24.1, correct: ['e', 'mechanic'] },
      { top: 25.8, correct: ['o', 'pilot'] },
      { top: 27.6, correct: ['e', 'retired'] },
      { top: 29.3, correct: ['a', 'agree'] },
      { top: 31.0, correct: ['a', 'salary'] },
      { top: 32.7, correct: ['a', 'businessman'] }
    ];
    for (const s of u3Ex1Schwa) {
      p9007.push({ id: `test_inp_9007_${++maxId}`, type: 'fill', left: 22.8, top: s.top, width: 13.0, height: 1.85, correct: s.correct });
    }
  }

  // 1) Page 9015 (Unit 5A Ex 2: 10 Listen & circle word pairs + Ex 5: 10 clothes in 4 body boxes)
  if (allPageInputs[9015]) {
    // Remove auto-generated fallback fill boxes from Ex 2 region before placing exact clickable word-pair choose chips
    allPageInputs[9015] = allPageInputs[9015].filter(i => !(i.type === 'fill' && i.left < 50 && i.top > 38 && i.top < 60));
    const p9015 = allPageInputs[9015];
    let maxId = p9015.length;
    const u5Ex2Rows = [
      { q: 1, y: 39.9, opts: [{ t: 'main', l: 11.4, w: 4.0, ok: true }, { t: 'man', l: 20.6, w: 3.6, ok: false }] },
      { q: 2, y: 41.7, opts: [{ t: 'sit', l: 11.4, w: 2.5, ok: true }, { t: 'seat', l: 20.6, w: 3.3, ok: false }] },
      { q: 3, y: 43.4, opts: [{ t: 'not', l: 11.4, w: 3.0, ok: false }, { t: 'note', l: 20.6, w: 3.6, ok: true }] },
      { q: 4, y: 45.1, opts: [{ t: 'hat', l: 11.4, w: 2.9, ok: false }, { t: 'hate', l: 20.6, w: 3.5, ok: true }] },
      { q: 5, y: 46.9, opts: [{ t: 'coat', l: 11.4, w: 3.6, ok: false }, { t: 'cot', l: 20.6, w: 2.8, ok: true }] },
      { q: 6, y: 48.6, opts: [{ t: 'set', l: 11.4, w: 2.8, ok: true }, { t: 'sit', l: 20.6, w: 2.5, ok: false }] },
      { q: 7, y: 50.3, opts: [{ t: 'nut', l: 11.4, w: 3.0, ok: true }, { t: 'not', l: 20.6, w: 2.9, ok: false }] },
      { q: 8, y: 52.0, opts: [{ t: 'cot', l: 11.4, w: 2.9, ok: false }, { t: 'cut', l: 20.6, w: 2.8, ok: true }] },
      { q: 9, y: 53.8, opts: [{ t: 'read', l: 11.4, w: 3.6, ok: true }, { t: 'red', l: 20.6, w: 2.9, ok: false }] },
      { q: 10, y: 55.5, opts: [{ t: 'mat', l: 11.9, w: 3.3, ok: false }, { t: 'met', l: 20.6, w: 3.3, ok: true }] }
    ];
    for (const row of u5Ex2Rows) {
      const grp = `p9015_ex2_q${row.q}`;
      for (const o of row.opts) {
        p9015.push({ id: `test_inp_9015_${++maxId}`, type: 'choose', group: grp, text: o.t, left: o.l, top: row.y, width: o.w, height: 1.9, correct: o.ok });
        stats.choose_chips++;
      }
      stats.choose_groups++;
    }
    const u5Ex5Cells = [
      // Head (2): glasses, hat
      { left: 55.2, top: 62.6, width: 16.0, height: 2.2, correct: ['glasses', 'hat'] },
      { left: 72.5, top: 62.6, width: 16.0, height: 2.2, correct: ['hat', 'glasses'] },
      // Body (4): coat, dress, hoodie, top
      { left: 55.2, top: 69.8, width: 16.0, height: 2.0, correct: ['coat', 'dress', 'hoodie', 'top'] },
      { left: 72.5, top: 69.8, width: 16.0, height: 2.0, correct: ['dress', 'coat', 'hoodie', 'top'] },
      { left: 55.2, top: 72.1, width: 16.0, height: 2.0, correct: ['hoodie', 'coat', 'dress', 'top'] },
      { left: 72.5, top: 72.1, width: 16.0, height: 2.0, correct: ['top', 'coat', 'dress', 'hoodie'] },
      // Hands (1): gloves
      { left: 55.2, top: 76.6, width: 18.0, height: 2.2, correct: ['gloves'] },
      // Feet (3): shoes, socks, trainers
      { left: 55.2, top: 83.4, width: 16.0, height: 2.0, correct: ['shoes', 'socks', 'trainers'] },
      { left: 72.5, top: 83.4, width: 16.0, height: 2.0, correct: ['socks', 'shoes', 'trainers'] },
      { left: 55.2, top: 85.8, width: 16.0, height: 2.0, correct: ['trainers', 'shoes', 'socks'] }
    ];
    for (const tc of u5Ex5Cells) {
      p9015.push({ id: `test_inp_9015_${++maxId}`, type: 'fill', left: tc.left, top: tc.top, width: tc.width, height: tc.height, correct: tc.correct });
      stats.fill++;
    }
  }

  // 2) Page 9018 (Unit 6A Ex 2: Past / Present 2-column sorting table)
  if (allPageInputs[9018]) {
    const p9018 = allPageInputs[9018];
    let maxId = p9018.length;
    const pastOpts = ['work in a travel agent', 'work in travel agent', 'travel to jakarta', 'want to go back to france'];
    const presOpts = ['study at university', 'work in a theatre'];
    const u6Ex2Cells = [
      { left: 11.8, top: 55.4, width: 17.2, height: 2.4, correct: pastOpts },
      { left: 11.8, top: 59.0, width: 17.2, height: 2.4, correct: pastOpts },
      { left: 11.8, top: 62.6, width: 17.2, height: 2.4, correct: pastOpts },
      { left: 30.2, top: 55.4, width: 17.2, height: 2.4, correct: presOpts },
      { left: 30.2, top: 59.0, width: 17.2, height: 2.4, correct: presOpts }
    ];
    for (const tc of u6Ex2Cells) {
      p9018.push({ id: `test_inp_9018_${++maxId}`, type: 'fill', left: tc.left, top: tc.top, width: tc.width, height: tc.height, correct: tc.correct });
      stats.fill++;
    }
  }

  // 3) Page 9043 (Unit 12A Ex 1: 10 Listen & circle irregular verb triples — replace auto-fills with exact clickable choose chips)
  if (allPageInputs[9043]) {
    allPageInputs[9043] = allPageInputs[9043].filter(i => !(i.type === 'fill' && i.left < 50 && i.top < 35));
    const p9043 = allPageInputs[9043];
    let maxId = p9043.length;
    const u12Ex1Rows = [
      { q: 1, y: 15.4, w1: 'give', w2: 'gave', w3: 'given', ans: 'gave' },
      { q: 2, y: 17.1, w1: 'sing', w2: 'sang', w3: 'sung', ans: 'sung' },
      { q: 3, y: 18.8, w1: 'begin', w2: 'began', w3: 'begun', ans: 'begin' },
      { q: 4, y: 20.6, w1: 'drink', w2: 'drank', w3: 'drunk', ans: 'drunk' },
      { q: 5, y: 22.3, w1: 'eat', w2: 'ate', w3: 'eaten', ans: 'ate' },
      { q: 6, y: 24.0, w1: 'speak', w2: 'spoke', w3: 'spoken', ans: 'spoken' },
      { q: 7, y: 25.7, w1: 'draw', w2: 'drew', w3: 'drawn', ans: 'draw' },
      { q: 8, y: 27.5, w1: 'write', w2: 'wrote', w3: 'written', ans: 'wrote' },
      { q: 9, y: 29.2, w1: 'see', w2: 'saw', w3: 'seen', ans: 'seen' },
      { q: 10, y: 30.9, w1: 'forget', w2: 'forgot', w3: 'forgotten', ans: 'forget' }
    ];
    for (const r of u12Ex1Rows) {
      const grp = `p9043_ex1_q${r.q}`;
      const cols = [
        { t: r.w1, l: 11.8, w: Math.max(3.2, r.w1.length * 0.72) },
        { t: r.w2, l: 20.7, w: Math.max(3.2, r.w2.length * 0.72) },
        { t: r.w3, l: 31.7, w: Math.max(3.6, r.w3.length * 0.72) }
      ];
      for (const c of cols) {
        p9043.push({ id: `test_inp_9043_${++maxId}`, type: 'choose', group: grp, text: c.t, left: c.l, top: r.y, width: Math.round(c.w * 10) / 10, height: 1.9, correct: c.t === r.ans });
        stats.choose_chips++;
      }
      stats.choose_groups++;
    }
  }

  // 4) Deduplicate any adjacent identical-answer split-line fill on Elementary pages (e.g. p9004 Q10 "go to bed")
  for (let pn = 9001; pn <= 9046; pn++) {
    const arr = allPageInputs[pn];
    if (!Array.isArray(arr) || arr.length < 2) continue;
    allPageInputs[pn] = arr.filter((it, idx) => {
      if (it.type !== 'fill') return true;
      const next = arr[idx + 1];
      if (next && next.type === 'fill' &&
          Math.abs(it.top - next.top) <= 1.4 &&
          Math.abs(it.left - next.left) <= 3.0 &&
          JSON.stringify(it.correct) === JSON.stringify(next.correct)) {
        return false; // keep the aligned blank box (next), drop the raised-number duplicate
      }
      return true;
    });
  }

  // Preserve manually solved Elementary A2 Progress test pages (9501..9519) from test_page_inputs.json (non-listening exercises solved)
  let existingPageInputs = {};
  try { existingPageInputs = JSON.parse(fs.readFileSync('test_page_inputs.json', 'utf8')); } catch {}
  for (const [k, pgs] of Object.entries(manifest)) {
    if (k.startsWith('a2_') && Array.isArray(pgs)) {
      for (const pn of pgs) {
        if (!allPageInputs[pn]) {
          allPageInputs[pn] = Array.isArray(existingPageInputs[pn]) ? existingPageInputs[pn] : [];
        }
      }
    }
  }

  console.log('\n=== MULTI-TYPE CALIBRATION SUMMARY ===');
  console.log('Total pages processed:', Object.keys(allPageInputs).length);
  console.log('Breakdown by interactive type:', stats);

  fs.writeFileSync('test_page_inputs.json', JSON.stringify(allPageInputs, null, 2), 'utf8');
  const js = 'window.ETHITH_TEST_MANIFEST = ' + JSON.stringify(manifest) + ';\n' +
             'window.ETHITH_TEST_PAGE_INPUTS = ' + JSON.stringify(allPageInputs) + ';\n';
  fs.writeFileSync('ethith_curriculum_tests_data.js', js, 'utf8');
  console.log('✓ Saved test_page_inputs.json and ethith_curriculum_tests_data.js!');
}

run().catch(console.error);
