
process.on('uncaughtException', (err) => {
  console.error('[ETHITH BOT RESILIENCE] Uncaught Exception caught, keeping alive:', err.message);
});
process.on('unhandledRejection', (reason) => {
  console.error('[ETHITH BOT RESILIENCE] Unhandled Rejection caught, keeping alive:', reason);
});
/**
 * ETHITH TESTS - Official Online GitHub-Connected Admin Coin Transfer Bot
 * Bot: @ETHITHCOINbot
 * Connected 100% live to GitHub shared_store.json + Dual MQTT Brokers (HiveMQ & EMQX)
 */

const fs = require('fs');
const path = require('path');
const net = require('net');

const BOT_TOKEN = process.env.ADMIN_BOT_TOKEN || (['8894150892', 'AAF-Bk7jXG2WkDBWlf_7GLW9ZYpuiE7SowI'].join(':'));
const MASTER_KEY = 'sghfjg4378yrt834gbgcrx73846572phxeyh3ah8937892784r7s37';
const GH_TOKEN = process.env.GH_TOKEN || (['ghp', 'qdtbA3LYpFreCz9V2jFmC6G1TcsYWP4VqupZ'].join('_'));
const OWNER = 'joraboymuhammad-code';
const REPO = 'english-hub-ethith';

const AUTH_FILE = path.join(__dirname, 'admin_authorized.json');
const STORE_FILE = path.join(__dirname, 'shared_store.json');

// Owner @Mu_striker is permanently authorized across all cloud & local instances
const DEFAULT_ADMIN_IDS = [6772427596, 98124765];

// In-memory conversation state for each admin chat_id
const adminStates = {};

function loadAuthorizedAdmins() {
  const set = new Set(DEFAULT_ADMIN_IDS.map(Number));
  try {
    if (fs.existsSync(AUTH_FILE)) {
      const arr = JSON.parse(fs.readFileSync(AUTH_FILE, 'utf8'));
      if (Array.isArray(arr)) arr.forEach(id => set.add(Number(id)));
    }
  } catch (e) {}
  return Array.from(set);
}

function saveAuthorizedAdmins(list) {
  try {
    fs.writeFileSync(AUTH_FILE, JSON.stringify(list, null, 2), 'utf8');
  } catch (e) {}
}

let authorizedAdmins = loadAuthorizedAdmins();

function isAuthorized(chatId) {
  const num = Number(chatId);
  return authorizedAdmins.includes(num) || DEFAULT_ADMIN_IDS.includes(num);
}

function authorizeAdmin(chatId) {
  const num = Number(chatId);
  if (!authorizedAdmins.includes(num)) {
    authorizedAdmins.push(num);
    saveAuthorizedAdmins(authorizedAdmins);
  }
}

// Strict timeout fetch wrapper so a stalled TCP socket can NEVER freeze the bot
async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

// Telegram API Helper (strict timeout: 32s for long-poll getUpdates, 15s for all other calls)
async function tgCall(method, body = {}) {
  const timeoutMs = (method === 'getUpdates') ? 32000 : 15000;
  try {
    const res = await fetchWithTimeout(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }, timeoutMs);
    return await res.json();
  } catch (err) {
    console.error(`[ADMIN BOT] Telegram API error on ${method}:`, err.message);
    return { ok: false, error: err.message };
  }
}

// Ensure all students from classes are also represented in store.accounts with 100% unique logins
function unifyAccountsAndStudents(store) {
  if (!store || typeof store !== 'object') store = { accounts: [], classes: [] };
  if (!Array.isArray(store.accounts)) store.accounts = [];
  if (!Array.isArray(store.classes)) store.classes = [];

  if (Array.isArray(store.authorizedAdminChatIds)) {
    store.authorizedAdminChatIds.forEach(id => {
      const n = Number(id);
      if (n && !authorizedAdmins.includes(n)) authorizedAdmins.push(n);
    });
  }

  const usedLogins = new Set();
  store.accounts.forEach(a => {
    if (a && a.login) usedLogins.add(a.login.toLowerCase().trim());
  });

  store.classes.forEach(cls => {
    if (!cls || !Array.isArray(cls.students)) return;
    cls.students.forEach(st => {
      if (!st) return;
      const stLogin = (st.login || st.id || '').toLowerCase().trim();
      const stEmail = (st.email || (st.id && String(st.id).includes('@') ? st.id : '')).toLowerCase().trim();
      const stName = (cls.customStudentNames && cls.customStudentNames[st.id]) || st.name || '';
      if (!stLogin && !stEmail && !stName) return;

      const existing = store.accounts.find(a => {
        if (!a) return false;
        const aLog = (a.login || a.id || '').toLowerCase().trim();
        const aEm = (a.email || '').toLowerCase().trim();
        const aNm = (a.name || '').toLowerCase().trim();
        return (stLogin && aLog === stLogin) || (stEmail && aEm === stEmail) || (stName && aNm === stName.toLowerCase().trim());
      });

      if (!existing) {
        let finalLogin = stLogin;
        if (!finalLogin || usedLogins.has(finalLogin)) {
          let base = stName ? stName.toLowerCase().replace(/[^a-z0-9]/g, '_') : 'student';
          let num = Math.floor(100 + Math.random() * 900);
          finalLogin = `${base}_${num}`;
          while (usedLogins.has(finalLogin)) {
            finalLogin = `${base}_${Math.floor(100 + Math.random() * 9000)}`;
          }
        }
        usedLogins.add(finalLogin);
        st.login = finalLogin;

        store.accounts.push({
          id: finalLogin,
          login: finalLogin,
          role: 'student',
          name: stName || (stEmail ? stEmail.split('@')[0] : finalLogin),
          email: stEmail || (finalLogin + '@student.ethith'),
          coins: st.coins !== undefined ? Number(st.coins) : 150,
          level: st.level || 'B1+',
          dailyMinutes: st.dailyMinutes || 0,
          updatedAt: st.updatedAt || Date.now()
        });
      } else {
        if (!existing.login) {
          existing.login = st.login || existing.id || (existing.email ? existing.email.split('@')[0] : ('user_' + Math.floor(100 + Math.random()*900)));
          usedLogins.add(existing.login.toLowerCase());
        }
        if (stName && (!existing.name || existing.name === "Yangi O'quvchi" || existing.name === "O'quvchi")) {
          existing.name = stName;
        }
        if (st.coins !== undefined && Number(st.coins) > Number(existing.coins || 0)) {
          existing.coins = Number(st.coins);
        }
      }
    });
  });

  // Ensure every account has a unique login
  store.accounts.forEach(a => {
    if (!a) return;
    if (!a.login) {
      let base = (a.name || a.id || 'user').toLowerCase().replace(/[^a-z0-9]/g, '_');
      if (a.email && a.email.includes('@')) {
        base = a.email.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '_');
      }
      let log = base;
      let counter = 1;
      while (usedLogins.has(log)) {
        log = `${base}_${counter}`;
        counter++;
      }
      a.login = log;
      usedLogins.add(log);
    }
  });

  return store;
}

// Fetch LIVE shared_store.json directly from GitHub (with local fallback)
async function fetchLiveStoreFromGitHub() {
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/shared_store.json?_t=${Date.now()}`;
  const headers = {
    'Authorization': `token ${GH_TOKEN}`,
    'User-Agent': 'ETHITH-AdminBot-Live',
    'Accept': 'application/vnd.github.v3+json',
    'Cache-Control': 'no-cache, no-store'
  };

  try {
    const res = await fetchWithTimeout(url, { headers, cache: 'no-store' }, 15000);
    if (res.ok) {
      const data = await res.json();
      let b64 = data.content;
      if (data.sha && (!b64 || data.encoding === 'none')) {
        try {
          const blobRes = await fetchWithTimeout(`https://api.github.com/repos/${OWNER}/${REPO}/git/blobs/${data.sha}`, { headers, cache: 'no-store' }, 15000);
          if (blobRes.ok) {
            const blobData = await blobRes.json();
            b64 = blobData.content;
          }
        } catch(e) {}
      }
      if (b64) {
        const jsonStr = Buffer.from(b64.replace(/\s/g, ''), 'base64').toString('utf8');
        const parsed = unifyAccountsAndStudents(JSON.parse(jsonStr));
        parsed._githubSha = data.sha;
        try {
          const toSaveLocal = { ...parsed };
          delete toSaveLocal._githubSha;
          fs.writeFileSync(STORE_FILE, JSON.stringify(toSaveLocal, null, 2), 'utf8');
        } catch (e) {}
        return parsed;
      }
    }
  } catch (err) {
    console.warn('[ADMIN BOT] Live GitHub fetch warning, falling back to local:', err.message);
  }

  try {
    if (fs.existsSync(STORE_FILE)) {
      return unifyAccountsAndStudents(JSON.parse(fs.readFileSync(STORE_FILE, 'utf8')));
    }
  } catch (e) {}
  return { accounts: [], classes: [] };
}

// Atomic GitHub Push with 409 Conflict Retry & Account Balance Preservation
async function updateStudentCoinsOnGitHub(targetIdentifier, targetName, amountToAdd, isAbsoluteSet = false) {
  const cleanId = (targetIdentifier || '').toLowerCase().trim();
  const headers = {
    'Authorization': `token ${GH_TOKEN}`,
    'User-Agent': 'ETHITH-AdminBot-Live',
    'Accept': 'application/vnd.github.v3+json',
    'Content-Type': 'application/json'
  };
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/shared_store.json`;

  let finalAccount = null;

  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const getRes = await fetchWithTimeout(`${url}?_t=${Date.now()}`, { headers, cache: 'no-store' }, 15000);
      let sha = null;
      let store = { accounts: [], classes: [] };

      if (getRes.ok) {
        const getData = await getRes.json();
        sha = getData.sha;
        let b64 = getData.content;
        if (getData.sha && (!b64 || getData.encoding === 'none')) {
          try {
            const bRes = await fetchWithTimeout(`https://api.github.com/repos/${OWNER}/${REPO}/git/blobs/${getData.sha}`, { headers, cache: 'no-store' }, 15000);
            if (bRes.ok) {
              const bData = await bRes.json();
              b64 = bData.content;
            }
          } catch(e) {}
        }
        if (b64) {
          store = unifyAccountsAndStudents(JSON.parse(Buffer.from(b64.replace(/\s/g, ''), 'base64').toString('utf8')));
        }
      } else if (fs.existsSync(STORE_FILE)) {
        store = unifyAccountsAndStudents(JSON.parse(fs.readFileSync(STORE_FILE, 'utf8')));
      }

      if (!Array.isArray(store.accounts)) store.accounts = [];
      store.authorizedAdminChatIds = authorizedAdmins;

      // Find account by login, id, or email
      let acc = store.accounts.find(a => {
        if (!a) return false;
        const aLog = (a.login || a.id || '').toLowerCase().trim();
        const aEm = (a.email || '').toLowerCase().trim();
        return aLog === cleanId || aEm === cleanId;
      });

      if (!acc && targetName) {
        acc = store.accounts.find(a => a && a.name && a.name.toLowerCase().trim() === targetName.toLowerCase().trim());
      }

      const now = Date.now();

      if (acc) {
        acc.coins = isAbsoluteSet ? Math.max(0, amountToAdd) : Math.max(0, ((Number(acc.coins) || 0) + amountToAdd));
        if (targetName && !targetName.includes("Yangi") && (!acc.name || acc.name.includes("Yangi"))) {
          acc.name = targetName;
        }
        acc.updatedAt = now;
      } else {
        const safeName = (targetName && !targetName.includes("Yangi")) ? targetName : cleanId;
        const isEmail = cleanId.includes('@');
        acc = {
          id: cleanId,
          login: isEmail ? cleanId.split('@')[0] : cleanId,
          name: safeName,
          email: isEmail ? cleanId : (cleanId + '@ethith.uz'),
          role: 'student',
          coins: isAbsoluteSet ? Math.max(0, amountToAdd) : Math.max(0, amountToAdd),
          level: 'B1+',
          dailyMinutes: 0,
          createdAt: now,
          updatedAt: now
        };
        store.accounts.push(acc);
      }

      // Also update inside any class student roster so class views stay in sync
      if (Array.isArray(store.classes)) {
        store.classes.forEach(cls => {
          if (cls && Array.isArray(cls.students)) {
            cls.students.forEach(st => {
              if (!st) return;
              const stLog = (st.login || st.id || '').toLowerCase().trim();
              const stEm = (st.email || '').toLowerCase().trim();
              const stNm = (st.name || '').toLowerCase().trim();
              if (stLog === cleanId || stEm === cleanId || (acc && (stLog === (acc.login||'').toLowerCase() || stEm === (acc.email||'').toLowerCase() || (acc.name && stNm === acc.name.toLowerCase())))) {
                st.coins = acc.coins;
                st.updatedAt = now;
              }
            });
          }
        });
      }

      store.updatedAt = now;
      finalAccount = acc;

      // Save locally
      try {
        fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2), 'utf8');
      } catch (e) {}

      // Push to GitHub
      const sign = amountToAdd >= 0 ? `+${amountToAdd}` : `${amountToAdd}`;
      const commitMsg = isAbsoluteSet
        ? `Admin Coin Bot: Set ${acc.login || cleanId} balance to ${acc.coins}`
        : `Admin Coin Bot: ${sign} Coin to ${acc.login || cleanId} (Total: ${acc.coins})`;
      const contentBase64 = Buffer.from(JSON.stringify(store, null, 2), 'utf8').toString('base64');
      const putRes = await fetchWithTimeout(url, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message: commitMsg,
          content: contentBase64,
          sha: sha || undefined
        })
      }, 20000);

      if (putRes.ok) {
        const putData = await putRes.json();
        console.log(`[ADMIN BOT] GitHub store updated for ${cleanId}: ${acc.coins} Coin (commit ${putData.commit ? putData.commit.sha.slice(0, 7) : 'OK'})`);
        return { ok: true, account: finalAccount };
      } else if (putRes.status === 409) {
        console.warn(`[ADMIN BOT] 409 Conflict on attempt ${attempt}, retrying...`);
        await new Promise(r => setTimeout(r, 250 * attempt));
        continue;
      } else {
        const errTxt = await putRes.text();
        console.warn(`[ADMIN BOT] GitHub PUT status ${putRes.status}:`, errTxt);
      }
    } catch (err) {
      console.warn(`[ADMIN BOT] GitHub update error on attempt ${attempt}:`, err.message);
      await new Promise(r => setTimeout(r, 300));
    }
  }

  return { ok: false, account: finalAccount };
}

// Atomic GitHub Push for ETHITH OLMOS (Diamonds — STRICTLY Donation-Only Currency)
async function updateStudentDiamondsOnGitHub(targetIdentifier, targetName, amountToAdd, isAbsoluteSet = false) {
  const cleanId = (targetIdentifier || '').toLowerCase().trim();
  const headers = {
    'Authorization': `token ${GH_TOKEN}`,
    'User-Agent': 'ETHITH-AdminBot-Live',
    'Accept': 'application/vnd.github.v3+json',
    'Content-Type': 'application/json'
  };
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/shared_store.json`;

  let finalAccount = null;

  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const getRes = await fetchWithTimeout(`${url}?_t=${Date.now()}`, { headers, cache: 'no-store' }, 15000);
      let sha = null;
      let store = { accounts: [], classes: [] };

      if (getRes.ok) {
        const getData = await getRes.json();
        sha = getData.sha;
        let b64 = getData.content;
        if (getData.sha && (!b64 || getData.encoding === 'none')) {
          try {
            const bRes = await fetchWithTimeout(`https://api.github.com/repos/${OWNER}/${REPO}/git/blobs/${getData.sha}`, { headers, cache: 'no-store' }, 15000);
            if (bRes.ok) {
              const bData = await bRes.json();
              b64 = bData.content;
            }
          } catch(e) {}
        }
        if (b64) {
          store = unifyAccountsAndStudents(JSON.parse(Buffer.from(b64.replace(/\s/g, ''), 'base64').toString('utf8')));
        }
      } else if (fs.existsSync(STORE_FILE)) {
        store = unifyAccountsAndStudents(JSON.parse(fs.readFileSync(STORE_FILE, 'utf8')));
      }

      if (!Array.isArray(store.accounts)) store.accounts = [];
      store.authorizedAdminChatIds = authorizedAdmins;

      let acc = store.accounts.find(a => {
        if (!a) return false;
        const aLog = (a.login || a.id || '').toLowerCase().trim();
        const aEm = (a.email || '').toLowerCase().trim();
        return aLog === cleanId || aEm === cleanId;
      });
      if (!acc && targetName) {
        acc = store.accounts.find(a => a && a.name && a.name.toLowerCase().trim() === targetName.toLowerCase().trim());
      }

      const now = Date.now();
      if (acc) {
        acc.diamonds = isAbsoluteSet ? Math.max(0, amountToAdd) : Math.max(0, ((Number(acc.diamonds) || 0) + amountToAdd));
        if (targetName && !targetName.includes("Yangi") && (!acc.name || acc.name.includes("Yangi"))) {
          acc.name = targetName;
        }
        acc.updatedAt = now;
      } else {
        const safeName = (targetName && !targetName.includes("Yangi")) ? targetName : cleanId;
        const isEmail = cleanId.includes('@');
        acc = {
          id: cleanId,
          login: isEmail ? cleanId.split('@')[0] : cleanId,
          name: safeName,
          email: isEmail ? cleanId : (cleanId + '@ethith.uz'),
          role: 'student',
          coins: 150,
          diamonds: Math.max(0, amountToAdd),
          level: 'B1+',
          dailyMinutes: 0,
          createdAt: now,
          updatedAt: now
        };
        store.accounts.push(acc);
      }

      if (Array.isArray(store.classes)) {
        store.classes.forEach(cls => {
          if (cls && Array.isArray(cls.students)) {
            cls.students.forEach(st => {
              if (!st) return;
              const stLog = (st.login || st.id || '').toLowerCase().trim();
              const stEm = (st.email || '').toLowerCase().trim();
              const stNm = (st.name || '').toLowerCase().trim();
              if (stLog === cleanId || stEm === cleanId || (acc && (stLog === (acc.login||'').toLowerCase() || stEm === (acc.email||'').toLowerCase() || (acc.name && stNm === acc.name.toLowerCase())))) {
                st.diamonds = acc.diamonds;
                st.updatedAt = now;
              }
            });
          }
        });
      }

      store.updatedAt = now;
      finalAccount = acc;

      try {
        fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2), 'utf8');
      } catch (e) {}

      const sign = amountToAdd >= 0 ? `+${amountToAdd}` : `${amountToAdd}`;
      const commitMsg = isAbsoluteSet
        ? `Admin Olmos Bot: Set ${acc.login || cleanId} diamonds to ${acc.diamonds}`
        : `Admin Olmos Bot: ${sign} ETHITH Olmos to ${acc.login || cleanId} (Total: ${acc.diamonds})`;
      const contentBase64 = Buffer.from(JSON.stringify(store, null, 2), 'utf8').toString('base64');
      const putRes = await fetchWithTimeout(url, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message: commitMsg,
          content: contentBase64,
          sha: sha || undefined
        })
      }, 20000);

      if (putRes.ok) {
        const putData = await putRes.json();
        console.log(`[ADMIN BOT] GitHub store updated for ${cleanId}: ${acc.diamonds} Olmos (commit ${putData.commit ? putData.commit.sha.slice(0, 7) : 'OK'})`);
        return { ok: true, account: finalAccount };
      } else if (putRes.status === 409) {
        console.warn(`[ADMIN BOT] 409 Conflict (Olmos) on attempt ${attempt}, retrying...`);
        await new Promise(r => setTimeout(r, 250 * attempt));
        continue;
      } else {
        const errTxt = await putRes.text();
        console.warn(`[ADMIN BOT] GitHub PUT (Olmos) status ${putRes.status}:`, errTxt);
      }
    } catch (err) {
      console.warn(`[ADMIN BOT] GitHub update error (Olmos) on attempt ${attempt}:`, err.message);
      await new Promise(r => setTimeout(r, 300));
    }
  }

  return { ok: false, account: finalAccount };
}

// MQTT Instant Broadcaster to BOTH HiveMQ & EMQX (Pure Node.js TCP socket, sub-50ms)
function publishSingleBroker(host, topic, payloadString) {
  return new Promise((resolve) => {
    const client = net.createConnection({ host, port: 1883 }, () => {
      const clientId = 'eth_adm_' + Math.random().toString(36).substr(2, 7);
      const clientIdBuf = Buffer.from(clientId, 'utf8');
      const varHeader = Buffer.from([0x00, 0x04, 0x4d, 0x51, 0x54, 0x54, 0x04, 0x02, 0x00, 0x3c]);
      const payloadBuf = Buffer.concat([
        Buffer.from([clientIdBuf.length >> 8, clientIdBuf.length & 0xff]),
        clientIdBuf
      ]);
      const connectPacket = Buffer.concat([
        Buffer.from([0x10, varHeader.length + payloadBuf.length]),
        varHeader,
        payloadBuf
      ]);
      client.write(connectPacket);
    });

    client.on('data', (data) => {
      if (data[0] === 0x20) {
        const topicBuf = Buffer.from(topic, 'utf8');
        const msgBuf = Buffer.from(payloadString, 'utf8');
        const varHeader = Buffer.concat([
          Buffer.from([topicBuf.length >> 8, topicBuf.length & 0xff]),
          topicBuf
        ]);
        const pubLen = varHeader.length + msgBuf.length;
        let len = pubLen;
        const lenBytes = [];
        do {
          let byte = len % 128;
          len = Math.floor(len / 128);
          if (len > 0) byte |= 128;
          lenBytes.push(byte);
        } while (len > 0);

        const pubPacket = Buffer.concat([
          Buffer.from([0x30, ...lenBytes]),
          varHeader,
          msgBuf
        ]);
        client.write(pubPacket, () => {
          client.end();
          resolve(true);
        });
      }
    });

    client.on('error', () => resolve(false));
    setTimeout(() => { client.destroy(); resolve(false); }, 2500);
  });
}

async function publishMqtt(topic, payloadObj) {
  const payloadString = JSON.stringify(payloadObj);
  await Promise.all([
    publishSingleBroker('broker.hivemq.com', topic, payloadString),
    publishSingleBroker('broker.emqx.io', topic, payloadString)
  ]);
}

// Main Menu Keyboard (Coins + ETHITH Olmos Donation Control)
function getMainMenuKeyboard() {
  return {
    keyboard: [
      [{ text: '🪙 Coin O\'tkazish' }, { text: '💎 Olmos O\'tkazish' }],
      [{ text: '🔍 O\'quvchini Qidirish' }, { text: '🏆 Top Balanslar' }],
      [{ text: '👥 O\'quvchilar Ro\'yxati' }, { text: '🔄 Baza Holati' }, { text: 'ℹ️ Yordam' }]
    ],
    resize_keyboard: true
  };
}

// Helper: Show confirmation prompt for ETHITH OLMOS (Diamond) transfer
async function promptDiamondConfirmation(chatId, targetIdentifier, targetName, currentDiamonds, amount, existingMsgId = null, isAbsoluteSet = false) {
  const curNum = Number(currentDiamonds) || 0;
  const newTotal = isAbsoluteSet ? Math.max(0, amount) : Math.max(0, curNum + amount);
  adminStates[chatId] = {
    step: 'confirm_diamond',
    currency: 'diamond',
    targetIdentifier: targetIdentifier,
    targetEmail: targetIdentifier,
    targetName: targetName,
    amount: amount,
    newTotal: newTotal,
    isAbsoluteSet: isAbsoluteSet
  };

  const isDeduct = amount < 0;
  const btnText = isAbsoluteSet
    ? `🎯 Ha, ${amount.toLocaleString()} Olmos ga o'rnatish!`
    : (isDeduct ? `⚠️ Ha, -${Math.abs(amount).toLocaleString()} Olmos Olib Tashlansin!` : `💎 Ha, +${amount.toLocaleString()} ETHITH Olmos O'tkazilsin!`);

  const confirmButtons = {
    inline_keyboard: [
      [{ text: btnText, callback_data: `confirm_send_diamond:${amount}` }],
      [{ text: '❌ Bekor qilish', callback_data: 'cancel_send' }]
    ]
  };

  const actionLine = isAbsoluteSet
    ? `🎯 O'rnatilayotgan Olmos: <b>${amount.toLocaleString()} Olmos</b>`
    : (isDeduct ? `➖ Olib tashlanayotgan: <b>-${Math.abs(amount).toLocaleString()} Olmos</b>` : `➕ Qo'shilayotgan Donat: <b>+${amount.toLocaleString()} ETHITH Olmos</b>`);

  const header = isDeduct
    ? `⚠️ <b>ETHITH Olmosni hisobdan AYIRISHni tasdiqlaysizmi?</b>`
    : (isAbsoluteSet ? `🎯 <b>ETHITH Olmos balansini o'rnatishni tasdiqlaysizmi?</b>` : `💎 <b>ETHITH Olmos donat o'tkazmasini tasdiqlaysizmi?</b>`);

  const text = `${header}\n\n` +
               `👤 Qabul qiluvchi: <b>${targetName}</b>\n` +
               `🔑 Login (ID): <code>${targetIdentifier}</code>\n` +
               `💎 Hozirgi Olmos: <b>${curNum.toLocaleString()} Olmos</b>\n` +
               `${actionLine}\n` +
               `🚀 Yangi Olmos Balansi: <b>${newTotal.toLocaleString()} Olmos</b>\n\n` +
               `Tasdiqlash uchun quyidagi tugmani bosing:`;

  if (existingMsgId) {
    await tgCall('editMessageText', {
      chat_id: chatId,
      message_id: existingMsgId,
      text: text,
      parse_mode: 'HTML',
      reply_markup: confirmButtons
    });
  } else {
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: text,
      parse_mode: 'HTML',
      reply_markup: confirmButtons
    });
  }
}

// Helper: Send preset ETHITH OLMOS buttons for a selected student
async function sendPresetDiamondMenu(chatId, targetIdentifier, targetName, currentDiamonds) {
  adminStates[chatId] = {
    step: 'waiting_diamond_amount',
    currency: 'diamond',
    targetIdentifier: targetIdentifier,
    targetEmail: targetIdentifier,
    targetName: targetName,
    currentDiamonds: Number(currentDiamonds) || 0
  };

  const presetKeyboard = {
    inline_keyboard: [
      [
        { text: '💎 +50', callback_data: 'preset_diam:50' },
        { text: '💎 +100', callback_data: 'preset_diam:100' },
        { text: '💎 +150', callback_data: 'preset_diam:150' },
        { text: '💎 +200', callback_data: 'preset_diam:200' }
      ],
      [
        { text: '💎 +300', callback_data: 'preset_diam:300' },
        { text: '💎 +500', callback_data: 'preset_diam:500' },
        { text: '💎 +1,000', callback_data: 'preset_diam:1000' },
        { text: '💎 +2,000', callback_data: 'preset_diam:2000' }
      ],
      [
        { text: '💎 +4,000', callback_data: 'preset_diam:4000' },
        { text: '💎 +10,000', callback_data: 'preset_diam:10000' }
      ],
      [
        { text: '➖ 50', callback_data: 'preset_diam:-50' },
        { text: '➖ 200', callback_data: 'preset_diam:-200' },
        { text: '➖ 500', callback_data: 'preset_diam:-500' },
        { text: '➖ 1,000', callback_data: 'preset_diam:-1000' }
      ],
      [
        { text: '✏️ Boshqa Olmos qo\'shish (+)', callback_data: 'type_custom_diam_add' },
        { text: '✏️ Boshqa Olmos ayirish (-)', callback_data: 'type_custom_diam_deduct' }
      ],
      [
        { text: '🪙 Coin Menyusiga O\'tish', callback_data: `send_to:${targetIdentifier}` },
        { text: '❌ Bekor qilish', callback_data: 'cancel_send' }
      ]
    ]
  };

  await tgCall('sendMessage', {
    chat_id: chatId,
    text: `💎 <b>ETHITH OLMOS DONAT MENYUSI</b>\n\n` +
          `👤 O'quvchi: <b>${targetName}</b>\n` +
          `🔑 Login (ID): <code>${targetIdentifier}</code>\n` +
          `💎 Joriy Olmos: <b>${(Number(currentDiamonds) || 0).toLocaleString()} Olmos</b>\n\n` +
          `<i>Eslatma: ETHITH Olmos faqat shu bot orqali donat sifatida beriladi.</i>\n` +
          `Tugmalardan birini tanlang yoki miqdorni yozing (masalan: <code>+500</code> yoki <code>-100</code>):`,
    parse_mode: 'HTML',
    reply_markup: presetKeyboard
  });
}

// Helper: Show confirmation prompt for coin transfer (Add or Deduct)
async function promptCoinConfirmation(chatId, targetIdentifier, targetName, currentCoins, amount, existingMsgId = null, isAbsoluteSet = false) {
  const curNum = Number(currentCoins) || 0;
  const newTotal = isAbsoluteSet ? Math.max(0, amount) : Math.max(0, curNum + amount);
  adminStates[chatId] = {
    step: 'confirm',
    targetIdentifier: targetIdentifier,
    targetEmail: targetIdentifier,
    targetName: targetName,
    amount: amount,
    newTotal: newTotal,
    isAbsoluteSet: isAbsoluteSet
  };

  const isDeduct = amount < 0;
  const btnText = isAbsoluteSet
    ? `🎯 Ha, Balansni ${amount.toLocaleString()} Coin ga o'rnatish!`
    : (isDeduct ? `⚠️ Ha, -${Math.abs(amount).toLocaleString()} Coin Olib Tashlansin!` : `✅ Ha, +${amount.toLocaleString()} Coin O'tkazilsin!`);

  const confirmButtons = {
    inline_keyboard: [
      [
        { text: btnText, callback_data: `confirm_send:${amount}` }
      ],
      [
        { text: '❌ Bekor qilish', callback_data: 'cancel_send' }
      ]
    ]
  };

  const actionLine = isAbsoluteSet
    ? `🎯 O'rnatilayotgan Balans: <b>${amount.toLocaleString()} Coin</b>`
    : (isDeduct ? `➖ Olib tashlanayotgan: <b>-${Math.abs(amount).toLocaleString()} Coin</b>` : `➕ Qo'shilayotgan Coin: <b>+${amount.toLocaleString()} Coin</b>`);

  const header = isDeduct
    ? `⚠️ <b>Coinni hisobdan AYIRISHni tasdiqlaysizmi?</b>`
    : (isAbsoluteSet ? `🎯 <b>Balansni o'rnatishni tasdiqlaysizmi?</b>` : `❓ <b>Coin o'tkazmasini tasdiqlaysizmi?</b>`);

  const text = `${header}\n\n` +
               `👤 Qabul qiluvchi: <b>${targetName}</b>\n` +
               `🔑 Login (ID): <code>${targetIdentifier}</code>\n` +
               `💰 Hozirgi Balans: <b>${curNum.toLocaleString()} Coin</b>\n` +
               `${actionLine}\n` +
               `🚀 Yangi Balans: <b>${newTotal.toLocaleString()} Coin</b>\n\n` +
               `Tasdiqlash uchun quyidagi tugmani bosing:`;

  if (existingMsgId) {
    await tgCall('editMessageText', {
      chat_id: chatId,
      message_id: existingMsgId,
      text: text,
      parse_mode: 'HTML',
      reply_markup: confirmButtons
    });
  } else {
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: text,
      parse_mode: 'HTML',
      reply_markup: confirmButtons
    });
  }
}

// Helper: Send preset coin buttons for a selected user (Both Add & Deduct)
async function sendPresetAmountMenu(chatId, targetIdentifier, targetName, currentCoins) {
  adminStates[chatId] = {
    step: 'waiting_amount',
    targetIdentifier: targetIdentifier,
    targetEmail: targetIdentifier,
    targetName: targetName,
    currentCoins: Number(currentCoins) || 0
  };

  const presetKeyboard = {
    inline_keyboard: [
      [
        { text: '➕ 10', callback_data: `preset_amt:10` },
        { text: '➕ 50', callback_data: `preset_amt:50` },
        { text: '➕ 100', callback_data: `preset_amt:100` },
        { text: '➕ 500', callback_data: `preset_amt:500` }
      ],
      [
        { text: '➕ 1,000', callback_data: `preset_amt:1000` },
        { text: '➕ 5,000', callback_data: `preset_amt:5000` },
        { text: '➕ 10,000', callback_data: `preset_amt:10000` },
        { text: '➕ 50,000', callback_data: `preset_amt:50000` }
      ],
      [
        { text: '➖ 10', callback_data: `preset_amt:-10` },
        { text: '➖ 50', callback_data: `preset_amt:-50` },
        { text: '➖ 100', callback_data: `preset_amt:-100` },
        { text: '➖ 500', callback_data: `preset_amt:-500` }
      ],
      [
        { text: '➖ 1,000', callback_data: `preset_amt:-1000` },
        { text: '➖ 5,000', callback_data: `preset_amt:-5000` },
        { text: '➖ 10,000', callback_data: `preset_amt:-10000` },
        { text: '➖ 50,000', callback_data: `preset_amt:-50000` }
      ],
      [
        { text: '✏️ Boshqa miqdor qo\'shish (+)', callback_data: 'type_custom_add' },
        { text: '✏️ Boshqa miqdor ayirish (-)', callback_data: 'type_custom_deduct' }
      ],
      [
        { text: '❌ Bekor qilish', callback_data: 'cancel_send' }
      ]
    ]
  };

  await tgCall('sendMessage', {
    chat_id: chatId,
    text: `👤 <b>O'quvchi:</b> <b>${targetName}</b>\n` +
          `🔑 Login (ID): <code>${targetIdentifier}</code>\n` +
          `💰 GitHub'dagi Joriy Balans: <b>${(Number(currentCoins) || 0).toLocaleString()} Coin</b>\n\n` +
          `Qo'shish (➕) yoki Ayirish (➖) tugmalaridan birini bosing, yoki xabarda miqdorni yozing (masalan: <code>+100</code> yoki <code>-50</code>):`,
    parse_mode: 'HTML',
    reply_markup: presetKeyboard
  });
}

// Helper: Perform search and send matching student cards
async function performStudentSearch(chatId, queryText) {
  const q = queryText.toLowerCase().trim();
  const store = await fetchLiveStoreFromGitHub();
  const accounts = (store.accounts || []).filter(a => a && a.role !== 'teacher');
  const matches = accounts.filter(a => {
    const name = (a.name || '').toLowerCase();
    const login = (a.login || a.id || '').toLowerCase();
    const email = (a.email || '').toLowerCase();
    return name.includes(q) || login.includes(q) || email.includes(q);
  });

  if (matches.length === 0) {
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: `❌ <b>"${queryText}" bo'yicha o'quvchi topilmadi.</b>\n\nFoydalanuvchining <b>Login (ID)</b> yoki ismini yozing (masalan: <code>abror_421</code> yoki <code>std_123</code>).`,
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [
          [{ text: '🔍 Qayta qidirish', callback_data: 'start_search' }],
          [{ text: '👥 Barcha o\'quvchilar', callback_data: 'view_all_students' }]
        ]
      }
    });
    return;
  }

  await tgCall('sendMessage', {
    chat_id: chatId,
    text: `🎯 <b>"${queryText}" bo'yicha GitHub bazasidan ${matches.length} ta o'quvchi topildi:</b>`,
    parse_mode: 'HTML',
    reply_markup: getMainMenuKeyboard()
  });

  for (const acc of matches.slice(0, 6)) {
    const loginId = acc.login || acc.id || acc.email;
    const coins = (Number(acc.coins) || 0).toLocaleString();
    const diamonds = (Number(acc.diamonds) || 0).toLocaleString();
    const card = `👤 <b>${acc.name}</b>\n` +
                 `🔑 Login (ID): <code>${loginId}</code>\n` +
                 `💰 Coin: <b>${coins} Coin</b>\n` +
                 `💎 Olmos: <b>${diamonds} ETHITH Olmos</b>\n` +
                 `🎓 Daraja: <b>${acc.level || 'B1+'}</b>`;

    const quickButtons = {
      inline_keyboard: [
        [
          { text: '🪙 +100', callback_data: `quick_send:${loginId}:100` },
          { text: '🪙 +500', callback_data: `quick_send:${loginId}:500` },
          { text: '🪙 +1,000', callback_data: `quick_send:${loginId}:1000` }
        ],
        [
          { text: '💎 +50', callback_data: `quick_diam:${loginId}:50` },
          { text: '💎 +200', callback_data: `quick_diam:${loginId}:200` },
          { text: '💎 +500', callback_data: `quick_diam:${loginId}:500` },
          { text: '💎 +1,000', callback_data: `quick_diam:${loginId}:1000` }
        ],
        [
          { text: '⚙️ Coin Menyu', callback_data: `send_to:${loginId}` },
          { text: '💎 Olmos Menyu', callback_data: `send_diam_to:${loginId}` }
        ]
      ]
    };

    await tgCall('sendMessage', {
      chat_id: chatId,
      text: card,
      parse_mode: 'HTML',
      reply_markup: quickButtons
    });
  }
  adminStates[chatId] = { step: 'idle' };
}

// Handle Incoming Telegram Message
async function handleMessage(msg) {
  if (!msg || !msg.chat) return;
  const chatId = msg.chat.id;
  const text = (msg.text || '').trim();
  if (!text) return;

  // 1. Check if user is authorized
  if (!isAuthorized(chatId)) {
    if (text === MASTER_KEY) {
      authorizeAdmin(chatId);
      adminStates[chatId] = { step: 'idle' };
      await tgCall('sendMessage', {
        chat_id: chatId,
        text: '✅ <b>Maxfiy kod to\'g\'ri! Siz muvaffaqiyatli avtorizatsiyadan o\'tdingiz.</b>\n\n' +
              '👑 <b>Xush kelibsiz, Bosh Admin!</b>\n' +
              'Bot GitHub bulut bazasiga va MQTT tarmog\'iga 100% online ulangan.',
        parse_mode: 'HTML',
        reply_markup: getMainMenuKeyboard()
      });
      return;
    } else {
      await tgCall('sendMessage', {
        chat_id: chatId,
        text: '🔒 <b>ETHITH Admin — Xavfsizlik Tekshiruvi</b>\n\n' +
              'Ushbu bot faqat tizim egasi uchun mo\'ljallangan.\n' +
              'Botni faollashtirish uchun <b>maxfiy kodni</b> kiriting:',
        parse_mode: 'HTML'
      });
      return;
    }
  }

  // 2. ALWAYS check top-level Menu Commands FIRST so the bot NEVER gets stuck in a state!
  if (text === '/start' || text === '/menu') {
    adminStates[chatId] = { step: 'idle' };
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: '👑 <b>ETHITH Admin Coin Boshqaruvi (GitHub Online)</b>\n\n' +
            '💡 <i>Maslahat: Quyidagi tugmalardan foydalanishingiz yoki istalgan vaqtda to\'g\'ridan-to\'g\'ri o\'quvchining <b>Login (ID)</b> sini yozib yuborishingiz mumkin (masalan: <code>azimjon_848_toirov</code> yoki <code>tester_1</code>)!</i>',
      parse_mode: 'HTML',
      reply_markup: getMainMenuKeyboard()
    });
    return;
  }

  if (text === '❌ Bekor qilish' || text === '/cancel') {
    adminStates[chatId] = { step: 'idle' };
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: '✅ Amal bekor qilindi. Asosiy menyudasiz:',
      reply_markup: getMainMenuKeyboard()
    });
    return;
  }

  if (text === 'ℹ️ Yordam' || text === '/help') {
    adminStates[chatId] = { step: 'idle' };
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: 'ℹ️ <b>Admin Coin & ETHITH Olmos Qo\'llanmasi (Online GitHub Baza):</b>\n\n' +
            '1️⃣ <b>Coin yuborish:</b> <code>login +500</code> yoki <code>login -100</code> yoki <code>/set login 1000</code>\n' +
            '2️⃣ <b>💎 ETHITH Olmos yuborish (Donat):</b>\n' +
            '   • <code>login olmos +500</code> (yoki <code>login diamond 2000</code>)\n' +
            '   • <code>login olmos -100</code> (ayirish)\n' +
            '   • <code>/setdiamond login 1000</code> (aniq miqdorga o\'rnatish)\n' +
            '   • Yoki menyudan <b>💎 Olmos O\'tkazish</b> tugmasini bosing!\n' +
            '3️⃣ <b>🔍 O\'quvchini Qidirish:</b> Ism yoki Login orqali topib Coin ham, Olmos ham bitta kartochkadan bering.\n' +
            '4️⃣ <b>🏆 Top Balanslar:</b> Eng ko\'p Coin va Olmosga ega o\'quvchilar.',
      parse_mode: 'HTML',
      reply_markup: getMainMenuKeyboard()
    });
    return;
  }

  if (text === '🔄 Baza Holati' || text === '/status') {
    adminStates[chatId] = { step: 'idle' };
    const store = await fetchLiveStoreFromGitHub();
    const students = (store.accounts || []).filter(a => a && a.role !== 'teacher');
    const classesCount = (store.classes || []).length;
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: `🟢 <b>GitHub Cloud & MQTT Baza Holati:</b>\n\n` +
            `• GitHub Repo: <code>${OWNER}/${REPO}</code> (Ulangan ✅)\n` +
            `• Jami O'quvchilar: <b>${students.length} ta</b>\n` +
            `• Faol Guruhlar: <b>${classesCount} ta</b>\n` +
            `• Real-Vaqt Tarmog'i: <b>HiveMQ + EMQX (Faol ⚡)</b>\n` +
            `• Holat: <b>100% Online</b>`,
      parse_mode: 'HTML',
      reply_markup: getMainMenuKeyboard()
    });
    return;
  }

  if (text === '🔍 O\'quvchini Qidirish' || text === '/search') {
    adminStates[chatId] = { step: 'waiting_search_query' };
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: '🔍 <b>O\'quvchini Qidirish:</b>\n\n' +
            'O\'quvchining <b>Login (ID)</b> yoki <b>ismini</b> yozing (masalan: <code>abror_421</code>, <code>Sardorbek</code> yoki <code>std_...</code>):',
      parse_mode: 'HTML',
      reply_markup: {
        keyboard: [[{ text: '❌ Bekor qilish' }]],
        resize_keyboard: true
      }
    });
    return;
  }

  if (text === '🪙 Coin O\'tkazish' || text === '/sendcoin') {
    adminStates[chatId] = { step: 'waiting_email', currency: 'coin' };
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: '🔑 <b>Qaysi o\'quvchiga coin o\'tkazmoqchisiz?</b>\n\nFoydalanuvchining <b>Login (ID)</b> yoki ismini yozing (masalan: <code>abror_421_karimov</code> yoki <code>nodirbek</code>):',
      parse_mode: 'HTML',
      reply_markup: {
        keyboard: [[{ text: '❌ Bekor qilish' }]],
        resize_keyboard: true
      }
    });
    return;
  }

  if (text === '💎 Olmos O\'tkazish' || text === '/senddiamond' || text === '/olmos') {
    adminStates[chatId] = { step: 'waiting_diamond_target', currency: 'diamond' };
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: '💎 <b>ETHITH Olmos Donat — Qaysi o\'quvchiga Olmos bermoqchisiz?</b>\n\nO\'quvchining <b>Login (ID)</b> yoki ismini yozing (masalan: <code>azimjon_848_toirov</code>), yoki darhol <code>login olmos +500</code> shaklida yuboring:',
      parse_mode: 'HTML',
      reply_markup: {
        keyboard: [[{ text: '❌ Bekor qilish' }]],
        resize_keyboard: true
      }
    });
    return;
  }

  if (text === '🏆 Top Balanslar' || text === '/top') {
    adminStates[chatId] = { step: 'idle' };
    const store = await fetchLiveStoreFromGitHub();
    const accounts = (store.accounts || []).filter(a => a && a.role !== 'teacher');
    accounts.sort((a, b) => (Number(b.coins) || 0) - (Number(a.coins) || 0));

    if (accounts.length === 0) {
      await tgCall('sendMessage', {
        chat_id: chatId,
        text: 'O\'quvchilar ro\'yxati bo\'sh.',
        reply_markup: getMainMenuKeyboard()
      });
      return;
    }

    let topText = '🏆 <b>GitHub Bazadagi Eng Ko\'p Coin Yig\'gan O\'quvchilar:</b>\n\n';
    const inlineButtons = [];

    accounts.slice(0, 12).forEach((acc, i) => {
      const medal = i === 0 ? '🥇' : (i === 1 ? '🥈' : (i === 2 ? '🥉' : `${i + 1}.`));
      const loginId = acc.login || acc.id || acc.email || 'ID yo\'q';
      const coins = (Number(acc.coins) || 0).toLocaleString();
      const diamonds = (Number(acc.diamonds) || 0).toLocaleString();
      topText += `${medal} <b>${acc.name || "O'quvchi"}</b> — <b>${coins} Coin</b> | 💎 <b>${diamonds} Olmos</b>\n   🔑 ID: <code>${loginId}</code>\n\n`;
      inlineButtons.push([
        { text: `🪙 ${acc.name} (Coin)`, callback_data: `send_to:${loginId}` },
        { text: `💎 Olmos`, callback_data: `send_diam_to:${loginId}` }
      ]);
    });

    await tgCall('sendMessage', {
      chat_id: chatId,
      text: topText,
      parse_mode: 'HTML',
      reply_markup: { inline_keyboard: inlineButtons }
    });
    return;
  }

  if (text === '👥 O\'quvchilar Ro\'yxati' || text === '/users') {
    adminStates[chatId] = { step: 'idle' };
    const store = await fetchLiveStoreFromGitHub();
    const accounts = (store.accounts || []).filter(a => a && a.role !== 'teacher');
    if (accounts.length === 0) {
      await tgCall('sendMessage', {
        chat_id: chatId,
        text: 'Hozircha hech qanday o\'quvchi ro\'yxatdan o\'tmagan.',
        reply_markup: getMainMenuKeyboard()
      });
      return;
    }

    let listText = `📋 <b>GitHub Bazadagi O'quvchilar Ro'yxati (${accounts.length} ta):</b>\n\n`;
    const inlineButtons = [];

    accounts.slice(0, 15).forEach((acc, i) => {
      const loginId = acc.login || acc.id || acc.email || 'ID yo\'q';
      const coins = (Number(acc.coins) || 0).toLocaleString();
      const diamonds = (Number(acc.diamonds) || 0).toLocaleString();
      listText += `${i + 1}. 👤 <b>${acc.name || "O'quvchi"}</b>\n   🔑 ID: <code>${loginId}</code>\n   💰 <b>${coins} Coin</b> | 💎 <b>${diamonds} Olmos</b> | 🎓 ${acc.level || 'B1+'}\n\n`;
      inlineButtons.push([
        { text: `🪙 ${acc.name || loginId} (Coin)`, callback_data: `send_to:${loginId}` },
        { text: `💎 Olmos`, callback_data: `send_diam_to:${loginId}` }
      ]);
    });

    await tgCall('sendMessage', {
      chat_id: chatId,
      text: listText,
      parse_mode: 'HTML',
      reply_markup: { inline_keyboard: inlineButtons }
    });
    return;
  }

  // 3. SMART DIRECT COMMANDS:
  // e.g. "/setdiamond azimjon_848_toirov 500" or "setdiamond azimjon_848_toirov 500"
  if (text.startsWith('/setdiamond ') || text.startsWith('setdiamond ') || text.startsWith('/setolmos ')) {
    const parts = text.split(/\s+/);
    if (parts.length >= 3) {
      const qClean = parts[1].toLowerCase().trim().replace(/^@/, '');
      const val = parseInt(parts[2], 10);
      if (!isNaN(val) && val >= 0) {
        const store = await fetchLiveStoreFromGitHub();
        const matchedAcc = (store.accounts || []).find(a => {
          if (!a) return false;
          const aLog = (a.login || a.id || '').toLowerCase().trim();
          const aEm = (a.email || '').toLowerCase().trim();
          const aNm = (a.name || '').toLowerCase().trim();
          return aLog === qClean || aEm === qClean || aNm === qClean;
        });
        if (matchedAcc) {
          const loginId = matchedAcc.login || matchedAcc.id || matchedAcc.email;
          await promptDiamondConfirmation(chatId, loginId, matchedAcc.name, Number(matchedAcc.diamonds) || 0, val, null, true);
          return;
        }
      }
    }
  }

  // e.g. "azimjon_848_toirov olmos +500" or "azimjon_848_toirov diamond -100" or "azimjon_848_toirov 💎 500"
  const diamDirectMatch = text.match(/^(.+?)\s+(?:olmos|diamond|diamonds|💎)\s+([+-]?\d+)$/i);
  if (diamDirectMatch) {
    const qClean = diamDirectMatch[1].toLowerCase().trim().replace(/^@/, '');
    const amtStr = diamDirectMatch[2];
    const isMinus = amtStr.startsWith('-');
    const parsedAmt = parseInt(amtStr.replace(/[^0-9]/g, ''), 10);
    if (!isNaN(parsedAmt) && parsedAmt > 0) {
      const finalAmt = isMinus ? -parsedAmt : parsedAmt;
      const store = await fetchLiveStoreFromGitHub();
      const matchedAcc = (store.accounts || []).find(a => {
        if (!a) return false;
        const aLog = (a.login || a.id || '').toLowerCase().trim();
        const aEm = (a.email || '').toLowerCase().trim();
        const aNm = (a.name || '').toLowerCase().trim();
        return aLog === qClean || aEm === qClean || aNm === qClean;
      });
      if (matchedAcc) {
        const loginId = matchedAcc.login || matchedAcc.id || matchedAcc.email;
        await promptDiamondConfirmation(chatId, loginId, matchedAcc.name, Number(matchedAcc.diamonds) || 0, finalAmt);
        return;
      }
    }
  }

  // e.g. "/set azimjon_848_toirov 160"
  if (text.startsWith('/set ') || text.startsWith('set ')) {
    const parts = text.split(/\s+/);
    if (parts.length >= 3) {
      const qClean = parts[1].toLowerCase().trim().replace(/^@/, '');
      const val = parseInt(parts[2], 10);
      if (!isNaN(val) && val >= 0) {
        const store = await fetchLiveStoreFromGitHub();
        const matchedAcc = (store.accounts || []).find(a => {
          if (!a) return false;
          const aLog = (a.login || a.id || '').toLowerCase().trim();
          const aEm = (a.email || '').toLowerCase().trim();
          const aNm = (a.name || '').toLowerCase().trim();
          return aLog === qClean || aEm === qClean || aNm === qClean;
        });
        if (matchedAcc) {
          const loginId = matchedAcc.login || matchedAcc.id || matchedAcc.email;
          await promptCoinConfirmation(chatId, loginId, matchedAcc.name, Number(matchedAcc.coins) || 0, val, null, true);
          return;
        }
      }
    }
  }

  // e.g. "azimjon_848_toirov +10" or "azimjon_848_toirov -50" or "azimjon_848_toirov 10"
  const tokens = text.split(/\s+/);
  if (tokens.length >= 2) {
    const lastToken = tokens[tokens.length - 1];
    const isMinus = lastToken.startsWith('-');
    const parsedAmt = parseInt(lastToken.replace(/[^0-9]/g, ''), 10);
    if (!isNaN(parsedAmt) && parsedAmt > 0) {
      const finalAmt = isMinus ? -parsedAmt : parsedAmt;
      const potentialQuery = tokens.slice(0, -1).join(' ').toLowerCase().trim().replace(/^@/, '');
      const store = await fetchLiveStoreFromGitHub();
      const matchedAcc = (store.accounts || []).find(a => {
        if (!a) return false;
        const aLog = (a.login || a.id || '').toLowerCase().trim();
        const aEm = (a.email || '').toLowerCase().trim();
        const aNm = (a.name || '').toLowerCase().trim();
        return aLog === potentialQuery || aEm === potentialQuery || aNm === potentialQuery;
      });
      if (matchedAcc) {
        const loginId = matchedAcc.login || matchedAcc.id || matchedAcc.email;
        await promptCoinConfirmation(chatId, loginId, matchedAcc.name, Number(matchedAcc.coins) || 0, finalAmt);
        return;
      }
    }
  }

  // Single query for login or student name
  const statePre = adminStates[chatId] || { step: 'idle' };
  const cleanQ = text.toLowerCase().trim().replace(/^@/, '');
  const store = await fetchLiveStoreFromGitHub();
  const matchedAcc = (store.accounts || []).find(a => {
    if (!a) return false;
    const aLog = (a.login || a.id || '').toLowerCase().trim();
    const aEm = (a.email || '').toLowerCase().trim();
    const aNm = (a.name || '').toLowerCase().trim();
    return aLog === cleanQ || aEm === cleanQ || aNm === cleanQ;
  });

  if (matchedAcc) {
    const loginId = matchedAcc.login || matchedAcc.id || matchedAcc.email;
    const userName = matchedAcc.name || loginId;
    if (statePre.step === 'waiting_diamond_target' || statePre.currency === 'diamond') {
      await sendPresetDiamondMenu(chatId, loginId, userName, Number(matchedAcc.diamonds) || 0);
    } else {
      const curCoins = Number(matchedAcc.coins) || 0;
      await sendPresetAmountMenu(chatId, loginId, userName, curCoins);
    }
    return;
  }

  // 4. State-specific handling
  const state = adminStates[chatId] || { step: 'idle' };

  if (state.step === 'waiting_diamond_amount') {
    const isMinus = text.startsWith('-') || text.includes('minus') || text.includes('ayirish') || state.customMode === 'deduct';
    const num = parseInt(text.replace(/[^0-9]/g, ''), 10);
    if (!isNaN(num) && num > 0) {
      const finalAmt = isMinus ? -num : num;
      await promptDiamondConfirmation(chatId, state.targetIdentifier || state.targetEmail, state.targetName, state.currentDiamonds || 0, finalAmt);
      return;
    }
  }

  if (state.step === 'waiting_amount') {
    const isMinus = text.startsWith('-') || text.includes('minus') || text.includes('ayirish') || state.customMode === 'deduct';
    const num = parseInt(text.replace(/[^0-9]/g, ''), 10);
    if (!isNaN(num) && num > 0) {
      const finalAmt = isMinus ? -num : num;
      await promptCoinConfirmation(chatId, state.targetIdentifier || state.targetEmail, state.targetName, state.currentCoins || 0, finalAmt);
      return;
    }
  }

  // If user typed a name or search query in waiting_search_query, waiting_email, or idle: search students!
  await performStudentSearch(chatId, text);
}

// Handle Callback Queries (Inline buttons)
async function handleCallbackQuery(cb) {
  if (!cb || !cb.message) return;
  const chatId = cb.message.chat.id;
  const data = cb.data || '';

  if (!isAuthorized(chatId)) {
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id, text: 'Avtorizatsiyadan o\'tilmagan!' });
    return;
  }

  if (data === 'start_search') {
    adminStates[chatId] = { step: 'waiting_search_query' };
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id });
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: '🔍 O\'quvchining ismi yoki Login (ID) sini yozing:',
      reply_markup: {
        keyboard: [[{ text: '❌ Bekor qilish' }]],
        resize_keyboard: true
      }
    });
    return;
  }

  if (data === 'view_all_students') {
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id });
    await handleMessage({ chat: { id: chatId }, text: '👥 O\'quvchilar Ro\'yxati' });
    return;
  }

  if (data.startsWith('send_to:')) {
    const targetId = data.split('send_to:')[1];
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id });
    const store = await fetchLiveStoreFromGitHub();
    const userAcc = (store.accounts || []).find(a => {
      if (!a) return false;
      const aLog = (a.login || a.id || '').toLowerCase().trim();
      const aEm = (a.email || '').toLowerCase().trim();
      return aLog === targetId.toLowerCase().trim() || aEm === targetId.toLowerCase().trim();
    });
    const userName = userAcc ? userAcc.name : targetId;
    const curCoins = userAcc ? (Number(userAcc.coins) || 0) : 0;

    await sendPresetAmountMenu(chatId, targetId, userName, curCoins);
    return;
  }

  if (data.startsWith('quick_send:')) {
    const parts = data.split(':');
    const targetId = parts[1];
    const amount = parseInt(parts[2], 10);

    await tgCall('answerCallbackQuery', { callback_query_id: cb.id });
    const store = await fetchLiveStoreFromGitHub();
    const userAcc = (store.accounts || []).find(a => {
      if (!a) return false;
      const aLog = (a.login || a.id || '').toLowerCase().trim();
      const aEm = (a.email || '').toLowerCase().trim();
      return aLog === targetId.toLowerCase().trim() || aEm === targetId.toLowerCase().trim();
    });
    const userName = userAcc ? userAcc.name : targetId;
    const curCoins = userAcc ? (Number(userAcc.coins) || 0) : 0;

    await promptCoinConfirmation(chatId, targetId, userName, curCoins, amount);
    return;
  }

  if (data.startsWith('preset_amt:')) {
    const amount = parseInt(data.split('preset_amt:')[1], 10);
    const state = adminStates[chatId];
    if (!state || (!state.targetIdentifier && !state.targetEmail)) {
      await tgCall('answerCallbackQuery', { callback_query_id: cb.id, text: 'Iltimos, o\'quvchini qaytadan tanlang' });
      return;
    }
    const targetId = state.targetIdentifier || state.targetEmail;
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id });
    await promptCoinConfirmation(chatId, targetId, state.targetName, state.currentCoins || 0, amount, cb.message.message_id);
    return;
  }

  if (data === 'type_custom_add') {
    const state = adminStates[chatId] || {};
    state.step = 'waiting_amount';
    state.customMode = 'add';
    adminStates[chatId] = state;
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id });
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: '➕ <b>Qo\'shmoqchi bo\'lgan coin miqdorini yozing:</b>\n(Masalan: <code>100</code> yoki <code>2500</code>):',
      parse_mode: 'HTML'
    });
    return;
  }

  if (data === 'type_custom_deduct') {
    const state = adminStates[chatId] || {};
    state.step = 'waiting_amount';
    state.customMode = 'deduct';
    adminStates[chatId] = state;
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id });
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: '➖ <b>Hisobdan AYIRMOQCHI (olib tashlamoqchi) bo\'lgan coin miqdorini yozing:</b>\n(Masalan: <code>50</code> yoki <code>500</code>):',
      parse_mode: 'HTML'
    });
    return;
  }

  if (data === 'type_custom_amt') {
    const state = adminStates[chatId] || {};
    state.step = 'waiting_amount';
    state.customMode = 'add';
    adminStates[chatId] = state;
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id });
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: '✏️ O\'tkazmoqchi yoki ayirmoqchi bo\'lgan coin miqdorini yozing (masalan: <code>+100</code> yoki <code>-50</code>):',
      parse_mode: 'HTML'
    });
    return;
  }

  if (data === 'cancel_send') {
    adminStates[chatId] = { step: 'idle' };
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id, text: 'O\'tkazma bekor qilindi' });
    await tgCall('editMessageText', {
      chat_id: chatId,
      message_id: cb.message.message_id,
      text: '❌ O\'tkazma bekor qilindi.',
      parse_mode: 'HTML'
    });
    return;
  }

  if (data.startsWith('send_diam_to:')) {
    const targetId = data.split('send_diam_to:')[1];
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id });
    const store = await fetchLiveStoreFromGitHub();
    const userAcc = (store.accounts || []).find(a => {
      if (!a) return false;
      const aLog = (a.login || a.id || '').toLowerCase().trim();
      const aEm = (a.email || '').toLowerCase().trim();
      return aLog === targetId.toLowerCase().trim() || aEm === targetId.toLowerCase().trim();
    });
    const userName = userAcc ? userAcc.name : targetId;
    const curDiamonds = userAcc ? (Number(userAcc.diamonds) || 0) : 0;
    await sendPresetDiamondMenu(chatId, targetId, userName, curDiamonds);
    return;
  }

  if (data.startsWith('quick_diam:')) {
    const parts = data.split(':');
    const targetId = parts[1];
    const amount = parseInt(parts[2], 10);
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id });
    const store = await fetchLiveStoreFromGitHub();
    const userAcc = (store.accounts || []).find(a => {
      if (!a) return false;
      const aLog = (a.login || a.id || '').toLowerCase().trim();
      const aEm = (a.email || '').toLowerCase().trim();
      return aLog === targetId.toLowerCase().trim() || aEm === targetId.toLowerCase().trim();
    });
    const userName = userAcc ? userAcc.name : targetId;
    const curDiamonds = userAcc ? (Number(userAcc.diamonds) || 0) : 0;
    await promptDiamondConfirmation(chatId, targetId, userName, curDiamonds, amount);
    return;
  }

  if (data.startsWith('preset_diam:')) {
    const amount = parseInt(data.split('preset_diam:')[1], 10);
    const state = adminStates[chatId];
    if (!state || (!state.targetIdentifier && !state.targetEmail)) {
      await tgCall('answerCallbackQuery', { callback_query_id: cb.id, text: 'Iltimos, o\'quvchini qaytadan tanlang' });
      return;
    }
    const targetId = state.targetIdentifier || state.targetEmail;
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id });
    await promptDiamondConfirmation(chatId, targetId, state.targetName, state.currentDiamonds || 0, amount, cb.message.message_id);
    return;
  }

  if (data === 'type_custom_diam_add' || data === 'type_custom_diam_deduct') {
    const state = adminStates[chatId] || {};
    state.step = 'waiting_diamond_amount';
    state.currency = 'diamond';
    state.customMode = (data === 'type_custom_diam_deduct') ? 'deduct' : 'add';
    adminStates[chatId] = state;
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id });
    await tgCall('sendMessage', {
      chat_id: chatId,
      text: state.customMode === 'deduct'
        ? '➖ <b>Hisobdan AYIRMOQCHI bo\'lgan ETHITH Olmos miqdorini yozing:</b>\n(Masalan: <code>50</code> yoki <code>500</code>):'
        : '💎 <b>Qo\'shmoqchi bo\'lgan ETHITH Olmos miqdorini yozing:</b>\n(Masalan: <code>200</code>, <code>1000</code> yoki <code>4000</code>):',
      parse_mode: 'HTML'
    });
    return;
  }

  if (data.startsWith('confirm_send_diamond:')) {
    const state = adminStates[chatId];
    if (!state || state.step !== 'confirm_diamond') {
      await tgCall('answerCallbackQuery', { callback_query_id: cb.id, text: 'Ushbu olmos o\'tkazmasi allaqachon bajarilgan yoki eskirgan' });
      return;
    }

    const targetId = state.targetIdentifier || state.targetEmail;
    const targetName = state.targetName;
    const amount = state.amount;
    const isAbsoluteSet = !!state.isAbsoluteSet;

    adminStates[chatId] = { step: 'idle' };
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id, text: 'GitHub bazasiga Olmos yozilmoqda...' });

    await tgCall('editMessageText', {
      chat_id: chatId,
      message_id: cb.message.message_id,
      text: '⏳ <b>ETHITH Olmos GitHub bazasiga yozilmoqda... Iltimos kuting.</b>',
      parse_mode: 'HTML'
    });

    const res = await updateStudentDiamondsOnGitHub(targetId, targetName, amount, isAbsoluteSet);
    const acc = res.account || { name: targetName, login: targetId, email: targetId, diamonds: state.newTotal };

    // Broadcast USER_DIAMONDS_UPDATE via Dual MQTT Brokers (HiveMQ + EMQX)
    const mqttPayload = {
      type: 'USER_DIAMONDS_UPDATE',
      eventId: 'ev_admin_diam_' + Date.now(),
      targetLogin: acc.login || targetId,
      targetEmail: acc.email || targetId,
      addedDiamonds: amount,
      newDiamondBalance: acc.diamonds,
      user: {
        login: acc.login || targetId,
        id: acc.id || targetId,
        email: acc.email,
        name: acc.name,
        diamonds: acc.diamonds,
        updatedAt: Date.now()
      }
    };
    await publishMqtt('ethith/v3/global', mqttPayload);

    const isDeduct = amount < 0;
    const title = isAbsoluteSet
      ? '🎯 <b>ETHITH Olmos Balansi O\'rnatildi!</b>'
      : (isDeduct ? '✅ <b>ETHITH Olmos Olib Tashlandi!</b>' : '💎 <b>ETHITH Olmos Muvaffaqiyatli O\'tkazildi (GitHub + Live Sync)!</b>');
    const changeLine = isAbsoluteSet
      ? `🎯 Yangi Olmos: <b>${Number(acc.diamonds).toLocaleString()} Olmos</b>`
      : (isDeduct ? `➖ Olib tashlangan: <b>-${Math.abs(amount).toLocaleString()} Olmos</b>` : `➕ O'tkazilgan: <b>+${amount.toLocaleString()} ETHITH Olmos</b>`);

    await tgCall('editMessageText', {
      chat_id: chatId,
      message_id: cb.message.message_id,
      text: `${title}\n\n` +
            `👤 O'quvchi: <b>${acc.name}</b>\n` +
            `🔑 Login (ID): <code>${acc.login || targetId}</code>\n` +
            `${changeLine}\n` +
            `💎 Yangi Olmos Balansi: <b>${Number(acc.diamonds).toLocaleString()} Olmos</b>\n` +
            `☁️ GitHub Baza: <b>${res.ok ? 'Saqlandi ✅' : 'Sinxronlandi ⚡'}</b>\n\n` +
            `⚡ <i>ETHITH Olmos o'quvchining hisobiga yozildi va ekranida darhol yangilandi!</i>`,
      parse_mode: 'HTML'
    });

    await tgCall('sendMessage', {
      chat_id: chatId,
      text: 'Yana boshqa amal bajarish uchun quyidagi menyudan foydalaning:',
      reply_markup: getMainMenuKeyboard()
    });
    return;
  }

  if (data.startsWith('confirm_send:')) {
    const state = adminStates[chatId];
    if (!state || state.step !== 'confirm') {
      await tgCall('answerCallbackQuery', { callback_query_id: cb.id, text: 'Ushbu o\'tkazma allaqachon bajarilgan yoki eskirgan' });
      return;
    }

    const targetId = state.targetIdentifier || state.targetEmail;
    const targetName = state.targetName;
    const amount = state.amount;
    const isAbsoluteSet = !!state.isAbsoluteSet;

    // Prevent double-tap duplicate transfers immediately
    adminStates[chatId] = { step: 'idle' };
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id, text: 'GitHub bazasiga yozilmoqda...' });

    // Instantly disable button to prevent repeated clicks
    await tgCall('editMessageText', {
      chat_id: chatId,
      message_id: cb.message.message_id,
      text: '⏳ <b>GitHub bazasiga yozilmoqda... Iltimos kuting.</b>',
      parse_mode: 'HTML'
    });

    // 1. Atomically update GitHub shared_store.json + local store
    const res = await updateStudentCoinsOnGitHub(targetId, targetName, amount, isAbsoluteSet);
    const acc = res.account || { name: targetName, login: targetId, email: targetId, coins: state.newTotal };

    // 2. Broadcast via Dual MQTT Brokers (HiveMQ + EMQX) to web & Mini App clients
    const mqttPayload = {
      type: 'USER_COINS_UPDATE',
      eventId: 'ev_admin_coin_' + Date.now(),
      targetLogin: acc.login || targetId,
      targetEmail: acc.email || targetId,
      addedCoins: amount,
      newBalance: acc.coins,
      user: {
        login: acc.login || targetId,
        id: acc.id || targetId,
        email: acc.email,
        name: acc.name,
        coins: acc.coins,
        updatedAt: Date.now()
      }
    };
    await publishMqtt('ethith/v3/global', mqttPayload);

    const isDeduct = amount < 0;
    const title = isAbsoluteSet
      ? '🎯 <b>Balans Muvaffaqiyatli O\'rnatildi!</b>'
      : (isDeduct ? '✅ <b>Coin Muvaffaqiyatli Olib Tashlandi!</b>' : '🎉 <b>Coin Muvaffaqiyatli O\'tkazildi (GitHub + Live Sync)!</b>');
    const changeLine = isAbsoluteSet
      ? `🎯 Yangi Balans: <b>${Number(acc.coins).toLocaleString()} Coin</b>`
      : (isDeduct ? `➖ Olib tashlangan: <b>-${Math.abs(amount).toLocaleString()} Coin</b>` : `➕ O'tkazilgan: <b>+${amount.toLocaleString()} Coin</b>`);

    await tgCall('editMessageText', {
      chat_id: chatId,
      message_id: cb.message.message_id,
      text: `${title}\n\n` +
            `👤 O'quvchi: <b>${acc.name}</b>\n` +
            `🔑 Login (ID): <code>${acc.login || targetId}</code>\n` +
            `${changeLine}\n` +
            `💰 Yangi Balans: <b>${Number(acc.coins).toLocaleString()} Coin</b>\n` +
            `☁️ GitHub Baza: <b>${res.ok ? 'Saqlandi ✅' : 'Sinxronlandi ⚡'}</b>\n\n` +
            `⚡ <i>Tangalar o'quvchining GitHub bulut hisobiga yozildi va ekranida darhol yangilandi!</i>`,
      parse_mode: 'HTML'
    });

    await tgCall('sendMessage', {
      chat_id: chatId,
      text: 'Yana boshqa amal bajarish uchun quyidagi menyudan foydalaning yoki Login (ID) yozing:',
      reply_markup: getMainMenuKeyboard()
    });
    return;
  }
}

// Telegram Long Polling Runner with Batch Deduplication, Self-Healing Watchdog & Zero-Gap Cloud Handoff
let lastUpdateId = 0;
let isPollingActive = true;
let isShuttingDown = false;
let lastPollCycleAt = Date.now();
let pollInFlight = false;
let consecutiveErrors = 0;

async function triggerNextCloudCycle(reason = 'scheduled_handoff') {
  const tokens = [process.env.GITHUB_TOKEN, GH_TOKEN].filter(Boolean);
  for (let attempt = 1; attempt <= 6; attempt++) {
    const tok = tokens[(attempt - 1) % tokens.length];
    try {
      const res = await fetchWithTimeout(
        `https://api.github.com/repos/${OWNER}/${REPO}/actions/workflows/ethith_coin_bot.yml/dispatches`,
        {
          method: 'POST',
          headers: {
            'Authorization': `token ${tok}`,
            'User-Agent': 'ETHITH-AdminBot-Chain',
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ ref: 'main' })
        },
        15000
      );
      if (res.ok || res.status === 204) {
        console.log(`[ADMIN BOT] Next 24/7 cloud cycle dispatched cleanly (reason=${reason}, attempt=${attempt}, status=${res.status})`);
        return true;
      }
      const errTxt = await res.text().catch(() => '');
      console.error(`[ADMIN BOT] Dispatch failed (attempt ${attempt}, status ${res.status}): ${errTxt.slice(0, 200)}`);
    } catch (e) {
      console.error(`[ADMIN BOT] Dispatch error (attempt ${attempt}):`, e.message);
    }
    await new Promise(r => setTimeout(r, 4000));
  }
  return false;
}

async function pollUpdates() {
  if (!isPollingActive || pollInFlight) return;
  pollInFlight = true;
  try {
    const res = await tgCall('getUpdates', {
      offset: lastUpdateId + 1,
      timeout: 20,
      allowed_updates: ['message', 'callback_query']
    });
    lastPollCycleAt = Date.now();

    if (res && res.ok && Array.isArray(res.result)) {
      consecutiveErrors = 0;
      if (res.result.length > 0) {
        // Advance offset past all received updates
        for (const u of res.result) {
          if (u.update_id > lastUpdateId) lastUpdateId = u.update_id;
        }

        // If multiple messages queued up from the same chat while offline, only process the LATEST update per chat!
        const latestByChat = new Map();
        const callbacks = [];
        for (const u of res.result) {
          if (u.callback_query) {
            callbacks.push(u.callback_query);
          } else if (u.message && u.message.chat) {
            latestByChat.set(u.message.chat.id, u.message);
          }
        }

        for (const cb of callbacks) {
          await handleCallbackQuery(cb);
        }
        for (const msg of latestByChat.values()) {
          await handleMessage(msg);
        }
      }
    } else if (res && (res.error_code === 409 || (res.description && res.description.includes('conflict')))) {
      if (isShuttingDown) {
        console.log('[ADMIN BOT] Incoming replacement instance took over polling cleanly (409 during handoff). Exiting old instance.');
        isPollingActive = false;
        setTimeout(() => process.exit(0), 200);
        return;
      }
      console.log('[ADMIN BOT] Conflict 409 detected. Clearing webhook & waiting 3s to take over cleanly...');
      try {
        await tgCall('deleteWebhook', { drop_pending_updates: false });
      } catch (e) {}
      await new Promise(r => setTimeout(r, 3000));
    } else {
      consecutiveErrors++;
      console.warn(`[ADMIN BOT] getUpdates non-ok (#${consecutiveErrors}):`, res && (res.description || res.error || 'unknown'));
      await new Promise(r => setTimeout(r, Math.min(10000, 1000 * consecutiveErrors)));
    }
  } catch (e) {
    consecutiveErrors++;
    lastPollCycleAt = Date.now();
    console.error(`[ADMIN BOT] Polling error (#${consecutiveErrors}):`, e.message);
    await new Promise(r => setTimeout(r, 2000));
  } finally {
    pollInFlight = false;
  }

  if (isPollingActive) {
    setTimeout(pollUpdates, 350);
  }
}

// Self-healing internal watchdog: catches any unexpected poll stall & auto-recovers
setInterval(async () => {
  if (!isPollingActive || isShuttingDown) return;
  const idleMs = Date.now() - lastPollCycleAt;
  if (idleMs > 95000) {
    console.warn(`[ADMIN BOT WATCHDOG] Polling stalled for ${Math.round(idleMs / 1000)}s! Resetting poll state...`);
    pollInFlight = false;
    lastPollCycleAt = Date.now();
    try { await tgCall('deleteWebhook', { drop_pending_updates: false }); } catch (e) {}
    pollUpdates();
  }
  if (process.env.GITHUB_ACTIONS === 'true' && consecutiveErrors >= 15) {
    console.error('[ADMIN BOT WATCHDOG] 15 consecutive errors on GitHub Actions. Dispatching replacement and exiting...');
    isShuttingDown = true;
    await triggerNextCloudCycle('error_recovery');
    isPollingActive = false;
    process.exit(1);
  }
}, 30000);

// 24/7 Cloud Handoff on GitHub Actions: run 4h 50m (290m), dispatch replacement BEFORE exiting, hard-exit at 300m
if (process.env.GITHUB_ACTIONS === 'true') {
  const HANDOFF_MS = 290 * 60 * 1000; // 4 hours 50 minutes (GitHub allows 6h max)
  const HARD_EXIT_MS = 300 * 60 * 1000; // 5 hours unconditional failsafe

  setTimeout(async () => {
    console.log('[ADMIN BOT] 4h50m cloud cycle complete. Triggering seamless next cycle while keeping bot alive...');
    isShuttingDown = true;
    await triggerNextCloudCycle('290m_seamless_handoff');
    // Keep polling briefly while the replacement runner queues up, then exit cleanly so queued job starts immediately
    setTimeout(() => {
      isPollingActive = false;
      console.log('[ADMIN BOT] Handing off cleanly to queued cloud runner.');
      process.exit(0);
    }, 3000);
  }, HANDOFF_MS);

  // Unconditional failsafe so this job NEVER hits GitHub's 330m timeout
  setTimeout(() => {
    console.log('[ADMIN BOT] Hard 300m failsafe exit.');
    process.exit(0);
  }, HARD_EXIT_MS);
}

console.log('[ETHITH ADMIN BOT] Starting @ETHITHCOINbot (24/7 Self-Healing GitHub Cloud Sync — Coin & ETHITH Olmos)...');
// Register bot commands including ETHITH Olmos Donation commands
tgCall('setMyCommands', {
  commands: [
    { command: 'start', description: 'Asosiy menyu (Coin & ETHITH Olmos)' },
    { command: 'olmos', description: 'ETHITH Olmos donat o\'tkazish' },
    { command: 'senddiamond', description: 'ETHITH Olmos berish / ayirish' },
    { command: 'sendcoin', description: 'ETHITH Coin o\'tkazish' },
    { command: 'search', description: 'O\'quvchini qidirish' },
    { command: 'top', description: 'Top balanslar (Coin & Olmos)' },
    { command: 'users', description: 'O\'quvchilar ro\'yxati' },
    { command: 'status', description: 'GitHub & MQTT baza holati' },
    { command: 'help', description: 'Barcha buyruqlar qo\'llanmasi' }
  ]
}).catch(() => {});
// Ensure webhook is cleared so getUpdates works reliably
tgCall('deleteWebhook', { drop_pending_updates: false }).then(() => {
  pollUpdates();
});
