/* קופה – personal finance for irregular income. 100% offline, encrypted on-device. */
'use strict';
(() => {
  const APP_VERSION = '3.3';
  const VAULT_KEY = 'kupa.vault';
  const META_KEY = 'kupa.meta';
  const ITER = 310000;
  const PATUR_CEILING_2026 = 122833;

  /* ================= icons (Lucide, ISC license) ================= */
  const ICONS = {"home": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "list": "<path d=\"M3 5h.01\" /> <path d=\"M3 12h.01\" /> <path d=\"M3 19h.01\" /> <path d=\"M8 5h13\" /> <path d=\"M8 12h13\" /> <path d=\"M8 19h13\" />", "chart": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />", "more": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />", "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />", "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "eyeoff": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\" /> <path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\" /> <path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\" /> <path d=\"m2 2 20 20\" />", "chev": "<path d=\"m15 18-6-6 6-6\" />", "back": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />", "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />", "card": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\" /> <line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\" /> <path d=\"M6 14h2\" />", "bank": "<path d=\"M10 18v-7\" /> <path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\" /> <path d=\"M14 18v-7\" /> <path d=\"M18 18v-7\" /> <path d=\"M3 22h18\" /> <path d=\"M6 18v-7\" />", "piggy": "<path d=\"M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z\" /> <path d=\"M16 10h.01\" /> <path d=\"M2 8v1a2 2 0 0 0 2 2h1\" />", "target": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <circle cx=\"12\" cy=\"12\" r=\"6\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" />", "repeat": "<path d=\"m17 2 4 4-4 4\" /> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" /> <path d=\"m7 22-4-4 4-4\" /> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />", "receipt": "<path d=\"M12 17V7\" /> <path d=\"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8\" /> <path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\" />", "brief": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />", "ruler": "<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\" /> <path d=\"m14.5 12.5 2-2\" /> <path d=\"m11.5 9.5 2-2\" /> <path d=\"m8.5 6.5 2-2\" /> <path d=\"m17.5 15.5 2-2\" />", "calc": "<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" /> <line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\" /> <line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\" /> <path d=\"M16 10h.01\" /> <path d=\"M12 10h.01\" /> <path d=\"M8 10h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M8 18h.01\" />", "bag": "<path d=\"M16 10a4 4 0 0 1-8 0\" /> <path d=\"M3.103 6.034h17.794\" /> <path d=\"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z\" />", "tags": "<path d=\"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z\" /> <path d=\"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193\" /> <circle cx=\"10.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" />", "shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />", "save": "<path d=\"M10 18h.01\" /> <path d=\"M12 2v8\" /> <path d=\"m15 7-3 3-3-3\" /> <path d=\"M6 18h.01\" /> <rect x=\"2\" y=\"14\" width=\"20\" height=\"8\" rx=\"2\" />", "book": "<path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />", "compass": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" />", "palette": "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\" /> <circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />", "hourglass": "<path d=\"M5 22h14\" /> <path d=\"M5 2h14\" /> <path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\" /> <path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\" />", "scale": "<path d=\"M12 3v18\" /> <path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\" /> <path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\" /> <path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\" /> <path d=\"M7 21h10\" />", "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "help": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" /> <path d=\"M12 17h.01\" />", "gauge": "<path d=\"m12 14 4-4\" /> <path d=\"M3.34 19a10 10 0 1 1 17.32 0\" />"};
  const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  /* ================= look (theme) – not sensitive, stored outside the vault ================= */
  const LOOK_KEY = 'kupa.look';
  const THEMES = [['indigo', 'אינדיגו', '#4338CA'], ['emerald', 'אמרלד', '#0F7A60'], ['graphite', 'גרפיט', '#334155'], ['rose', 'פטל', '#9D174D'], ['midnight', 'חצות', '#15183A']];
  const readLook = () => { try { return { theme: 'indigo', mode: 'auto', ...JSON.parse(localStorage.getItem(LOOK_KEY) || '{}') }; } catch { return { theme: 'indigo', mode: 'auto' }; } };
  function applyLook(l = readLook()) {
    const r = document.documentElement;
    r.dataset.theme = l.theme; r.dataset.mode = l.theme === 'midnight' ? 'dark' : l.mode;
    const t = THEMES.find((x) => x[0] === l.theme) || THEMES[0];
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t[2];
  }
  applyLook();

  /* ================= utils ================= */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const pad2 = (n) => String(n).padStart(2, '0');
  const isoDate = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const today = () => isoDate(new Date());
  const curMonth = () => today().slice(0, 7);
  const parseD = (ds) => { const [y, m, d] = ds.split('-').map(Number); return new Date(y, m - 1, d); };
  const daysInMonth = (mk) => { const [y, m] = mk.split('-').map(Number); return new Date(y, m, 0).getDate(); };
  const addMonths = (mk, n) => { const [y, m] = mk.split('-').map(Number); const d = new Date(y, m - 1 + n, 1); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`; };
  const addDays = (ds, n) => { const d = parseD(ds); d.setDate(d.getDate() + n); return isoDate(d); };
  const daysBetween = (a, b) => Math.round((parseD(b) - parseD(a)) / 86400000);
  const HEB_MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  const HEB_SHORT = ['ינו׳', 'פבר׳', 'מרץ', 'אפר׳', 'מאי', 'יוני', 'יולי', 'אוג׳', 'ספט׳', 'אוק׳', 'נוב׳', 'דצמ׳'];
  const monthName = (mk) => `${HEB_MONTHS[Number(mk.slice(5, 7)) - 1]} ${mk.slice(0, 4)}`;
  const monthShort = (mk) => HEB_SHORT[Number(mk.slice(5, 7)) - 1];
  const nf0 = new Intl.NumberFormat('he-IL', { maximumFractionDigits: 0 });
  const nf2 = new Intl.NumberFormat('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const round2 = (n) => Math.round(n * 100) / 100;
  const fmtNum = (n, exact) => {
    const a = Math.abs(Number(n) || 0);
    return exact && Math.abs(a - Math.round(a)) >= 0.005 ? nf2.format(a) : nf0.format(Math.round(a));
  };
  const money = (n, exact = false) => {
    n = Number(n) || 0;
    const neg = n < 0 && Math.abs(n) >= 0.5;
    return `<span class="amt">${neg ? '-' : ''}<span class="cur-sym">₪</span>${fmtNum(n, exact)}</span>`;
  };
  const parseSigned = (raw) => { raw = String(raw ?? '').trim(); if (!raw) return NaN; const v = parseAmount(raw); return /^[-−]/.test(raw) ? -v : v; };
  const plainMoney = (n) => (Number(n) < 0 && Math.abs(n) >= 0.5 ? `\u2066-₪${fmtNum(n)}\u2069` : `₪${fmtNum(n)}`);
  const parseAmount = (s) => {
    let t = String(s ?? '').replace(/[^\d.,]/g, '');
    if (!t) return NaN;
    if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) t = t.replace(/,/g, '');          // 6,000 / 12,500.50 → thousands
    else if (/^\d+,\d{1,2}$/.test(t)) t = t.replace(',', '.');                    // 12,5 → decimal comma
    else t = t.replace(/,/g, '');                                                   // anything else: drop commas
    const v = parseFloat(t);
    return Number.isFinite(v) ? round2(v) : NaN;
  };
  // emoji/icon fields are short free text – strip markup characters so they can never break the page
  // icon fields: no markup characters, at most 2 visible symbols, never cut inside an emoji (👨‍👩‍👦 is 8 code units)
  const SEG = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('he', { granularity: 'grapheme' }) : null;
  const brokenText = (t) => /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]|\uFFFD|\u200D$/.test(t);
  const sanEmoji = (v, fb) => {
    let t = String(v ?? '').replace(/[<>&"'`=\\/]/g, '').trim();
    t = SEG ? [...SEG.segment(t)].slice(0, 2).map((g) => g.segment).join('') : Array.from(t).slice(0, 8).join('');
    t = t.slice(0, 24);
    return t && !brokenText(t) ? t : fb;
  };
  const dfDay = new Intl.DateTimeFormat('he-IL', { weekday: 'long', day: 'numeric', month: 'long' });
  const dfShort = new Intl.DateTimeFormat('he-IL', { day: 'numeric', month: 'numeric', year: '2-digit' });
  const dayLabel = (ds) => {
    const t = today();
    if (ds === t) return 'היום';
    if (ds === addDays(t, -1)) return 'אתמול';
    return dfDay.format(parseD(ds));
  };
  const shortDate = (ds) => dfShort.format(parseD(ds));
  const round50 = (n) => Math.max(0, Math.floor(n / 50) * 50);
  const plural = (n, one, many) => (n === 1 ? one : `${n} ${many}`);
  const pct = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);

  const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isStandalone = () => window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
  let toastTimer = null;
  function toast(msg, actionLabel, action, ms = 3500) {
    const t = $('#toast');
    t.innerHTML = `<span>${esc(msg)}</span>${actionLabel ? `<button type="button">${esc(actionLabel)}</button>` : ''}`;
    if (actionLabel) t.querySelector('button').onclick = () => { t.classList.remove('show'); action(); };
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), ms);
  }

  /* ================= crypto vault ================= */
  const te = new TextEncoder();
  const td = new TextDecoder();
  const toB64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  const fromB64 = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));

  async function deriveKey(pin, salt, iter) {
    const base = await crypto.subtle.importKey('raw', te.encode(pin), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function sealState(state, sess) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, sess.key, te.encode(JSON.stringify(state))));
    return { app: 'kupa', v: 1, iter: sess.iter, pinLen: sess.pinLen, salt: toB64(sess.salt), iv: toB64(iv), ct: toB64(ct), savedAt: Date.now() };
  }
  async function openVault(vault, pin) {
    const salt = fromB64(vault.salt);
    const key = await deriveKey(pin, salt, vault.iter);
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(vault.iv) }, key, fromB64(vault.ct));
    return { sess: { key, salt, iter: vault.iter, pinLen: vault.pinLen }, state: JSON.parse(td.decode(pt)) };
  }
  async function newSession(pin) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const key = await deriveKey(pin, salt, ITER);
    return { key, salt, iter: ITER, pinLen: pin.length };
  }
  const readVault = () => { try { return JSON.parse(localStorage.getItem(VAULT_KEY) || 'null'); } catch { return null; } };
  const readMeta = () => { try { return JSON.parse(localStorage.getItem(META_KEY) || '{}'); } catch { return {}; } };
  const writeMeta = (m) => localStorage.setItem(META_KEY, JSON.stringify(m));

  let S = null; // decrypted state (memory only)
  let SESS = null; // { key, salt, iter, pinLen }
  let saveChain = Promise.resolve();
  function persist() {
    if (!S || !SESS) return saveChain;
    const snapshot = S, sess = SESS;
    saveChain = saveChain.then(async () => {
      const vault = await sealState(snapshot, sess);
      localStorage.setItem(VAULT_KEY, JSON.stringify(vault));
    }).catch((e) => { console.error(e); toast('שגיאה בשמירה – בצע גיבוי עכשיו'); });
    return saveChain;
  }

  /* ================= state ================= */
  const DEFAULT_CATS = [
    { id: 'super', n: 'סופר', e: '🛒', t: 'exp' },
    { id: 'food', n: 'אוכל בחוץ', e: '🍔', t: 'exp' },
    { id: 'coffee', n: 'קפה ונשנושים', e: '☕', t: 'exp' },
    { id: 'transport', n: 'תחבורה', e: '🚌', t: 'exp' },
    { id: 'car', n: 'רכב ודלק', e: '⛽', t: 'exp' },
    { id: 'fun', n: 'בילויים', e: '🎉', t: 'exp' },
    { id: 'clothes', n: 'ביגוד', e: '👕', t: 'exp' },
    { id: 'phone', n: 'טלפון ואינטרנט', e: '📱', t: 'exp' },
    { id: 'subs', n: 'מנויים', e: '🔁', t: 'exp' },
    { id: 'study', n: 'לימודים', e: '🎓', t: 'exp' },
    { id: 'home', n: 'דיור וחשבונות', e: '🏠', t: 'exp' },
    { id: 'health', n: 'בריאות', e: '💊', t: 'exp' },
    { id: 'sport', n: 'ספורט', e: '💪', t: 'exp' },
    { id: 'gifts', n: 'מתנות', e: '🎁', t: 'exp' },
    { id: 'tax', n: 'מס / ביטוח לאומי', e: '🏛️', t: 'exp', special: 'tax' },
    { id: 'other', n: 'אחר', e: '📦', t: 'exp' },
    { id: 'payslip', n: 'תלוש (אירועים)', e: '🎪', t: 'inc', src: 'payslip' },
    { id: 'patur', n: 'עוסק פטור', e: '💼', t: 'inc', src: 'patur' },
    { id: 'family', n: 'הורים / מזומן', e: '👨‍👩‍👦', t: 'inc', src: 'family' },
    { id: 'inc_other', n: 'הכנסה אחרת', e: '💰', t: 'inc', src: 'other' },
  ];
  const METHODS = {
    credit: { n: 'אשראי', e: '💳', d: 'יורד בחיוב החודשי של הכרטיס' },
    debit: { n: 'דביט', e: '🏧', d: 'יורד מיד מהעו״ש' },
    cash: { n: 'מזומן', e: '💵', d: 'יורד מהמזומן שבארנק' },
    bit: { n: 'ביט/העברה', e: '📲', d: 'יורד מיד מהעו״ש' },
    check: { n: 'צ׳ק', e: '🧾', d: 'יורד מהחשבון בתאריך הפירעון' },
  };
  const ACC_KINDS = { bank: { n: 'בנק', e: '🏦' }, cash: { n: 'מזומן', e: '💵' }, save: { n: 'חיסכון (לא זמין)', e: '🔒' } };
  const DEFAULT_ACCOUNTS = [
    { id: 'bank', n: 'עו״ש אישי', e: '🏦', kind: 'bank', opening: 0 },
    { id: 'biz', n: 'חשבון עסק', e: '💼', kind: 'bank', opening: 0 },
    { id: 'cash', n: 'מזומן', e: '💵', kind: 'cash', opening: 0 },
  ];
  const ESSENTIAL = ['super', 'transport', 'phone', 'home', 'health', 'study', 'car'];
  const INC_DEFAULT_ACC = { payslip: 'bank', patur: 'biz', family: 'cash', other: 'bank' };

  function freshState() {
    return {
      v: 3,
      settings: {
        salary: 0, opening: 0, openingDate: today(), taxPct: 30, bufferTarget: 3,
        lockSec: 300, lastBackup: 0, budgetMode: 'adaptive', budgetMonth: curMonth(), privacy: false, paturCeiling: PATUR_CEILING_2026, created: Date.now(),
        eventPay: 0, tourDone: false, tipShift: 0,
      },
      categories: DEFAULT_CATS.map((c) => ({ ...c, ...(c.t === 'exp' ? { ess: ESSENTIAL.includes(c.id) } : {}) })),
      tx: [], recv: [], goals: [], goalTx: [], recurring: [], budgets: {}, taxRel: [], budgetLog: [],
      accounts: DEFAULT_ACCOUNTS.map((a) => ({ ...a })),
      cards: [{ id: 'cc1', n: 'אשראי אישי', day: 10, acc: 'bank' }],
      wish: [], taxYears: {},
    };
  }
  function migrate(st) {
    const f = freshState();
    if (!st || typeof st !== 'object') st = {};
    st.settings = { ...f.settings, ...(st.settings || {}) };
    if (!Array.isArray(st.categories) || !st.categories.length) st.categories = f.categories;
    for (const k of ['tx', 'recv', 'goals', 'goalTx', 'recurring', 'taxRel', 'budgetLog', 'wish']) if (!Array.isArray(st[k])) st[k] = [];
    if (!Array.isArray(st.accounts) || !st.accounts.length) st.accounts = f.accounts;
    if (!Array.isArray(st.cards) || !st.cards.length) st.cards = f.cards;
    for (const c of st.cards) if (c.n === 'כרטיס אשראי' && c.acc === 'bank') c.n = 'אשראי אישי';
    if (!st.taxYears || typeof st.taxYears !== 'object') st.taxYears = {};
    for (const r of st.taxRel || []) if (!r.y) r.y = String(r.d || '').slice(0, 4);
    if ((st.v || 1) < 3) {
      // v1/v2 → v3: methods renamed, accounts introduced. Old "card" was ambiguous → debit (no invented pending charges).
      const mm = { card: 'debit', transfer: 'bit', cash: 'cash' };
      const cats = st.categories;
      for (const x of st.tx) {
        if (x.t === 'exp') { x.m = mm[x.m] || 'debit'; x.acc = x.m === 'cash' ? 'cash' : 'bank'; }
        else if (x.t === 'inc') { const c = cats.find((k) => k.id === x.c); x.acc = INC_DEFAULT_ACC[c?.src] || 'bank'; }
      }
      for (const r of st.recurring) r.m = mm[r.m] || 'debit';
      const bank = st.accounts.find((a) => a.id === 'bank'); if (bank && st.settings.opening) bank.opening = st.settings.opening;
      st.v = 3;
    }
    for (const c of st.categories) {
      if (c.ess === undefined && c.t === 'exp') c.ess = ESSENTIAL.includes(c.id);
      const def = DEFAULT_CATS.find((d) => d.id === c.id);
      if (brokenText(String(c.e || ''))) c.e = def ? def.e : '🏷️';
      c.e = sanEmoji(c.e, def ? def.e : '🏷️');
    }
    for (const a of st.accounts) a.e = sanEmoji(a.e, '🏦');
    for (const g of st.goals) g.e = sanEmoji(g.e, '🎯');
    if (!st.budgets || typeof st.budgets !== 'object') st.budgets = {};
    if (!Array.isArray(st.categories) || !st.categories.length) st.categories = f.categories;
    for (const c of st.categories) if (c.id === 'adjust_in' || c.id === 'adjust_out') c.special = 'adjust';
    const ps = st.categories.find((c) => c.id === 'payslip'); if (ps && ps.n === 'משכורת (תלוש)') ps.n = 'תלוש (אירועים)';
    return st;
  }

  /* ================= domain ================= */
  const catById = (id) => S.categories.find((c) => c.id === id) || { id, n: 'לא ידוע', e: '❔', t: 'exp' };
  const isTaxExp = (x) => x.t === 'exp' && catById(x.c).special === 'tax';
  const visibleCats = (t) => S.categories.filter((c) => c.t === t && !c.hidden);
  const accById = (id) => S.accounts.find((a) => a.id === id) || S.accounts[0];
  const cardById = (id) => S.cards.find((c) => c.id === id) || S.cards[0];
  const monthsDiff = (a, b) => (Number(b.slice(0, 4)) - Number(a.slice(0, 4))) * 12 + Number(b.slice(5, 7)) - Number(a.slice(5, 7));
  const addMonthsDate = (ds, n) => { const mk = addMonths(ds.slice(0, 7), n); return `${mk}-${pad2(Math.min(Number(ds.slice(8, 10)), daysInMonth(mk)))}`; };
  // credit purchases in month M are charged on the card's day in month M+1
  const chargeDate = (x) => { const c = cardById(x.card); const mk = addMonths(x.d.slice(0, 7), 1); return `${mk}-${pad2(Math.min(c?.day || 10, daysInMonth(mk)))}`; };
  const isCredit = (x) => x.t === 'exp' && x.m === 'credit';
  function defaultAccFor(t, m, c) {
    if (t === 'inc') return INC_DEFAULT_ACC[catById(c).src] && S.accounts.find((a) => a.id === INC_DEFAULT_ACC[catById(c).src]) ? INC_DEFAULT_ACC[catById(c).src] : S.accounts[0].id;
    if (m === 'cash') return S.accounts.find((a) => a.kind === 'cash')?.id || S.accounts[0].id;
    if (m === 'credit') return cardById().acc;
    return S.accounts.find((a) => a.id === 'bank')?.id || S.accounts.find((a) => a.kind === 'bank')?.id || S.accounts[0].id;
  }

  function monthStats(mk) {
    let inc = 0, exp = 0, reserve = 0, tax = 0;
    const byCat = {};
    for (const x of S.tx) {
      if (x.t === 'xfer' || !x.d.startsWith(mk) || catById(x.c).special === 'adjust') continue;
      if (x.t === 'inc') { inc += x.a; reserve += x.r || 0; }
      else if (isTaxExp(x)) tax += x.a;
      else { exp += x.a; byCat[x.c] = (byCat[x.c] || 0) + x.a; }
    }
    return { inc, exp, reserve, tax, byCat, net: inc - reserve - exp };
  }
  const goalSaved = (gid) => S.goalTx.filter((g) => g.g === gid).reduce((s, g) => s + g.a, 0);
  function accountBalances(asOf = today()) {
    const od = S.settings.openingDate, bal = {};
    for (const a of S.accounts) bal[a.id] = a.opening || 0;
    let pending = 0;
    const byCharge = {};
    const has = (id) => (id in bal ? id : S.accounts[0].id);
    for (const x of S.tx) {
      if (x.d < od || x.d > asOf && !isCredit(x)) continue;
      if (x.t === 'xfer') { bal[has(x.from)] -= x.a; bal[has(x.to)] += x.a; continue; }
      if (x.t === 'inc') { bal[has(x.acc)] += x.a; continue; }
      if (isCredit(x)) {
        const cd = chargeDate(x);
        if (cd <= asOf) bal[has(cardById(x.card).acc)] -= x.a;
        else { pending += x.a; byCharge[cd] = (byCharge[cd] || 0) + x.a; }
        continue;
      }
      bal[has(x.acc)] -= x.a;
    }
    return { bal, pending, byCharge };
  }
  /* Tax reserve is tracked per tax year: reserved (30% of that year's patur income) − paid (for that year) − released. */
  const yearOf = (ds) => String(ds).slice(0, 4);
  const taxYearOf = (x) => x.ty || yearOf(x.d);
  function taxYears() {
    const od = S.settings.openingDate, Y = {};
    const g = (y) => (Y[y] = Y[y] || { y, inc: 0, reserved: 0, paid: 0, released: 0 });
    for (const x of S.tx) {
      if (x.d < od) continue;
      if (x.t === 'inc') { if (catById(x.c).src === 'patur') g(yearOf(x.d)).inc += x.a; if (x.r) g(yearOf(x.d)).reserved += x.r; }
      else if (isTaxExp(x)) g(taxYearOf(x)).paid += x.a;
    }
    for (const r of S.taxRel) g(r.y || yearOf(r.d)).released += r.a;
    g(yearOf(today()));
    for (const o of Object.values(Y)) {
      const meta = (S.taxYears || {})[o.y] || {};
      o.left = Math.max(0, round2(o.reserved - o.paid - o.released));
      o.closed = !!meta.closed; o.still = meta.still || 0;
      o.pct = o.inc > 0 ? Math.round((o.reserved / o.inc) * 100) : S.settings.taxPct;
    }
    return Object.values(Y).sort((a, b) => b.y.localeCompare(a.y));
  }
  function totals() {
    const TY = taxYears();
    const taxPaid = TY.reduce((a, o) => a + o.paid, 0);
    const goals = S.goals.reduce((s, g) => s + goalSaved(g.id), 0);
    const ab = accountBalances();
    const balance = Object.values(ab.bal).reduce((a, b) => a + b, 0);
    const saved = S.accounts.filter((a) => a.kind === 'save').reduce((s2, a) => s2 + (ab.bal[a.id] || 0), 0);
    const real = balance - ab.pending;
    const available = real - saved;
    const released = TY.reduce((a, o) => a + o.released, 0);
    const taxReserve = round2(TY.reduce((a, o) => a + o.left, 0));
    const buffer = available - taxReserve - goals;
    const sal = S.settings.salary;
    return { balance, real, available, saved, pending: ab.pending, byCharge: ab.byCharge, bal: ab.bal, taxReserve, taxPaid, released, goals, buffer, runway: sal > 0 ? buffer / sal : null };
  }
  /* savings = money in "save" accounts (deposit, provident fund…) + money set aside in goals. Not spendable. */
  /* pending credit per card: [{ c, acc, list:[{d,a}] (by charge date), next, due, later }] */
  function cardCharges() {
    const tdy = today(), by = {};
    for (const x of S.tx) {
      if (!isCredit(x)) continue;
      const cd = chargeDate(x);
      if (cd <= tdy) continue;
      const id = x.card && S.cards.some((c) => c.id === x.card) ? x.card : S.cards[0].id;
      ((by[id] = by[id] || {})[cd] = (by[id][cd] || 0) + x.a);
    }
    return S.cards.filter((c) => by[c.id]).map((c) => {
      const list = Object.keys(by[c.id]).sort().map((d) => ({ d, a: by[c.id][d] }));
      return { c, acc: accById(c.acc), list, next: list[0].d, due: list[0].a, later: list.slice(1).reduce((t, q) => t + q.a, 0) };
    }).sort((p, q) => p.next.localeCompare(q.next));
  }
  function savingsAt(asOf) {
    const ab = accountBalances(asOf);
    // an account added later counts its opening balance only from the day it was added (no invented history)
    const acc = S.accounts.filter((a) => a.kind === 'save').reduce((t, a) => t + (ab.bal[a.id] || 0) - (a.since && a.since > asOf ? a.opening || 0 : 0), 0);
    const goals = S.goalTx.filter((g) => g.d <= asOf).reduce((t, g) => t + g.a, 0);
    return { acc, goals, total: acc + goals };
  }
  function savingsSeries(n = 12) {
    const out = [], cm = curMonth(), first = S.settings.openingDate.slice(0, 7);
    for (let i = n - 1; i >= 0; i--) {
      const mk = addMonths(cm, -i);
      if (mk < first) continue;
      const end = i === 0 ? today() : `${mk}-${pad2(daysInMonth(mk))}`;
      out.push({ mk, dep: savingsThisMonth(mk), ...savingsAt(end) });
    }
    return out;
  }
  function savingsThisMonth(cm = curMonth()) {
    const save = new Set(S.accounts.filter((a) => a.kind === 'save').map((a) => a.id));
    let v = 0;
    for (const x of S.tx) if (x.t === 'xfer' && x.d.startsWith(cm)) { if (save.has(x.to) && !save.has(x.from)) v += x.a; if (save.has(x.from) && !save.has(x.to)) v -= x.a; }
    for (const g of S.goalTx) if (g.d.startsWith(cm)) v += g.a;
    return v;
  }
  function essentialMonthly() {
    const first = firstDataMonth(); const arr = [];
    for (let i = 1; i <= 3; i++) { const k = addMonths(curMonth(), -i); if (!first || k < first) break; const st = monthStats(k); arr.push(Object.entries(st.byCat).filter(([c]) => catById(c).ess).reduce((a, [, v]) => a + v, 0)); }
    const avg = arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
    if (avg > 0) return avg;
    const fixed = S.recurring.filter((r) => r.on).reduce((a, r) => a + r.a, 0);
    return Math.max(fixed, (S.settings.salary || 0) * 0.6);
  }
  function eventPay() {
    if (S.settings.eventPay > 0) return S.settings.eventPay;
    const since = addDays(today(), -150);
    const vals = [...S.tx.filter((x) => x.t === 'inc' && catById(x.c).src === 'patur' && x.d >= since).map((x) => x.a), ...S.recv.filter((r) => r.d >= since).map((r) => r.a)].sort((a, b) => a - b);
    return vals.length >= 3 ? vals[Math.floor(vals.length / 2)] : 0;
  }
  function commitments(months = 3) {
    // known future outflows per month: credit charges (incl. installments) + active recurring
    const cs = creditSchedule(), out = [];
    for (let i = 1; i <= months; i++) {
      const mk = addMonths(curMonth(), i);
      let rec = 0;
      for (const r of S.recurring) {
        if (!r.on || (r.start && r.start > mk)) continue;
        if (r.count > 0) {
          const left = recLeft(r), cm = curMonth();
          if (r.start && r.start > cm) { if (monthsDiff(r.start, mk) >= left) continue; }
          else if (i > left - (r.last === cm ? 0 : 1)) continue;
        }
        rec += r.a;
      }
      const inst = S.tx.filter((x) => isCredit(x) && x.g && x.d.startsWith(mk)).reduce((a, x) => a + x.a, 0);
      out.push({ mk, credit: cs[mk] || 0, rec, inst });
    }
    return out;
  }
  function creditSchedule() {
    // future charges by month (incl. installments)
    const tdy = today(), out = {};
    for (const x of S.tx) if (isCredit(x)) { const cd = chargeDate(x); if (cd > tdy) out[cd.slice(0, 7)] = (out[cd.slice(0, 7)] || 0) + x.a; }
    return out;
  }
  function upcomingRecurring(mk) {
    if (mk !== curMonth()) return 0;
    const d = new Date().getDate();
    return S.recurring.filter((r) => r.on && r.last !== mk && (!r.start || r.start <= mk) && Math.min(r.day, daysInMonth(mk)) > d).reduce((s, r) => s + r.a, 0);
  }
  const budgetFor = (mk) => { const s = S.settings; return s.firstMonth === mk && s.firstMonthCap > 0 ? s.firstMonthCap : s.salary; };
  function monthPlan(mk = curMonth()) {
    const sal = budgetFor(mk);
    const st = monthStats(mk);
    const upcoming = upcomingRecurring(mk);
    const dim = daysInMonth(mk);
    const isCur = mk === curMonth();
    const day = isCur ? new Date().getDate() : dim;
    const daysLeft = isCur ? dim - day + 1 : 0;
    const left = sal - st.exp - upcoming;
    return { sal, st, spent: st.exp, upcoming, left, perDay: daysLeft ? left / daysLeft : 0, daysLeft, dim, day, timePct: day / dim };
  }
  function postRecurring() {
    const tdy = today(), cm = curMonth();
    let n = 0;
    for (const r of S.recurring) {
      if (!r.on) continue;
      let mk = r.last ? addMonths(r.last, 1) : r.start;
      let guard = 0;
      while (mk <= cm && guard++ < 36) {
        if (r.count > 0 && (r.done || 0) >= r.count) { r.on = false; break; }
        const ds = `${mk}-${pad2(Math.min(r.day, daysInMonth(mk)))}`;
        if (ds > tdy) break;
        const m = r.m || 'debit';
        S.tx.push({ id: uid(), t: 'exp', a: r.a, c: r.c, d: ds, m, acc: r.acc || defaultAccFor('exp', m), card: m === 'credit' ? (r.card || cardById().id) : undefined, n: r.n, rid: r.id, ts: Date.now() });
        r.last = mk; r.done = (r.done || 0) + 1; n++;
        if (r.count > 0 && r.done >= r.count) { r.on = false; }
        mk = addMonths(mk, 1);
      }
    }
    return n;
  }
  function firstDataMonth() {
    let m = null;
    for (const x of S.tx) { const k = x.d.slice(0, 7); if (!m || k < m) m = k; }
    return m;
  }
  function incomeHistory(n = 6) {
    const cm = curMonth(), first = firstDataMonth();
    const out = [];
    for (let i = n; i >= 1; i--) {
      const mk = addMonths(cm, -i);
      if (!first || mk < first) continue;
      const st = monthStats(mk);
      out.push({ mk, net: st.inc - st.reserve, inc: st.inc, exp: st.exp });
    }
    return out;
  }
  /* Adaptive monthly budget: recalculated at the start of each month.
     base = min(avg net income last 3 months, avg last 6) → reacts fast to a downturn;
     × buffer factor (rebuild the reserve when it is low);
     drops immediately, rises by half the gap per month ("down fast, up slow"). */
  function adaptiveBudget(mk = curMonth()) {
    const first = firstDataMonth();
    const hist = [];
    for (let i = 1; i <= 6; i++) {
      const k = addMonths(mk, -i);
      if (!first || k < first) break;
      const st = monthStats(k);
      hist.push({ mk: k, net: st.inc - st.reserve });
    }
    if (hist.length < 2) return null;
    const avgOf = (arr) => arr.reduce((a, m) => a + m.net, 0) / arr.length;
    const avg3 = avgOf(hist.slice(0, 3)), avg6 = avgOf(hist);
    const base = Math.max(0, Math.min(avg3, avg6));
    const T = totals(), tgt = S.settings.bufferTarget;
    const runway = base > 0 ? T.buffer / base : 0;
    let f = 1, bufNote = '';
    if (T.buffer < 0) { f = 0.8; bufNote = 'המאגר במינוס – הורדנו 20% כדי לצאת ממנו'; }
    else if (runway < 1) { f = 0.88; bufNote = 'המאגר מכסה פחות מחודש – הורדנו 12% כדי לבנות כרית'; }
    else if (runway < tgt) { f = 0.95; bufNote = `המאגר עוד לא ביעד של ${tgt} חודשים – הורדנו 5% כדי להשלים אותו`; }
    const target = base * f;
    const prev = S.settings.salary || 0;
    let amount, dir;
    if (!prev) { amount = target; dir = 'new'; }
    else if (target < prev) { amount = target; dir = 'down'; }
    else { amount = prev + (target - prev) * 0.5; dir = 'up'; }
    amount = round50(amount);
    if (prev && dir !== 'new' && Math.abs(amount - prev) < 100) { amount = prev; dir = 'same'; }
    const fixed = S.recurring.filter((r) => r.on).reduce((a, r) => a + r.a, 0);
    const reasons = [];
    if (dir === 'down') reasons.push(avg3 < avg6 - 50
      ? `ירד ב-${plainMoney(prev - amount)} כי 3 החודשים האחרונים (ממוצע ${plainMoney(avg3)}) חלשים מהממוצע של ${hist.length} חודשים (${plainMoney(avg6)})`
      : `ירד ב-${plainMoney(prev - amount)} כדי להתאים להכנסה נטו הממוצעת (${plainMoney(base)})`);
    if (dir === 'up') reasons.push(`עלה ב-${plainMoney(amount - prev)}: ההכנסות מאפשרות עד ${plainMoney(round50(target))}, אבל עולים בהדרגה – חצי מהפער בכל חודש, כי חודש טוב אחד עוד לא מגמה`);
    if (dir === 'same') reasons.push(`ללא שינוי – ההכנסות האחרונות (ממוצע ${plainMoney(base)}) תואמות את התקציב`);
    if (dir === 'new') reasons.push(`מבוסס על ההכנסה נטו הממוצעת שלך: ${plainMoney(base)}`);
    if (bufNote) reasons.push(bufNote);
    return { mk, amount, prev, target: round50(target), base, avg3, avg6, f, n: hist.length, dir, reasons, fixed, belowFixed: amount < fixed, runway };
  }
  function avgIncome() {
    const first = firstDataMonth(); const arr = [];
    for (let i = 1; i <= 6; i++) { const k = addMonths(curMonth(), -i); if (!first || k < first) break; const st = monthStats(k); arr.push(st.inc - st.reserve); }
    return arr.length ? { avg: arr.reduce((a, b) => a + b, 0) / arr.length, n: arr.length } : null;
  }
  function pendingBudget() {
    const s = S.settings;
    if (s.budgetMode !== 'adaptive' || s.budgetMonth >= curMonth()) return null;
    return adaptiveBudget();
  }
  function setBudget(amount, how, reasons = []) {
    const s = S.settings, cm = curMonth();
    S.budgetLog = S.budgetLog.filter((l) => l.mk !== cm);
    S.budgetLog.push({ mk: cm, a: amount, prev: s.salary, how, why: reasons[0] || '' });
    if (S.budgetLog.length > 24) S.budgetLog.shift();
    s.salary = amount; s.budgetMonth = cm;
  }
  function paturYear(year = today().slice(0, 4)) {
    return S.tx.filter((x) => x.t === 'inc' && catById(x.c).src === 'patur' && x.d.startsWith(year)).reduce((s, x) => s + x.a, 0);
  }
  const recvOpen = () => S.recv.filter((r) => !r.paid);
  const recvOverdue = () => recvOpen().filter((r) => r.due && r.due < today());

  /* ================= recommendations engine ================= */
  function recommendations() {
    const out = [];
    const add = (lvl, ic, t, d, act) => out.push({ lvl, ic, t, d, act });
    const s = S.settings, cm = curMonth();
    const p = monthPlan(cm), T = totals();
    const tdy = today();

    if (!s.salary) add('warn', '🎯', 'קבע תקציב חודשי קבוע', 'בלי סכום קבוע לחודש האפליקציה לא יכולה להגיד לך כמה מותר להוציא. אפשר להתחיל מהערכה ולדייק אחרי חודשיים.', { a: 'page', v: 'money', l: 'לקביעת תקציב' });

    const fixedAll = S.recurring.filter((r) => r.on && (!r.start || r.start <= cm)).reduce((a, r) => a + r.a, 0);
    if (s.salary && fixedAll > s.salary * 0.9) add('bad', '🧱', 'ההוצאות הקבועות אוכלות את כל התקציב', `קבועות: ${plainMoney(fixedAll)} בחודש מול תקציב של ${plainMoney(s.salary)}. לא נשאר כמעט כלום להוצאות משתנות. חייבים לקצץ בקבועות או להגדיל הכנסה.`, { a: 'page', v: 'recurring', l: 'להוצאות הקבועות' });
    if (T.buffer < 0) add('bad', '🚨', 'המאגר במינוס', `הוצאת ${plainMoney(-T.buffer)} יותר ממה שיש לך פנוי (אחרי קופת מס ויעדים). עצור הוצאות לא הכרחיות עד שהמאגר חוזר לאפס.`);
    else if (s.salary && T.runway < 1) add('warn', '🪫', 'המאגר מכסה פחות מחודש', `יש במאגר ${plainMoney(T.buffer)} – פחות מתקציב של חודש אחד. חודש חלש אחד יכניס אותך ללחץ. כדאי להוריד זמנית את התקציב החודשי או להגדיל הכנסה.`);
    else if (s.salary && T.runway >= s.bufferTarget) {
      const excess = T.buffer - s.bufferTarget * s.salary;
      if (excess > 200) add('good', '🌱', `המאגר מלא (${T.runway.toFixed(1)} חודשים)`, `יש ${plainMoney(excess)} מעבר ליעד של ${s.bufferTarget} חודשים. כסף שיושב בעו״ש נשחק באינפלציה – העבר אותו ליעד חיסכון או לחיסכון לטווח ארוך.`, { a: 'page', v: 'goals', l: 'ליעדי חיסכון' });
    }

    if (s.salary) {
      // pace is judged on variable spending only – rent/tuition on the 2nd are not "fast spending"
      const fixedThis = S.tx.filter((x) => x.t === 'exp' && x.rid && x.d.startsWith(cm)).reduce((a, x) => a + x.a, 0);
      const fixedMonth = fixedThis + p.upcoming;
      const varSpent = p.spent - fixedThis, varBudget = p.sal - fixedMonth;
      if (p.left < 0) add('bad', '🛑', 'חרגת מהתקציב החודשי', `הוצאת ${plainMoney(p.spent)} מתוך ${plainMoney(p.sal)}. כל שקל מעכשיו יוצא מהמאגר של החודשים הבאים.`);
      else if (varBudget > 0 && varSpent / varBudget > p.timePct + 0.15 && varSpent / varBudget > 0.3) {
        const proj = (varSpent / p.day) * p.dim;
        add('warn', '⚡', 'קצב ההוצאות המשתנות גבוה', `הוצאת ${pct(varSpent, varBudget)}% מהתקציב להוצאות משתנות (${plainMoney(varBudget)} אחרי הקבועות) ב-${Math.round(p.timePct * 100)}% מהחודש. בקצב הזה יחסרו בערך ${plainMoney(Math.max(0, proj - varBudget))}.`);
      }
    }

    // category budgets
    const st = p.st;
    for (const [cid, b] of Object.entries(S.budgets)) {
      if (!b) continue;
      const sp = st.byCat[cid] || 0;
      const c = catById(cid);
      if (sp > b) add('bad', c.e, `חריגה בתקציב ${c.n}`, `${plainMoney(sp)} מתוך ${plainMoney(b)} (${pct(sp, b)}%).`);
      else if (sp >= b * 0.8) add('warn', c.e, `${c.n}: ${pct(sp, b)}% מהתקציב`, `נשארו ${plainMoney(b - sp)} עד סוף החודש.`);
    }

    // category spikes vs 3-month avg
    const prev = [1, 2, 3].map((i) => addMonths(cm, -i)).filter((mk) => { const f = firstDataMonth(); return f && mk >= f; });
    if (prev.length >= 2) {
      // behaviour only: fixed charges (rent, tuition) and installments of old purchases are not "spikes"
      const varByCat = (mk) => { const o = {}; for (const x of S.tx) if (x.t === 'exp' && !x.rid && !x.g && x.d.startsWith(mk) && x.d <= tdy && !catById(x.c).special) o[x.c] = (o[x.c] || 0) + x.a; return o; };
      const avgBy = {};
      for (const mk of prev) for (const [c, v] of Object.entries(varByCat(mk))) avgBy[c] = (avgBy[c] || 0) + v / prev.length;
      const spikes = Object.entries(varByCat(cm))
        .filter(([c, v]) => !S.budgets[c] && (avgBy[c] || 0) > 80 && v > avgBy[c] * 1.3 && v - avgBy[c] > 100)
        .sort((a, b) => (b[1] - avgBy[b[0]]) - (a[1] - avgBy[a[0]])).slice(0, 2);
      for (const [c, v] of spikes) {
        const cat = catById(c);
        add('warn', cat.e, `${cat.n}: כבר מעל הממוצע`, `החודש ${plainMoney(v)} לעומת ממוצע של ${plainMoney(avgBy[c])} בחודשים האחרונים${p.day < p.dim ? ' – והחודש עוד לא נגמר' : ''}.`);
      }
    }

    // overdraft
    for (const a of S.accounts) {
      const b = T.bal[a.id] || 0;
      if (a.kind === 'bank' && !a.hidden && b < -1) add('bad', '🏦', `${a.n} במינוס ${plainMoney(-b)}`, 'מינוס בעו״ש הוא ההלוואה הכי יקרה שיש (ריבית חובה גבוהה). העבר כסף מחשבון אחר או ממזומן ככל האפשר כבר היום.', { a: 'add-xfer', v: a.id, l: 'להעברה' });
      // cash (or savings) can't really be negative → something wasn't logged
      if (a.kind !== 'bank' && !a.hidden && b < -1) add('warn', a.e, `${a.n}: יתרה של ${plainMoney(b)}?`, a.kind === 'cash' ? 'מזומן לא יכול להיות במינוס – כנראה שכחת לרשום משיכה מכספומט או מזומן שקיבלת. ספור כמה יש בארנק ועדכן.' : 'חשבון חיסכון לא יכול להיות במינוס – כנראה שחסרה הפקדה. בדוק מול הבנק ועדכן.', { a: 'reconcile-acc', v: a.id, l: 'לעדכון היתרה' });
    }
    // tax reserve should physically sit in the business account
    const biz = S.accounts.find((a) => a.id === 'biz' && !a.hidden);
    if (biz && T.taxReserve > 200 && (T.bal.biz || 0) < T.taxReserve - 1) add('info', '🏛️', 'קופת המס גדולה מהיתרה בחשבון העסק', `בקופת המס ${plainMoney(T.taxReserve)}, אבל בחשבון העסק ${plainMoney(T.bal.biz || 0)}. כנראה שחלק מכסף המס כבר יצא. מומלץ להשאיר את כסף המס בחשבון העסק – כך הוא לא "מתערבב" בהוצאות.`);
    // previous tax year still open with money in it
    const prevY = String(Number(cm.slice(0, 4)) - 1), pyo = taxYears().find((o) => o.y === prevY);
    if (pyo && !pyo.closed && pyo.left > 0 && Number(cm.slice(5)) >= 3) add('info', '🏛️', `סגרת את ${prevY} מול רו״ח?`, `בקופת המס של ${prevY} נשארו ${plainMoney(pyo.left)}. אחרי שהדוח השנתי נסגר – רשום מה שעוד צריך לשלם ושחרר את השאר לכסף הפנוי.`, { a: 'tax-close', v: prevY, l: 'לסגירת השנה' });
    // yearly patur ceiling update
    if (Number(cm.slice(5)) <= 2 && (s.paturCeilingYear || 2026) < Number(cm.slice(0, 4)) && S.tx.some((x) => x.t === 'inc' && catById(x.c).src === 'patur')) add('info', '📅', `עדכן את תקרת עוסק פטור ל-${cm.slice(0, 4)}`, 'התקרה מתעדכנת כל ינואר לפי המדד. בדוק באתר רשות המסים ועדכן במסך "עוסק פטור וקופת מס".', { a: 'page', v: 'patur', l: 'לעדכון' });
    // credit charge vs linked account balance
    for (const c of S.cards) {
      const next = S.tx.filter((x) => isCredit(x) && (x.card || S.cards[0].id) === c.id && chargeDate(x) > tdy).map(chargeDate).sort()[0];
      if (!next) continue;
      const due = S.tx.filter((x) => isCredit(x) && (x.card || S.cards[0].id) === c.id && chargeDate(x) === next).reduce((a, x) => a + x.a, 0);
      const bal = T.bal[c.acc] || 0;
      if (due > bal) add('bad', '💳', `ב-${shortDate(next)} יירדו ${plainMoney(due)} – ב${accById(c.acc).n} יש ${plainMoney(bal)}`, `חסרים ${plainMoney(due - bal)}. העבר כסף לחשבון לפני יום החיוב (למשל מהעסק או הפקדת מזומן), אחרת תיכנס למינוס.`, { a: 'add-xfer', v: c.acc, l: 'להעברה' });
    }
    // installments load next month
    if (s.salary) {
      const nm = addMonths(cm, 1);
      const inst = S.tx.filter((x) => isCredit(x) && x.g && x.d.startsWith(nm)).reduce((a, x) => a + x.a, 0);
      if (inst > s.salary * 0.2) add('warn', '🧾', `תשלומים: ${pct(inst, s.salary)}% מהתקציב של החודש הבא`, `${plainMoney(inst)} כבר תפוסים בתשלומים על קניות קודמות. לא לקחת עוד עסקאות בתשלומים עד שזה יורד.`, { a: 'page', v: 'credit', l: 'להתחייבויות' });
    }
    // monthly reconcile
    if (new Date().getDate() <= 7 && (S.settings.lastReconcile || '') < cm && S.tx.length >= 10) add('info', '⚖️', 'התאמה חודשית לבנק', '30 שניות: בדוק שהיתרה בכל חשבון תואמת לבנק ולארנק. סטיות קטנות מצטברות.', { a: 'reconcile-all', v: '', l: 'להתאמה' });
    // wishlist
    const wr = S.wish.filter((w) => !w.done && Date.now() - w.ts >= 48 * 3600000);
    if (wr.length) add('info', '🛍️', `${plural(wr.length, 'משאלה אחת', 'משאלות')} חיכו 48 שעות`, 'עדיין רוצה? החלט עכשיו – קנה בלב שלם או ויתור שנספר כחיסכון.', { a: 'page', v: 'wish', l: 'לרשימה' });
    // emergency fund
    if (s.salary && T.buffer >= 0 && S.tx.length >= 20) {
      const tgt = essentialMonthly() * 3;
      if (T.buffer < tgt * 0.5) add('info', '🛟', 'קרן החירום עוד לא בנויה', `יש ${plainMoney(T.buffer)} מתוך יעד מינימלי של ${plainMoney(tgt)} (3 חודשי הוצאות הכרחיות). עד שהיא מלאה – לא להתחייב לתשלומים ולא להשקיע.`, { a: 'info', v: 'emergency', l: 'מה זה קרן חירום?' });
    }
    // receivables
    const od = recvOverdue();
    if (od.length) add('warn', '⏰', `${plural(od.length, 'תשלום אחד', 'תשלומים')} באיחור`, `חייבים לך ${plainMoney(od.reduce((s2, r) => s2 + r.a, 0))} שעבר מועד התשלום שלהם. כסף שלא גובים בזמן – הסיכוי לקבל אותו יורד. שלח תזכורת היום.`, { a: 'page', v: 'recv', l: 'לרשימת החייבים' });
    const noRc = S.recv.filter((r) => r.paid && catById(r.c).src === 'patur' && !r.rc);
    if (noRc.length) add('info', '🧾', `${plural(noRc.length, 'תשלום אחד', 'תשלומים')} בלי קבלה`, 'כעוסק פטור אתה חייב להוציא קבלה על כל תשלום שקיבלת. סמן "הוצאתי קבלה" אחרי שהנפקת.', { a: 'page', v: 'recv', l: 'לסימון' });

    // patur ceiling
    const py = paturYear();
    if (py > 0) {
      const ceil = s.paturCeiling || PATUR_CEILING_2026;
      const doy = daysBetween(`${tdy.slice(0, 4)}-01-01`, tdy) + 1;
      const proj = (py / doy) * 365;
      if (py >= ceil * 0.8) add('bad', '📈', `${pct(py, ceil)}% מתקרת עוסק פטור`, `מחזור של ${plainMoney(py)} השנה מתוך ${plainMoney(ceil)}. מעבר לתקרה תחויב להיות עוסק מורשה (מע״מ). דבר עם רו״ח עכשיו.`, { a: 'page', v: 'patur', l: 'לפרטים' });
      else if (doy > 60 && proj >= ceil * 0.9) add('warn', '📈', 'בקצב הנוכחי תתקרב לתקרת הפטור', `תחזית לסוף השנה: ${plainMoney(proj)} מתוך ${plainMoney(ceil)}.`, { a: 'page', v: 'patur', l: 'לפרטים' });
      const hasTax = S.tx.some((x) => isTaxExp(x));
      if (!hasTax && py > 3000) add('info', '🏛️', 'יש הכנסות כעוסק פטור – אין תשלומי מס/ביטוח לאומי', 'בדוק שנפתח לך תיק בביטוח לאומי ושיודעים אם נקבעו לך מקדמות. הכסף בקופת המס שמור בדיוק בשביל זה.');
    }

    // goals realism
    for (const g of S.goals) {
      if (!g.deadline || !g.target) continue;
      const saved = goalSaved(g.id);
      if (saved >= g.target) continue;
      const months = Math.max(1, (parseD(g.deadline) - parseD(tdy)) / (86400000 * 30.4));
      const need = (g.target - saved) / months;
      if (s.salary && need > s.salary * 0.3) add('warn', g.e || '🎯', `היעד "${g.n}" לא ריאלי בקצב הזה`, `צריך ${plainMoney(need)} בחודש עד ${shortDate(g.deadline)} – יותר מ-30% מהתקציב החודשי. דחה את התאריך או הקטן את היעד.`);
    }

    // fixed-cost ratio (rent, tuition…) and subscriptions (the cancellable kind)
    if (s.salary && fixedAll > s.salary * 0.6 && fixedAll <= s.salary * 0.9) add('info', '🧱', `הוצאות קבועות: ${pct(fixedAll, s.salary)}% מהתקציב`, `נשארים ${plainMoney(s.salary - fixedAll)} בחודש לכל השאר. בחודש חלש אין הרבה מקום לתמרון – שמור על המאגר.`, { a: 'page', v: 'recurring', l: 'להוצאות הקבועות' });
    const subs = S.recurring.filter((r) => r.on && r.c === 'subs').reduce((s2, r) => s2 + r.a, 0);
    if (subs * 12 >= 600) add('info', '🔁', `מנויים: ${plainMoney(subs * 12)} בשנה`, `${plainMoney(subs)} בחודש על מנויים. עבור על הרשימה ובטל את מה שלא השתמשת בו בחודש האחרון – תמיד אפשר לחדש.`, { a: 'page', v: 'recurring', l: 'למנויים' });

    // cash share
    const cashExp = S.tx.filter((x) => x.t === 'exp' && x.d.startsWith(cm) && x.m === 'cash' && !isTaxExp(x) && catById(x.c).special !== 'adjust').reduce((s2, x) => s2 + x.a, 0);
    if (p.spent > 300 && cashExp / p.spent > 0.4) add('info', '💵', `${pct(cashExp, p.spent)}% מההוצאות במזומן`, 'מזומן הוא המקום שבו כסף "נעלם". תעד מיד כשאתה משלם – גם 12 ₪ על קפה.');

    // logging habit
    if (S.tx.length) {
      const last = S.tx.reduce((m, x) => (!x.rid && x.ts > m ? x.ts : m), 0);
      const days = (Date.now() - last) / 86400000;
      if (days >= 3) add('info', '✍️', `לא תיעדת ${Math.floor(days)} ימים`, 'הוצאות קטנות שלא נרשמות הן בדיוק אלה שמפילות את החודש. 5 שניות להוצאה.');
    }

    // backup
    const since = s.lastBackup ? (Date.now() - s.lastBackup) / 86400000 : Infinity;
    if (S.tx.length >= 10 && since > 14) add('warn', '💾', s.lastBackup ? `הגיבוי האחרון לפני ${Math.floor(since)} ימים` : 'עדיין לא גיבית', 'הנתונים נמצאים רק בטלפון שלך. אם תמחק את האפליקציה או תחליף מכשיר – הם אבודים. גיבוי מוצפן לוקח 10 שניות.', { a: 'page', v: 'backup', l: 'לגיבוי' });

    // positive reinforcement
    const lm = addMonths(cm, -1), lst = monthStats(lm);
    if (lst.inc > 0 && lst.net / lst.inc >= 0.2) add('good', '🏆', `בחודש שעבר חסכת ${pct(lst.net, lst.inc)}% מההכנסה`, `${plainMoney(lst.net)} נכנסו למאגר. זה בדיוק מה שמייצב הכנסה לא קבועה.`);

    const order = { bad: 0, warn: 1, info: 2, good: 3 };
    return out.sort((a, b) => order[a.lvl] - order[b.lvl]);
  }

  /* ================= UI state ================= */
  const ui = { view: 'home', page: null, month: curMonth(), filter: 'all', q: '', acc: '' };
  let lockState = { mode: 'unlock', buf: '', first: '', pinLen: 6, busy: false, err: '' };
  let hiddenAt = 0;
  let lockGraceUntil = 0; // file picker / share sheet hide the page on iOS – don't lock mid-action
  const graceLock = () => { lockGraceUntil = Date.now() + 120000; };

  /* ================= sheets ================= */
  let sheetToken = 0;
  function openSheet(html, mount) {
    const root = $('#sheet-root');
    const token = ++sheetToken;
    root.innerHTML = `<div class="backdrop"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div><button class="sheet-x" type="button" aria-label="סגור">${ic('x')}</button>${html}</div>`;
    const bd = $('.backdrop', root), sh = $('.sheet', root);
    bd.onclick = () => closeSheet();
    $('.sheet-x', sh).onclick = () => closeSheet();
    if (mount) mount(sh);
    requestAnimationFrame(() => { if (token === sheetToken) { bd.classList.add('show'); sh.classList.add('show'); } });
    return sh;
  }
  function closeSheet() {
    const root = $('#sheet-root');
    if (!root.firstChild) return;
    const token = ++sheetToken;
    $('.backdrop', root)?.classList.remove('show');
    $('.sheet', root)?.classList.remove('show');
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    setTimeout(() => { if (token === sheetToken) root.innerHTML = ''; }, 240);
  }
  function confirmSheet(title, text, okLabel = 'אישור', danger = false) {
    return new Promise((resolve) => {
      let done = false;
      const finish = (v) => { if (done) return; done = true; closeSheet(); resolve(v); };
      openSheet(`<h3>${esc(title)}</h3><p class="prose">${esc(text)}</p>
        <button class="btn ${danger ? 'danger' : ''}" data-ok type="button">${esc(okLabel)}</button>
        <button class="btn sec" data-cancel type="button">ביטול</button>`, (sh) => {
        $('[data-ok]', sh).onclick = () => finish(true);
        $('[data-cancel]', sh).onclick = () => finish(false);
        $('.backdrop').onclick = () => finish(false);
        $('.sheet-x', sh).onclick = () => finish(false);
      });
    });
  }

  /* ================= mutations ================= */
  async function commit(msg, undo, ms) {
    render();
    await persist();
    if (msg) toast(msg, undo ? 'ביטול' : null, undo ? async () => { undo(); render(); await persist(); } : null, ms);
  }
  function addTx(tx) {
    const cat = catById(tx.c);
    tx.r = tx.t === 'inc' && cat.src === 'patur' ? round2(tx.a * (S.settings.taxPct / 100)) : 0;
    if (tx.t === 'exp' && cat.special === 'tax' && !tx.ty) tx.ty = yearOf(tx.d);
    S.tx.push(tx);
  }
  function removeTx(id) {
    const i = S.tx.findIndex((x) => x.id === id);
    if (i < 0) return null;
    const [x] = S.tx.splice(i, 1);
    if (x.recv) { const r = S.recv.find((q) => q.id === x.recv); if (r) { r.paid = null; r.txId = null; } }
    return x;
  }

  /* ================= render: lock / onboarding ================= */
  function renderLock() {
    const L = lockState;
    const app = $('#app');
    app.className = '';
    const hasVault = !!readVault();
    if (!hasVault && L.mode === 'unlock') L.mode = 'intro';

    if (L.mode === 'intro') {
      app.innerHTML = `<div class="lock"><img class="logo" src="icon-192.png" alt="">
        <h2>ברוך הבא לקופה</h2><p>ניהול כסף להכנסה לא קבועה – פרטי לגמרי.</p>
        <div class="onb" style="margin:22px 0">
          <div class="feat"><span class="e">🔒</span><div><b>רק אתה.</b> אין שרת, אין חשבון, אין אינטרנט. הנתונים מוצפנים בטלפון עם הקוד שלך.</div></div>
          <div class="feat"><span class="e">🎯</span><div><b>מספר אחד.</b> כמה מותר לך להוציא החודש – גם כשההכנסה קופצת.</div></div>
          <div class="feat"><span class="e">⚡</span><div><b>5 שניות להוצאה.</b> סכום, קטגוריה, נשמר.</div></div>
          <div class="feat"><span class="e">⚠️</span><div><b>חשוב:</b> אם תשכח את הקוד – אין דרך לשחזר את הנתונים בלי גיבוי. זה המחיר של פרטיות אמיתית.</div></div>
        </div>
        ${isIOS() && !isStandalone() ? `<div class="card" style="background:rgba(255,255,255,.1);color:#fff;text-align:right;margin-bottom:14px;max-width:380px;box-shadow:none">
          <b>📲 קודם מתקינים למסך הבית</b><div class="small" style="opacity:.85;margin-top:4px">באייפון, נתונים שמוזנים כאן בספארי <u>לא עוברים</u> לאפליקציה במסך הבית. לחץ על כפתור השיתוף <b>⬆️</b> למטה ← "הוסף למסך הבית", ופתח משם.</div></div>` : ''}
        <button class="btn" data-lk="start" type="button">${isIOS() && !isStandalone() ? 'המשך בכל זאת בספארי' : 'בוא נתחיל'}</button>
        <button class="link" data-lk="restore" type="button">יש לי קובץ גיבוי</button>
        <input type="file" id="restore-file" accept=".json,application/json" hidden>
      </div>`;
      return;
    }
    if (L.mode === 'pinlen') {
      app.innerHTML = `<div class="lock"><h2>בחר אורך קוד</h2><p>6 ספרות מומלץ – קשה פי 100 לניחוש.</p>
        <div class="seg" style="margin:24px 0"><button class="${L.pinLen === 4 ? 'on' : ''}" data-lk="len" data-v="4" type="button">4 ספרות</button><button class="${L.pinLen === 6 ? 'on' : ''}" data-lk="len" data-v="6" type="button">6 ספרות</button></div>
        <button class="btn" data-lk="len-ok" type="button">המשך</button></div>`;
      return;
    }
    if (L.mode === 'money') { renderOnboardMoney(); return; }

    const titles = { unlock: ['הקלד קוד', ''], set1: ['בחר קוד', `${L.pinLen} ספרות. אל תשתמש בתאריך לידה.`], set2: ['הקלד שוב לאישור', ''], restorepin: ['קוד של הגיבוי', 'הקוד שהיה בשימוש כשהגיבוי נוצר'] };
    const [t, sub] = titles[L.mode] || titles.unlock;
    const len = L.mode === 'unlock' ? (readVault()?.pinLen || 6) : L.mode === 'restorepin' ? (L.restoreVault?.pinLen || 6) : L.pinLen;
    const meta = readMeta();
    const lockedFor = meta.lockUntil && meta.lockUntil > Date.now() ? Math.ceil((meta.lockUntil - Date.now()) / 1000) : 0;
    app.innerHTML = `<div class="lock"><img class="logo" src="icon-192.png" alt="">
      <h2>${esc(t)}</h2><p>${esc(sub)}</p>
      <div class="dots" role="img" aria-label="הוקלדו ${L.buf.length} מתוך ${len} ספרות">${Array.from({ length: len }, (_, i) => `<i class="${i < L.buf.length ? 'f' : ''}"></i>`).join('')}</div>
      <div class="pin-err">${L.busy ? 'פותח…' : lockedFor ? `יותר מדי ניסיונות. נסה שוב בעוד ${lockedFor} שניות` : esc(L.err)}</div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-lk="d" data-v="${n}" type="button">${n}</button>`).join('')}
        <button class="ghost" data-lk="${L.mode === 'unlock' ? 'forgot' : 'cancel'}" type="button">${L.mode === 'unlock' ? 'שכחתי' : 'חזרה'}</button>
        <button data-lk="d" data-v="0" type="button">0</button>
        <button class="ghost" data-lk="del" type="button" aria-label="מחק">⌫</button></div>
    </div>`;
    if (lockedFor) setTimeout(() => { if (!S) renderLock(); }, 1000);
  }

  function renderOnboardMoney() {
    $('#app').innerHTML = `<div class="lock" style="justify-content:flex-start;padding-top:calc(40px + var(--safe-t))">
      <h2>עוד רגע מתחילים</h2><p>אפשר לשנות הכול אחר כך בהגדרות.</p>
      <div class="onb" style="margin-top:22px">
        <div class="field"><label>כמה כסף יש לך עכשיו בכל מקום?</label>
          <div class="obacc"><span>🏦 עו״ש אישי</span><input class="in" id="ob-bank" aria-label="יתרה בעו״ש האישי" inputmode="text" placeholder="0"></div>
          <div class="obacc"><span>💼 חשבון עסק</span><input class="in" id="ob-biz" aria-label="יתרה בחשבון העסק" inputmode="text" placeholder="0"></div>
          <div class="obacc"><span>💵 מזומן</span><input class="in" id="ob-cash" aria-label="מזומן" inputmode="text" placeholder="0"></div>
          <div class="help">עו״ש במינוס? כתוב מינוס, למשל ‎-800. פיקדון וגמל מוסיפים אחר כך במסך "חשבונות".</div></div>
        <div class="field"><label>אילו כרטיסי אשראי יש לך?</label>
          <div class="obcard"><label class="check"><input type="checkbox" id="ob-cc1" checked> 💳 אשראי אישי <small>(יורד מהעו״ש האישי)</small></label><span class="obday">חיוב ב-<input class="in" id="ob-cc1d" inputmode="numeric" value="10" aria-label="יום חיוב אשראי אישי"></span></div>
          <div class="obcard"><label class="check"><input type="checkbox" id="ob-cc2"> 💳 אשראי עסקי <small>(יורד מחשבון העסק)</small></label><span class="obday">חיוב ב-<input class="in" id="ob-cc2d" inputmode="numeric" value="10" aria-label="יום חיוב אשראי עסקי"></span></div>
          <div class="help">יום החיוב מופיע בפירוט האשראי (בדרך כלל 2, 10 או 15). קנייה בכרטיס העסקי תרד מחשבון העסק, ובאישי – מהעו״ש.</div></div>
        <div class="field"><label for="ob-avg">כמה אתה מרוויח בחודש בממוצע? (הערכה)</label><input class="in" id="ob-avg" inputmode="decimal" placeholder="למשל 6,000"><div class="help">כולל תלוש, עוסק פטור וכסף מההורים.</div></div>
        <div class="field"><label for="ob-sal">תקציב לחודש הראשון</label><input class="in" id="ob-sal" inputmode="decimal" placeholder="תחושב אוטומטית"><div class="help">כמה מותר לך להוציא בחודש מלא. נציע 80% מהממוצע. אם נשאר רק חלק מהחודש – נקטין לפי הימים שנשארו. מהחודש הבא האפליקציה תחשב לבד לפי ההכנסות האמיתיות שלך – ותעדכן כלפי מטה מהר אם ההכנסה יורדת.</div></div>
        <button class="btn" data-lk="money-ok" type="button" style="margin-top:8px">יאללה, מתחילים</button>
        <button class="btn sec" data-lk="money-skip" type="button">דלג בינתיים</button>
      </div></div>`;
    let touched = false;
    $('#ob-sal').addEventListener('input', () => { touched = true; });
    $('#ob-avg').addEventListener('input', (e) => { if (touched) return; const v = parseAmount(e.target.value); $('#ob-sal').value = v > 0 ? round50(v * 0.8) : ''; });
  }

  async function lockAction(act, el) {
    const L = lockState;
    if (act === 'start') { L.mode = 'pinlen'; return renderLock(); }
    if (act === 'len') { L.pinLen = Number(el.dataset.v); return renderLock(); }
    if (act === 'len-ok') { L.mode = 'set1'; L.buf = ''; L.err = ''; return renderLock(); }
    if (act === 'restore') { $('#restore-file').click(); return; }
    if (act === 'cancel') { L.mode = readVault() ? 'unlock' : 'intro'; L.buf = ''; L.err = ''; return renderLock(); }
    if (act === 'forgot') {
      const ok = await confirmSheet('שכחת את הקוד?', 'הנתונים מוצפנים עם הקוד – אין דלת אחורית. אפשר רק למחוק הכול ולהתחיל מחדש, ואז לשחזר מקובץ גיבוי (עם הקוד של הגיבוי).', 'מחק הכול והתחל מחדש', true);
      if (ok) { const ok2 = await confirmSheet('בטוח?', 'כל הנתונים שבטלפון יימחקו לצמיתות.', 'כן, מחק', true); if (ok2) wipeAll(); }
      return;
    }
    if (act === 'money-ok' || act === 'money-skip') {
      if (act === 'money-ok') {
        for (const id of ['bank', 'biz', 'cash']) { const v = parseSigned($('#ob-' + id).value); const a = S.accounts.find((x) => x.id === id); if (a && Number.isFinite(v)) a.opening = v; }
        const dayOf = (id) => Math.min(28, Math.max(1, parseInt($(id).value, 10) || 10));
        const cards = [];
        if ($('#ob-cc1').checked) cards.push({ id: 'cc1', n: 'אשראי אישי', day: dayOf('#ob-cc1d'), acc: 'bank' });
        if ($('#ob-cc2').checked) cards.push({ id: 'cc2', n: 'אשראי עסקי', day: dayOf('#ob-cc2d'), acc: 'biz' });
        if (cards.length) S.cards = cards;
        const sal = parseAmount($('#ob-sal').value);
        if (sal > 0) {
          setBudget(sal, 'manual', ['הערכה ראשונית – מהחודש הבא האפליקציה תחשב לבד']);
          const cm = curMonth(), dim = daysInMonth(cm), d = new Date().getDate();
          if (d > 3) {
            S.settings.firstMonth = cm;
            S.settings.firstMonthCap = round50((sal * (dim - d + 1)) / dim);
            S.budgetLog[S.budgetLog.length - 1].why = `חודש ראשון: רק ל-${dim - d + 1} הימים שנשארו (${plainMoney(sal)} לחודש מלא)`;
          }
        }
      }
      S.settings.openingDate = today();
      await persist();
      lockState.mode = 'unlock';
      ui.view = 'home';
      render();
      if (!S.settings.tourDone) setTimeout(() => startTour(), 350);
      return;
    }
    if (act === 'del') { L.buf = L.buf.slice(0, -1); L.err = ''; return updateDots(); }
    if (act === 'd') return pinDigit(el.dataset.v);
  }

  function updateDots() {
    const dots = $$('.dots i');
    if (!dots.length) return renderLock();
    dots.forEach((d, i) => d.classList.toggle('f', i < lockState.buf.length));
    $('.dots')?.setAttribute('aria-label', `הוקלדו ${lockState.buf.length} מתוך ${dots.length} ספרות`);
    const er = $('.pin-err'); if (er) er.textContent = lockState.busy ? 'פותח…' : lockState.err;
  }
  async function pinDigit(dg) {
    const L = lockState;
    if (L.busy) return;
    const meta = readMeta();
    if (L.mode === 'unlock' && meta.lockUntil && meta.lockUntil > Date.now()) return;
    const len = L.mode === 'unlock' ? (readVault()?.pinLen || 6) : L.mode === 'restorepin' ? (L.restoreVault?.pinLen || 6) : L.pinLen;
    if (L.buf.length >= len) return;
    L.buf += dg; L.err = '';
    updateDots();
    if (L.buf.length < len) return;
    const pin = L.buf;

    if (L.mode === 'set1') { L.first = pin; L.buf = ''; L.mode = 'set2'; return setTimeout(renderLock, 120); }
    if (L.mode === 'set2') {
      if (pin !== L.first) { L.buf = ''; L.first = ''; L.mode = 'set1'; L.err = 'הקודים לא תואמים – נסה שוב'; return shakeAnd(renderLock); }
      L.busy = true; renderLock();
      SESS = await newSession(pin);
      S = L.pendingState ? migrate(L.pendingState) : freshState();
      L.pendingState = null;
      await persist();
      writeMeta({});
      L.busy = false; L.buf = ''; L.first = '';
      if (S.tx.length) { L.mode = 'unlock'; afterUnlock(); toast('הגיבוי שוחזר'); return; }
      L.mode = 'money';
      return renderLock();
    }
    if (L.mode === 'restorepin') {
      L.busy = true; renderLock();
      try {
        const { state } = await openVault(L.restoreVault, pin);
        L.pendingState = state; L.restoreVault = null;
        L.busy = false; L.buf = ''; L.mode = 'pinlen';
        toast('הגיבוי נפתח – עכשיו בחר קוד חדש למכשיר');
        return renderLock();
      } catch {
        L.busy = false; L.buf = ''; L.err = 'קוד שגוי לגיבוי הזה';
        return shakeAnd(renderLock);
      }
    }
    // unlock
    L.busy = true; renderLock();
    try {
      const { sess, state } = await openVault(readVault(), pin);
      SESS = sess; S = migrate(state);
      writeMeta({});
      L.busy = false; L.buf = '';
      afterUnlock();
    } catch {
      const m = readMeta();
      m.fails = (m.fails || 0) + 1;
      if (m.fails >= 5) m.lockUntil = Date.now() + Math.min(3600, 30 * 2 ** (m.fails - 5)) * 1000;
      writeMeta(m);
      L.busy = false; L.buf = ''; L.err = `קוד שגוי${m.fails >= 3 ? ` (${m.fails} ניסיונות)` : ''}`;
      shakeAnd(renderLock);
    }
  }
  function shakeAnd(fn) {
    fn();
    const d = $('.dots');
    if (d) { d.classList.add('shake'); setTimeout(() => d.classList.remove('shake'), 400); }
    if (navigator.vibrate) navigator.vibrate(120);
  }
  const WHATS_NEW = ['אשראי אישי ועסקי – כל כרטיס יורד מהחשבון שלו, בחירה בלחיצה', 'בבית: מה יורד מכל כרטיס, מתי ומאיזה חשבון', 'קופת מס לפי שנה + "סגירת שנה" ושחרור היתרה (סכום או אחוז)', 'מסך חסכונות ויעדים עם גרף הצטברות', '52 טיפים לפי נושא + ספריית טיפים'];
  const WHATS_NEW_OLD = ['גלילה והקלדת קוד מהירה – תוקנו', 'בחירת חשבון (אישי / עסק) גלויה מיד בכל הוצאה', 'עיצוב חדש + 5 ערכות צבעים (עוד ← מראה)', 'התראות חדשות: חשבון במינוס, כסף המס בחשבון העסק', 'סכומים עם פסיק (6,000) נקלטים נכון'];
  function afterUnlock() {
    const n = postRecurring();
    const seen = S.settings.seenVersion;
    const needBizCard = !S.cards.some((k) => k.acc === 'biz') && S.accounts.some((a) => a.id === 'biz' && !a.hidden);
    S.settings.seenVersion = APP_VERSION;
    if (seen !== APP_VERSION && S.settings.tourDone && (seen || S.tx.length)) setTimeout(() => openSheet(`<h3>מה חדש בגרסה ${APP_VERSION}</h3><ul class="prose" style="padding-inline-start:20px;margin:0 0 14px">${WHATS_NEW.map((w) => `<li style="margin-bottom:6px">${esc(w)}</li>`).join('')}</ul>${seen && seen < '3.2' ? `<div class="h2" style="margin-top:4px"><span>וגם מהעדכון הקודם</span></div><ul class="prose" style="padding-inline-start:20px;margin:0 0 14px">${WHATS_NEW_OLD.map((w) => `<li style="margin-bottom:6px">${esc(w)}</li>`).join('')}</ul>` : ''}${needBizCard ? '<button class="btn sec" data-wnbiz type="button" style="margin-bottom:10px">💳 + הוספת כרטיס אשראי עסקי</button>' : ''}<button class="btn" data-x type="button">מעולה</button>`, (sh) => {
      $('[data-x]', sh).onclick = () => closeSheet();
      const wb = $('[data-wnbiz]', sh); if (wb) wb.onclick = () => { closeSheet(); setTimeout(() => cardSheet(null), 280); };
    }), 400);
    if (seen !== APP_VERSION) persist();
    if (S.settings.budgetMode === 'adaptive' && S.settings.budgetMonth < curMonth() && !adaptiveBudget()) { S.settings.budgetMonth = curMonth(); persist(); }
    if (n) persist();
    ui.view = 'home'; ui.page = null; ui.month = curMonth();
    document.body.classList.toggle('privacy', !!S.settings.privacy);
    render();
    if (n) toast(`נרשמו ${n} חיובים קבועים`);
  }
  function lock() {
    closeSheet();
    S = null; SESS = null;
    lockState = { mode: 'unlock', buf: '', first: '', pinLen: 6, busy: false, err: '' };
    document.body.classList.remove('privacy');
    render();
  }
  function wipeAll() {
    localStorage.removeItem(VAULT_KEY);
    localStorage.removeItem(META_KEY);
    S = null; SESS = null;
    lockState = { mode: 'intro', buf: '', first: '', pinLen: 6, busy: false, err: '' };
    render();
  }

  /* ================= render: main ================= */
  function render() {
    if (!S) return renderLock();
    const app = $('#app');
    app.className = 'main';
    let body = '';
    if (ui.page) body = PAGES[ui.page]();
    else body = ({ home: viewHome, tx: viewTx, insights: viewInsights, more: viewMore })[ui.view]();
    app.innerHTML = body + tabBar();
    if (ui.page === 'calc') calcUpdate();
  }
  function tabBar() {
    const t = (v, i, l) => `<button class="tab ${!ui.page && ui.view === v ? 'on' : ''}" data-act="nav" data-v="${v}" type="button" ${!ui.page && ui.view === v ? 'aria-current="page"' : ''}>${ic(i)}${l}</button>`;
    return `<nav class="tabs" aria-label="ניווט ראשי"><div class="tabs-in">${t('home', 'home', 'בית')}${t('tx', 'list', 'תנועות')}<button class="fab" data-act="add" type="button" aria-label="הוספת תנועה">${ic('plus')}</button>${t('insights', 'chart', 'תובנות')}${t('more', 'more', 'עוד')}</div></nav>`;
  }
  const head = (title, sub, right = '') => `<header class="top"><div><h1>${title}</h1>${sub ? `<div class="sub">${sub}</div>` : ''}</div><div style="display:flex;gap:8px">${right}</div></header>`;
  const pageHead = (title) => `<header class="top"><div><button class="back" data-act="back" type="button">${ic('back')} חזרה</button><h1>${esc(title)}</h1></div></header>`;
  function alertHtml(r) {
    return `<div class="alert ${r.lvl}"><div class="ic">${r.ic}</div><div><div class="t">${esc(r.t)}</div><div class="d">${esc(r.d)}</div>${r.act ? `<button class="act" data-act="${r.act.a}" data-v="${r.act.v}" type="button">${esc(r.act.l)} ←</button>` : ''}</div></div>`;
  }
  function txRow(x) {
    if (x.t === 'xfer') {
      return `<button class="row" data-act="edit-tx" data-v="${x.id}" type="button"><span class="em" aria-hidden="true">🔁</span><span class="mid"><div class="t">${esc(x.n || 'העברה')}</div><div class="d">${esc(accById(x.from).n)} ← ${esc(accById(x.to).n)}</div></span><span class="end muted">${money(x.a, true)}</span></button>`;
    }
    const c = catById(x.c);
    const title = x.n || c.n;
    let how = '';
    if (x.t === 'exp' && x.m === 'credit') { const cd = chargeDate(x); how = cd > today() ? `💳 יורד ב-${shortDate(cd)}` : '💳 אשראי'; }
    else if (x.t === 'exp' && x.m) how = `${METHODS[x.m]?.n || ''}${x.m !== 'cash' && S.accounts.length > 2 ? ' · ' + accById(x.acc).n : ''}`;
    else if (x.t === 'inc') how = `← ${accById(x.acc).n}`;
    const sub = [c.special === 'adjust' ? 'לא נספר כהוצאה/הכנסה' : x.n ? c.n : '', how, x.rid ? 'קבוע' : '', x.r ? `הופרש ${plainMoney(x.r)} למס` : '']
      .filter(Boolean).map(esc).join(' · ');
    return `<button class="row" data-act="edit-tx" data-v="${x.id}" type="button"><span class="em" aria-hidden="true">${c.e}</span><span class="mid"><div class="t">${esc(title)}</div><div class="d">${sub || shortDate(x.d)}</div></span><span class="end ${x.t === 'inc' ? 'inc' : ''}">${x.t === 'inc' ? '+' : ''}${money(x.a, true)}</span></button>`;
  }

  function viewHome() {
    const s = S.settings, p = monthPlan(), T = totals();
    const h = new Date().getHours();
    const greet = h < 5 ? 'לילה טוב' : h < 12 ? 'בוקר טוב' : h < 17 ? 'צהריים טובים' : h < 21 ? 'ערב טוב' : 'לילה טוב';
    const right = `<button class="icon-btn" data-act="privacy" type="button" aria-label="${s.privacy ? 'הצג סכומים' : 'הסתר סכומים'}" aria-pressed="${!!s.privacy}">${ic(s.privacy ? 'eyeoff' : 'eye')}</button><button class="icon-btn" data-act="lock" type="button" aria-label="נעל את האפליקציה">${ic('lock')}</button>`;
    let hero, proposal = '';
    const pb = pendingBudget();
    if (pb) {
      const nm = HEB_MONTHS[new Date().getMonth()];
      proposal = `<div class="propose"><div class="k">📅 תקציב מוצע ל${nm}</div>
        <div class="v">${money(pb.amount)} <span class="was">${pb.prev ? `היה ${money(pb.prev)}` : ''}</span></div>
        <ul>${pb.reasons.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
        ${pb.belowFixed ? `<div class="hero-warn" style="color:var(--bad);background:var(--bad-bg)">⚠️ התקציב נמוך מההוצאות הקבועות (${plainMoney(pb.fixed)}). צריך לקצץ בקבועות.</div>` : ''}
        <div class="btn-row" style="margin-top:10px"><button class="btn" data-act="budget-accept" data-v="${pb.amount}" type="button">אשר ${plainMoney(pb.amount)}</button>${pb.prev ? `<button class="btn sec" data-act="budget-keep" type="button">השאר ${plainMoney(pb.prev)}</button>` : ''}</div>
        <button class="details-toggle" data-act="page" data-v="money" type="button">קבע סכום אחר ←</button></div>`;
    }
    if (!s.salary) {
      hero = pb ? '' : `<div class="hero"><div class="lbl">עוד לא קבעת תקציב חודשי</div><div class="big" style="font-size:26px;margin:8px 0">כמה מותר לך להוציא בחודש?</div>
        <button class="btn" style="background:#fff;color:var(--hero-a);margin-top:10px" data-act="page" data-v="money" type="button">קבע תקציב חודשי</button></div>`;
    } else {
      const spentPct = Math.min(100, pct(p.spent + p.upcoming, p.sal));
      const short = T.buffer < p.left && p.left > 0;
      hero = `<div class="hero"><button class="hero-q" data-act="explain" type="button" aria-label="איך זה מחושב">${ic('help')}</button><div class="lbl">נשאר להוציא ב${HEB_MONTHS[new Date().getMonth()]} · עוד ${p.daysLeft} ימים</div>
        <div class="big ${p.left < 0 ? 'neg' : ''}">${money(p.left)}</div>
        <div class="meta"><span>≈ <b>${money(Math.max(0, p.perDay))}</b> ליום</span><span>≈ <b>${money(Math.max(0, p.perDay * Math.min(7, p.daysLeft)))}</b> לשבוע</span></div>
        <div class="bar"><i class="${p.left < 0 ? 'over' : ''}" style="width:${spentPct}%"></i></div>
        <div class="bar-marker"><span style="right:${Math.round(p.timePct * 100)}%"></span></div>
        <div class="meta plain" style="margin-top:12px"><span>הוצאת ${money(p.spent)} מתוך תקציב ${money(p.sal)}</span>${p.upcoming ? `<span>+ ${money(p.upcoming)} קבועות בדרך</span>` : ''}</div>
        ${(() => { const l = S.budgetLog.find((x) => x.mk === curMonth()); return l && l.why ? `<div class="meta plain note">📅 ${esc(l.why)}</div>` : ''; })()}
        ${short ? `<div class="hero-warn">⚠️ אבל בפועל יש לך רק ${money(Math.max(0, T.buffer))} פנויים במאגר. התקציב החודשי לא מכוסה במלואו – אל תוציא יותר מזה.</div>` : ''}</div>`;
    }
    const open = recvOpen(), od = recvOverdue();
    const ai = avgIncome();
    const fixedSpent = S.tx.filter((x) => x.t === 'exp' && x.rid && x.d.startsWith(curMonth())).reduce((a, x) => a + x.a, 0);
    const fixedAll = S.recurring.filter((r) => r.on && (!r.start || r.start <= curMonth())).reduce((a, r) => a + r.a, 0);
    const runwayTxt = T.buffer < 0 ? 'במינוס' : s.salary ? `מכסה ${T.runway.toFixed(1)} חודשים` : '';
    const accChipsHtml = accountTree().map(({ a, lvl }) => `<div class="accline ${lvl ? 'child' : ''}"><span>${a.e} ${esc(a.n)}</span><b class="${(T.bal[a.id] || 0) < 0 ? 'bad' : ''}">${money(T.bal[a.id] || 0)}</b></div>`).join('') +
      (T.pending ? `<div class="accline neg"><span>💳 אשראי שעוד יחויב</span><b>${money(-T.pending)}</b></div>` : '');
    const ccs = cardCharges(), ccLater = ccs.reduce((t, q) => t + q.later, 0);
    const snap = `<div class="h2"><span>הכסף שלך</span><button data-act="page" data-v="accounts" type="button">חשבונות</button></div>
    <div class="card section money-card">
      <div class="k">כמה יש לך באמת ${infoBtn('real')}</div>
      <div class="v">${money(T.real)}</div>
      <div class="acclines">${accChipsHtml}</div>
      ${T.saved ? `<div class="kv sub" style="margin-top:6px"><span>🔒 מתוכו בחשבונות חיסכון (לא זמין)</span><b>${money(T.saved)}</b></div>` : ''}
      <div class="kv sub" style="margin-top:${T.saved ? 0 : 6}px"><span>פנוי אחרי קופת מס ויעדים ${infoBtn('buffer')}${runwayTxt ? ` <i class="hint-i">${runwayTxt}</i>` : ''}</span><b class="${T.buffer < 0 ? 'bad' : ''}">${money(T.buffer)}</b></div>
    </div>
    ${ccs.length ? `<div class="card section credit-box" data-act="page" data-v="credit" role="link" tabindex="0"><div class="k">💳 ${ccs.length > 1 ? 'חיובי אשראי קרובים' : 'חיוב אשראי הבא'} ${infoBtn('credit')}</div>${ccs.map((q) => `<div class="cc-line"><span class="cc-n"><b>${esc(q.c.n)}</b><span class="small muted">ב-${shortDate(q.next)} · מ${esc(q.acc.n)}</span></span><span class="v">${money(q.due)}</span></div>`).join('')}${ccLater > 0 ? `<div class="small muted">ועוד ${money(ccLater)} בחיובים הבאים (תשלומים)</div>` : ''}</div>` : ''}
    <div class="h2"><span>החודש</span></div><div class="card section snap">
      <div class="kv"><span>💰 נכנס החודש</span><b class="good">${money(p.st.inc)}</b></div>
      <div class="kv sub"><span>ממוצע חודשי נטו${ai ? ` (${ai.n} ח׳)` : ''}</span><b>${ai ? money(ai.avg) : '—'}</b></div>
      <div class="kv"><span>🧾 הוצאת החודש</span><b>${money(p.spent)}</b></div>
      <div class="kv sub"><span>מתוכן קבועות</span><b>${money(fixedSpent)}</b></div>
      <div class="kv sub"><span>מתוכן משתנות</span><b>${money(p.spent - fixedSpent)}</b></div>
      <div class="kv sub"><span>🔁 סך הוצאות קבועות בחודש</span><b>${money(fixedAll)}</b></div>
    </div>`;
    const sv = savingsAt(today()), dm = savingsThisMonth();
    const savingsCard = `<div class="card section savings-mini" data-act="page" data-v="savings" role="link" tabindex="0">
      <div><div class="k">🔒 חסכונות ויעדים</div><div class="v">${money(sv.total)}</div></div>
      <div class="small ${dm > 0 ? 'good' : 'muted'}">${sv.total || dm ? (dm > 0 ? `+${plainMoney(dm)} החודש` : 'לא הופקד החודש') : 'התחל לחסוך ←'}</div></div>`;
    const cards = `<div class="grid2">
      <button class="card" style="text-align:right" data-act="page" data-v="recv" type="button"><div class="k">⏳ חייבים לי</div><div class="v">${money(open.reduce((a, r) => a + r.a, 0))}</div><div class="s ${od.length ? 'bad' : ''}">${od.length ? (od.length === 1 ? 'אחד באיחור' : `${od.length} באיחור`) : plural(open.length, 'תשלום פתוח אחד', 'פתוחים')}</div></button>
      <button class="card" style="text-align:right" data-act="page" data-v="patur" type="button"><div class="k">🏛️ קופת מס</div><div class="v">${money(T.taxReserve)}</div><div class="s">שמור, לא להוצאה</div></button>
    </div>`;
    let close = '';
    if (new Date().getDate() <= 5) {
      const lm = addMonths(curMonth(), -1), ls = monthStats(lm);
      if (ls.inc || ls.exp) {
        const lb = budgetFor(lm), diff = lb ? lb - ls.exp : null;
        close = `<div class="h2"><span>סיכום ${HEB_MONTHS[Number(lm.slice(5)) - 1]}</span><button data-act="month-review" data-v="${lm}" type="button">לפירוט</button></div>
        <div class="card section"><div class="kv"><span>נכנס (נטו אחרי קופת מס)</span><b class="good">${money(ls.inc - ls.reserve)}</b></div>
        <div class="kv"><span>הוצאת</span><b>${money(ls.exp)}</b></div>
        <div class="kv"><span>${ls.net >= 0 ? 'נכנס למאגר' : 'יצא מהמאגר'}</span><b class="${ls.net >= 0 ? 'good' : 'bad'}">${money(Math.abs(ls.net))}</b></div>
        ${diff != null ? `<div class="small ${diff >= 0 ? 'good' : 'bad'}" style="margin-top:6px">${diff >= 0 ? `עמדת בתקציב וחסכת ממנו ${plainMoney(diff)} 👏` : `חרגת מהתקציב ב-${plainMoney(-diff)}`}</div>` : ''}
        <div class="small muted" style="margin-top:6px">זה הזמן לטקס החודשי: תובנות ← תקציב ← יעדים ← חייבים ← גיבוי.</div></div>`;
      }
    }
    const recs = recommendations();
    const recHtml = recs.length ? `<div class="h2"><span>מה כדאי לעשות</span>${recs.length > 2 ? `<button data-act="nav" data-v="insights" type="button">הכל (${recs.length})</button>` : ''}</div>${recs.slice(0, 2).map(alertHtml).join('')}` : '';
    const recent = S.tx.filter((x) => x.d <= today()).sort((a, b) => (b.d + b.ts).localeCompare(a.d + a.ts)).slice(0, 6);
    const recentHtml = `<div class="h2"><span>אחרונות</span>${S.tx.length ? '<button data-act="nav" data-v="tx" type="button">הכל</button>' : ''}</div>` +
      (recent.length ? `<div class="list">${recent.map(txRow).join('')}</div>` : `<div class="list"><div class="empty">עוד אין תנועות.<br>לחץ על <b>+</b> למטה כדי לרשום הוצאה ראשונה.</div></div>`);
    return head(greet, monthName(curMonth()), right) + proposal + hero + close + snap + recHtml + savingsCard + cards + tipHtml() + recentHtml;
  }

  function monthSwitcher() {
    return `<div class="month"><button data-act="month" data-v="-1" type="button" aria-label="חודש קודם">${ic('chev', 'flip')}</button><div class="m" aria-live="polite">${monthName(ui.month)}</div><button data-act="month" data-v="1" type="button" aria-label="חודש הבא" ${ui.month >= curMonth() ? 'disabled style="opacity:.3"' : ''}>${ic('chev')}</button></div>`;
  }
  function txFiltered() {
    const q = ui.q.trim().toLowerCase();
    let list = S.tx.filter((x) => x.d.startsWith(ui.month));
    if (ui.filter !== 'all') list = list.filter((x) => x.t === ui.filter);
    if (ui.acc === 'credit') list = list.filter(isCredit);
    else if (ui.acc) list = list.filter((x) => (x.t === 'xfer' ? x.from === ui.acc || x.to === ui.acc : !isCredit(x) && x.acc === ui.acc));
    if (q) list = list.filter((x) => (x.n || '').toLowerCase().includes(q) || catById(x.c).n.includes(q) || String(x.a).includes(q));
    return { list: list.sort((a, b) => (b.d + b.ts).localeCompare(a.d + a.ts)), q };
  }
  function txListHtml(list, q) {
    if (!list.length) return `<div class="list"><div class="empty">${q ? 'לא נמצאו תוצאות' : 'אין תנועות בחודש הזה'}</div></div>`;
    const groups = {};
    for (const x of list) (groups[x.d] = groups[x.d] || []).push(x);
    return Object.keys(groups).map((d) => {
      const daySum = groups[d].filter((x) => x.t === 'exp').reduce((s, x) => s + x.a, 0);
      return `<div class="day-h" role="heading" aria-level="3"><span>${dayLabel(d)}</span><span>${daySum ? money(-daySum) : ''}</span></div><div class="list">${groups[d].map(txRow).join('')}</div>`;
    }).join('');
  }
  function viewTx() {
    const { list, q } = txFiltered();
    const st = monthStats(ui.month);
    const f = (v, l) => `<button class="${ui.filter === v ? 'on' : ''}" data-act="filter" data-v="${v}" type="button">${l}</button>`;
    let html = head('תנועות', monthName(ui.month)) + monthSwitcher() +
      `<div class="section"><div class="seg">${f('all', 'הכל')}${f('exp', 'הוצאות')}${f('inc', 'הכנסות')}${f('xfer', 'העברות')}</div></div>
      <div class="chips" role="group" aria-label="סינון לפי חשבון"><button class="chip ${!ui.acc ? 'on' : ''}" data-act="accfilter" data-v="" type="button">כל החשבונות</button>${S.accounts.filter((a) => !a.hidden).map((a) => `<button class="chip ${ui.acc === a.id ? 'on' : ''}" data-act="accfilter" data-v="${a.id}" type="button">${a.e} ${esc(a.n)}</button>`).join('')}<button class="chip ${ui.acc === 'credit' ? 'on' : ''}" data-act="accfilter" data-v="credit" type="button">💳 אשראי</button></div>
      <div class="section"><input class="in" id="tx-search" type="search" aria-label="חיפוש תנועות" placeholder="🔍 חיפוש לפי הערה, קטגוריה או סכום" value="${esc(ui.q)}"></div>
      <div class="grid2"><div class="card"><div class="k">הכנסות</div><div class="v good">${money(st.inc)}</div></div><div class="card"><div class="k">הוצאות</div><div class="v">${money(st.exp)}</div>${st.tax ? `<div class="s">+ ${money(st.tax)} מס</div>` : ''}</div></div>`;
    return html + `<div id="tx-list">${txListHtml(list, q)}</div>`;
  }

  function chart6() {
    const months = Array.from({ length: 6 }, (_, i) => addMonths(curMonth(), i - 5));
    const data = months.map((mk) => { const st = monthStats(mk); return { mk, inc: st.inc - st.reserve, exp: st.exp }; });
    const sal = S.settings.salary;
    const max = Math.max(1, sal, ...data.map((d) => Math.max(d.inc, d.exp))) * 1.1;
    const W = 340, H = 170, pb = 22, pt = 8, cw = W / 6;
    const y = (v) => pt + (H - pb - pt) * (1 - v / max);
    let svg = `<svg class="chart amt" viewBox="0 0 ${W} ${H}" role="img" aria-label="הכנסות מול הוצאות">`;
    svg += `<line x1="0" x2="${W}" y1="${H - pb}" y2="${H - pb}" stroke="var(--line)"/>`;
    data.forEach((d, i) => {
      const x = W - (i + 1) * cw + cw / 2; // RTL: newest on the left
      const bw = 13, op = i === 5 ? ' opacity=".45"' : '';
      svg += `<rect x="${x - bw - 1}" y="${y(d.inc)}" width="${bw}" height="${H - pb - y(d.inc)}" rx="3" fill="var(--good)"${op}/>`;
      svg += `<rect x="${x + 1}" y="${y(d.exp)}" width="${bw}" height="${H - pb - y(d.exp)}" rx="3" fill="var(--ink-3)"${op}/>`;
      svg += `<text x="${x}" y="${H - 6}" text-anchor="middle" font-size="11" fill="var(--ink-3)">${monthShort(d.mk)}</text>`;
    });
    if (sal) svg += `<line x1="0" x2="${W}" y1="${y(sal)}" y2="${y(sal)}" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4"/>`;
    svg += '</svg>';
    return `<div class="card section">${svg}<div class="legend"><span><i style="background:var(--good)"></i>הכנסה נטו</span><span><i style="background:var(--ink-3)"></i>הוצאות</span>${sal ? '<span><i style="background:var(--accent)"></i>התקציב החודשי שלך</span>' : ''}</div>
      <div class="small muted" style="margin-top:8px">החודש הנוכחי שקוף כי הוא עוד לא נגמר. העמודות הירוקות קופצות – הקו הצהוב יציב. הפער ביניהם הוא בדיוק מה שהמאגר סופג.</div></div>`;
  }
  function viewInsights() {
    const mk = ui.month, st = monthStats(mk);
    const saveRate = st.inc > 0 ? pct(st.net, st.inc) : null;
    const cats = Object.entries(st.byCat).sort((a, b) => b[1] - a[1]);
    let html = head('תובנות', 'לאן הכסף הולך, ומה לעשות עם זה') + monthSwitcher();
    html += `<div class="card section">
      <div class="kv"><span>הכנסות</span><b class="good">${money(st.inc)}</b></div>
      ${st.reserve ? `<div class="kv"><span>הופרש לקופת מס</span><b>${money(-st.reserve)}</b></div>` : ''}
      <div class="kv"><span>הוצאות</span><b>${money(-st.exp)}</b></div>
      <div class="kv"><span>נשאר (נכנס למאגר)</span><b class="${st.net < 0 ? 'bad' : 'good'}">${money(st.net)}</b></div>
      ${saveRate != null ? `<div class="kv"><span>שיעור חיסכון${mk === curMonth() ? ' (עד כה)' : ''}</span><b class="num ${saveRate < 0 ? 'bad' : saveRate >= 20 ? 'good' : ''}">${saveRate}%</b></div>` : ''}
    </div>`;
    html += `<div class="h2"><span>הכנסות מול הוצאות – 6 חודשים</span></div>` + chart6();
    if (cats.length) {
      const first = firstDataMonth();
      const prevKeys = [1, 2, 3].map((i) => addMonths(mk, -i)).filter((k) => first && k >= first);
      const prev = prevKeys.map((k) => monthStats(k));
      const isCur = mk === curMonth(), tp = isCur ? monthPlan(mk).timePct : 1;
      html += `<div class="h2"><span>לפי קטגוריה</span></div><div class="card section">` + cats.map(([cid, v]) => {
        const c = catById(cid);
        const avgFull = prev.length ? prev.reduce((s, p) => s + (p.byCat[cid] || 0), 0) / prev.length : 0;
        const b = S.budgets[cid];
        const cmp = !prev.length ? 'אין עדיין נתוני השוואה' : avgFull < 1 ? 'חדש – לא היה בחודשים הקודמים'
          : `ממוצע חודשי: ${plainMoney(avgFull)}${v > avgFull ? (isCur && tp < 1 ? ' · <b class="warn">כבר עברת אותו</b>' : ' · <b class="warn">מעל הממוצע</b>') : isCur && tp < 1 && v > avgFull * tp * 1.25 ? ' · <span class="warn">קצב מהיר מהרגיל</span>' : ''}`;
        const w = b ? Math.min(100, pct(v, b)) : pct(v, cats[0][1]);
        const cls = b ? (v > b ? 'bad' : v > b * 0.8 ? 'warn' : '') : '';
        return `<div class="catbar"><div class="top2"><span class="n">${c.e} ${esc(c.n)}</span><span>${money(v)} <span class="muted small">${pct(v, st.exp)}%</span></span></div>
          <div class="prog"><i class="${cls}" style="width:${w}%"></i></div>
          <div class="small muted" style="margin-top:3px">${b ? `תקציב ${plainMoney(b)} · ` : ''}${cmp}</div></div>`;
      }).join('') + `</div>`;
    }
    html += `<div class="h2"><span>איך נקבע התקציב</span></div>` + budgetCard();
    const recs = recommendations();
    html += `<div class="h2"><span>המלצות (${recs.length})</span></div>` + (recs.length ? recs.map(alertHtml).join('') : `<div class="alert good"><div class="ic">✅</div><div><div class="t">הכול נראה טוב</div><div class="d">אין כרגע משהו שדורש פעולה.</div></div></div>`);
    return html;
  }

  function budgetCard() {
    const s = S.settings, ab = adaptiveBudget();
    let h = `<div class="card section">`;
    if (ab) {
      const fl = ab.f < 1 ? `×${Math.round(ab.f * 100)}%` : 'מלא – בלי הפחתה';
      h += `<div class="kv"><span>ממוצע הכנסה נטו – 3 חודשים אחרונים</span><b>${money(ab.avg3)}</b></div>
        <div class="kv"><span>ממוצע הכנסה נטו – ${ab.n} חודשים</span><b>${money(ab.avg6)}</b></div>
        <div class="kv"><span>בסיס (הנמוך מביניהם)</span><b>${money(ab.base)}</b></div>
        <div class="kv"><span>תיקון לפי המאגר (${ab.runway > 0 ? ab.runway.toFixed(1) : 0} ח׳ מתוך ${s.bufferTarget})</span><b>${fl}</b></div>
        <div class="kv"><span>היעד לפי הנתונים</span><b>${money(ab.target)}</b></div>
        <div class="kv"><span>התקציב של החודש</span><b class="good">${money(s.salary)}</b></div>
        <p class="small muted" style="margin:8px 0">יורד מהר, עולה לאט: כשההכנסה יורדת התקציב יורד כבר בחודש הבא. כשהיא עולה הוא סוגר רק חצי מהפער בכל חודש. התקציב מתעדכן רק בתחילת חודש.</p>`;
      if (s.budgetMode !== 'adaptive' && Math.abs(ab.amount - s.salary) >= 100) h += `<button class="btn sec" data-act="apply-salary" data-v="${ab.amount}" type="button">עדכן תקציב ל-${plainMoney(ab.amount)}</button>`;
    } else h += `<p class="small muted" style="margin:0">אחרי חודשיים מלאים של תיעוד הכנסות התקציב יחושב אוטומטית לפי הנתונים האמיתיים שלך. עד אז – התקציב שקבעת: ${money(s.salary)}.</p>`;
    const log = S.budgetLog.slice(-6).reverse();
    if (log.length) h += `<div class="small" style="margin-top:10px;font-weight:700">היסטוריית תקציב</div>` + log.map((l) => {
      const d = l.prev ? l.a - l.prev : 0;
      return `<div class="kv"><span>${monthName(l.mk)}</span><b>${money(l.a)} ${d ? `<span class="small ${d < 0 ? 'warn' : 'good'}">${d < 0 ? '▼' : '▲'}${plainMoney(Math.abs(d))}</span>` : ''}</b></div>`;
    }).join('');
    return h + `</div>`;
  }

  function viewMore() {
    const r = (v, e, t, d) => `<button class="row" data-act="page" data-v="${v}" type="button"><span class="em" aria-hidden="true">${ICONS[e] ? ic(e) : e}</span><span class="mid"><div class="t">${t}</div><div class="d">${d}</div></span><span class="chev">${ic('chev')}</span></button>`;
    const T = totals();
    const lb = S.settings.lastBackup ? `לפני ${Math.floor((Date.now() - S.settings.lastBackup) / 86400000)} ימים` : 'עדיין לא גיבית';
    return head('עוד', `גרסה ${APP_VERSION}`) +
      `<div class="h2"><span>כסף</span></div><div class="list">
        ${r('accounts', 'bank', 'חשבונות', `${plural(S.accounts.filter((a) => !a.hidden).length, 'חשבון אחד', 'חשבונות')} · ${plural(S.cards.length, 'כרטיס אחד', 'כרטיסים')}`)}
        ${r('credit', 'card', 'אשראי והתחייבויות', T.pending ? `${plainMoney(T.pending)} עוד לא ירדו` : 'אין חיובים פתוחים')}
        ${r('savings', 'piggy', 'חסכונות', `${plainMoney(savingsAt(today()).total)} בצד`)}
        ${r('money', 'shield', 'תקציב ומאגר', `תקציב ${plainMoney(S.settings.salary)} · מאגר ${plainMoney(T.buffer)}`)}
        ${r('recv', 'hourglass', 'חייבים לי', plural(recvOpen().length, 'תשלום פתוח אחד', 'תשלומים פתוחים'))}
        ${r('goals', 'target', 'יעדי חיסכון', S.goals.length ? plural(S.goals.length, 'יעד אחד', 'יעדים') : 'עוד אין יעדים')}
        ${r('recurring', 'repeat', 'הוצאות קבועות', S.recurring.filter((x) => x.on).length ? plural(S.recurring.filter((x) => x.on).length, 'אחת פעילה', 'פעילות') : 'עוד אין')}
        ${r('budgets', 'ruler', 'תקציב לפי קטגוריה', Object.values(S.budgets).filter(Boolean).length ? plural(Object.values(S.budgets).filter(Boolean).length, 'אחד מוגדר', 'מוגדרים') : 'לא חובה')}
        ${r('patur', 'brief', 'עוסק פטור וקופת מס', `מחזור השנה ${plainMoney(paturYear())}`)}
      </div>
      <div class="h2"><span>כלים</span></div><div class="list">
        ${r('calc', 'calc', 'מחשבונים', 'כמה זה עולה לי בשנה · ריבית דריבית')}
        ${r('tips', 'book', 'טיפים', `${TIPS.length} טיפים לפי נושא`)}
        ${r('wish', 'bag', 'רשימת משאלות', 'כלל 48 השעות נגד קניות אימפולסיביות')}
      </div>
      <div class="h2"><span>הגדרות</span></div><div class="list">
        ${r('cats', 'tags', 'קטגוריות', 'הוספה, שינוי שם, הכרחיות')}
        ${r('security', 'lock', 'אבטחה ופרטיות', 'קוד, נעילה אוטומטית')}
        ${r('backup', 'save', 'גיבוי ושחזור', lb)}
        ${r('guide', 'book', 'איך זה עובד', 'השיטה בשתי דקות')}
        ${r('look', 'palette', 'מראה', `ערכת צבעים: ${(THEMES.find((x) => x[0] === readLook().theme) || THEMES[0])[1]}`)}
        <button class="row" data-act="tour" type="button"><span class="em" aria-hidden="true">${ic('compass')}</span><span class="mid"><div class="t">סיור היכרות</div><div class="d">5 מסכים קצרים</div></span><span class="chev">${ic('chev')}</span></button>
      </div>`;
  }

  /* ================= pages ================= */
  const infoBtn = (k) => `<button class="info-i" data-act="info" data-v="${k}" type="button" aria-label="הסבר">${ic('info')}</button>`;
  function accountTree() {
    const vis = S.accounts.filter((a) => !a.hidden);
    const tops = vis.filter((a) => !a.parent || !vis.find((p) => p.id === a.parent));
    const out = [];
    for (const t of tops) { out.push({ a: t, lvl: 0 }); for (const c of vis.filter((x) => x.parent === t.id)) out.push({ a: c, lvl: 1 }); }
    return out;
  }
  function savingsChart(series) {
    const W = 340, H = 130, pb = 20, max = Math.max(1, ...series.map((p) => p.total)) * 1.12, cw = W / Math.max(series.length, 6);
    const y = (v) => 6 + (H - pb - 6) * (1 - v / max);
    let svg = `<svg class="chart amt" viewBox="0 0 ${W} ${H}" role="img" aria-label="הצטברות החיסכון ב-${series.length} החודשים האחרונים">`;
    series.forEach((p, i) => {
      const x = W - (i + 1) * cw + 4, bw = cw - 8, last = i === series.length - 1;
      if (p.total > 0) svg += `<rect x="${x}" y="${y(p.total)}" width="${bw}" height="${H - pb - y(p.total)}" rx="4" fill="var(--b)" opacity="${last ? 1 : 0.55}"/>`;
      if ((series.length - 1 - i) % 2 === 0) svg += `<text x="${x + bw / 2}" y="${H - 5}" text-anchor="middle" font-size="10" fill="var(--ink-3)">${monthShort(p.mk)}</text>`;
    });
    return svg + '</svg>';
  }
  const PAGES = {
    tips() {
      return pageHead('טיפים') + Object.entries(TIP_TOPICS).map(([k, n]) => `<div class="h2"><span>${n}</span></div><div class="list">${TIPS.filter((t) => t[0] === k).map((t) => `<div class="row tiprow"><span class="mid"><div class="t wrap">${esc(t[1])}</div></span></div>`).join('')}</div>`).join('');
    },
    savings() {
      const T = totals(), series = savingsSeries(12), now = series[series.length - 1], dm = savingsThisMonth();
      const dep = series.reduce((t, p) => t + p.dep, 0), months = series.length;
      const saves = S.accounts.filter((a) => a.kind === 'save' && !a.hidden);
      return pageHead('חסכונות') + `
        <div class="card section savings-hero">
          <div class="k">🔒 חסכונות ויעדים ${infoBtn('saving')}</div>
          <div class="v">${money(now.total)}</div>
          ${now.acc && now.goals ? `<div class="small muted">${plainMoney(now.acc)} בחשבונות חיסכון · ${plainMoney(now.goals)} ביעדים</div>` : ''}
          <div class="small ${dm > 0 ? 'good' : dm < 0 ? 'bad' : 'muted'}" style="margin-top:2px">${dm > 0 ? `+${plainMoney(dm)} הופקדו החודש` : dm < 0 ? `${plainMoney(-dm)} נמשכו החודש` : 'עוד לא הופקד החודש'}</div>
          ${months >= 2 && dep > 0 ? `<div class="small muted">ב-${months} החודשים האחרונים: +${plainMoney(dep)} · ממוצע ${plainMoney(Math.round(dep / months))} לחודש</div>` : ''}
          ${now.total > 0 && months >= 2 ? savingsChart(series) : now.total > 0 ? '<div class="small muted" style="margin:10px 0">📈 כאן יופיע גרף ההצטברות – הוא מתמלא מחודש לחודש.</div>' : ''}
          <div class="small muted">הכסף כאן <b>לא נספר</b> ב"פנוי" ולא בתקציב – הוא בצד, ומצטבר.</div>
        </div>
        <div class="section"><button class="btn" data-act="save-deposit" type="button">+ הפקדה לחיסכון</button></div>
        <div class="h2"><span>חשבונות חיסכון</span><button data-act="new-save-acc" type="button">+ חשבון</button></div>
        ${saves.length ? `<div class="list">${saves.map((a) => `<button class="row" data-act="edit-acc" data-v="${a.id}" type="button"><span class="em" aria-hidden="true">${a.e}</span><span class="mid"><div class="t">${esc(a.n)}</div><div class="d">${a.parent ? 'תחת ' + esc(accById(a.parent).n) : 'חיסכון'}</div></span><span class="end">${money(T.bal[a.id] || 0)}</span></button>`).join('')}</div>`
          : '<div class="list"><div class="empty">פיקדון, קופת גמל להשקעה, חיסכון לילד – הוסף חשבון חיסכון כדי לעקוב אחרי ההצטברות.</div></div>'}
        <div class="h2"><span>יעדים</span><button data-act="page" data-v="goals" type="button">לכל היעדים</button></div>
        ${S.goals.length ? `<div class="card section">${S.goals.map((g) => { const sv = goalSaved(g.id); return `<div class="catbar"><div class="top2"><span class="n">${g.e} ${esc(g.n)}</span><span>${money(sv)} <span class="muted small">מתוך ${plainMoney(g.target)}</span></span></div><div class="prog"><i style="width:${g.target ? Math.min(100, pct(sv, g.target)) : 0}%"></i></div></div>`; }).join('')}</div>`
          : '<div class="list"><div class="empty">יעד = כסף שמסמנים בצד למטרה (לפטופ, טיול, שכר לימוד). הוא נשאר בחשבון שלך אבל לא נספר כפנוי.</div></div>'}`;
    },
    look() {
      const l = readLook();
      const md = (v, t) => `<button class="${l.mode === v ? 'on' : ''}" data-act="look-mode" data-v="${v}" type="button" ${l.theme === 'midnight' ? 'disabled' : ''}>${t}</button>`;
      return pageHead('מראה') + `
        <div class="h2"><span>ערכת צבעים</span></div>
        <div class="card section"><div class="swatches" role="radiogroup" aria-label="ערכת צבעים">${THEMES.map(([id, n, c]) => `<button class="swatch ${l.theme === id ? 'on' : ''}" data-act="look-theme" data-v="${id}" type="button" role="radio" aria-checked="${l.theme === id}"><i style="background:radial-gradient(120% 140% at 100% 0%, ${c}, ${id === 'midnight' ? '#0B101B' : '#111827'})"></i>${n}</button>`).join('')}</div></div>
        <div class="h2"><span>בהיר או כהה</span></div>
        <div class="section"><div class="seg">${md('auto', 'אוטומטי')}${md('light', 'בהיר')}${md('dark', 'כהה')}</div>
        <p class="small muted" style="margin:8px 4px 0">${l.theme === 'midnight' ? 'ערכת "חצות" תמיד כהה.' : 'אוטומטי = לפי הגדרת האייפון (בהיר ביום, כהה בלילה אם הגדרת כך).'}</p></div>`;
    },
    calc() {
      return pageHead('מחשבונים') + `
        <div class="h2"><span>☕ כמה זה עולה לי בשנה?</span></div>
        <div class="card section">
          <div class="btn-row">${field('h-p', 'מחיר (₪)', '36', 'inputmode="decimal"')}${field('h-f', 'כמה פעמים בשבוע', '5', 'inputmode="decimal"')}</div>
          <div class="btn-row">${field('h-r', 'תשואה שנתית משוערת (%)', '5', 'inputmode="decimal"')}</div>
          <div id="h-out" aria-live="polite"></div>
        </div>
        <div class="h2"><span>📈 ריבית דריבית ${infoBtn('compound')}</span></div>
        <div class="card section">
          <div class="btn-row">${field('c-i', 'סכום התחלתי (₪)', '0', 'inputmode="decimal"')}${field('c-m', 'הפקדה חודשית (₪)', '500', 'inputmode="decimal"')}</div>
          <div class="btn-row">${field('c-r', 'תשואה שנתית (%)', '5', 'inputmode="decimal"')}${field('c-y', 'שנים', '10', 'inputmode="numeric"')}</div>
          <div id="c-out" aria-live="polite"></div>
        </div>
        <p class="small muted" style="margin:0 18px 16px">חישוב נומינלי לפני מס ודמי ניהול. תשואה בעבר לא מבטיחה תשואה בעתיד. זה כלי להמחשה – לא ייעוץ השקעות.</p>`;
    },
    wish() {
      const now = Date.now();
      const open = S.wish.filter((w) => !w.done);
      const skipped = S.wish.filter((w) => w.done === 'skip');
      const savedSum = skipped.reduce((a, w) => a + w.a, 0);
      const row = (w) => {
        const hrs = Math.max(0, 48 - (now - w.ts) / 3600000);
        const ready = hrs <= 0;
        const ew = eventWorth(w.a);
        return `<div class="card section"><div style="display:flex;justify-content:space-between;gap:10px"><b>${esc(w.n)}</b><b>${money(w.a)}</b></div>
          <div class="small muted">${ew ? ew + ' · ' : ''}${ready ? '⏰ עברו 48 שעות – עדיין רוצה?' : `ממתין עוד ${Math.ceil(hrs)} שעות`}</div>
          ${ready ? `<div class="btn-row" style="margin-top:10px"><button class="btn sec" data-act="wish-skip" data-v="${w.id}" type="button">ויתרתי 💪</button><button class="btn" data-act="wish-buy" data-v="${w.id}" type="button">קניתי</button></div>` : `<button class="link-in" data-act="wish-skip" data-v="${w.id}" type="button">ויתרתי כבר עכשיו</button>`}</div>`;
      };
      return pageHead('רשימת משאלות') + `
        <div class="card section prose"><p style="margin:0">רוצה משהו שלא תכננת? רשום אותו כאן ותחכה 48 שעות. אם אחרי יומיים עדיין רוצה – קנה בלב שלם. רוב הדחפים לא שורדים יומיים.</p></div>
        ${savedSum ? `<div class="alert good"><div class="ic">💪</div><div><div class="t">חסכת ${plainMoney(savedSum)}</div><div class="d">ב-${skipped.length} ויתורים מאז שהתחלת.</div></div></div>` : ''}
        ${open.map(row).join('') || '<div class="list"><div class="empty">הרשימה ריקה.</div></div>'}
        <div class="section"><button class="btn" data-act="wish-new" type="button">+ משהו שאני רוצה</button></div>`;
    },
    accounts() {
      const T = totals();
      const rows = accountTree().map(({ a, lvl }) => `<button class="row ${lvl ? 'child' : ''}" data-act="edit-acc" data-v="${a.id}" type="button"><span class="em" aria-hidden="true">${a.e}</span><span class="mid"><div class="t">${esc(a.n)}</div><div class="d">${ACC_KINDS[a.kind]?.n || ''}</div></span><span class="end ${(T.bal[a.id] || 0) < 0 ? 'bad' : ''}">${money(T.bal[a.id] || 0)}</span></button>`).join('');
      const hidden = S.accounts.filter((a) => a.hidden);
      const cardRows = S.cards.map((c) => {
        const pend = S.tx.filter((x) => isCredit(x) && (x.card || S.cards[0].id) === c.id && chargeDate(x) > today()).reduce((p, x) => p + x.a, 0);
        return `<button class="row" data-act="edit-card" data-v="${c.id}" type="button"><span class="em" aria-hidden="true">💳</span><span class="mid"><div class="t">${esc(c.n)}</div><div class="d">חיוב ב-${c.day} לחודש · יורד מ${esc(accById(c.acc).n)}</div></span><span class="end">${pend ? money(-pend) : ''}</span></button>`;
      }).join('');
      return pageHead('חשבונות') + `
        <div class="card section">
          <div class="kv"><span>סך כל החשבונות</span><b>${money(T.balance)}</b></div>
          ${T.pending ? `<div class="kv"><span>אשראי שעוד יחויב</span><b>${money(-T.pending)}</b></div>` : ''}
          <div class="kv"><span>= כמה יש לך באמת</span><b>${money(T.real)}</b></div>
          ${T.saved ? `<div class="kv"><span>🔒 מתוכו בחשבונות חיסכון (לא זמין)</span><b>${money(T.saved)}</b></div>` : ''}
          ${T.taxReserve ? `<div class="kv"><span>🏛️ מתוכו קופת מס (של מס הכנסה)</span><b>${money(T.taxReserve)}</b></div>` : ''}
          ${T.goals ? `<div class="kv"><span>🎯 מתוכו שמור ליעדים</span><b>${money(T.goals)}</b></div>` : ''}
          <div class="kv total"><span>= פנוי באמת</span><b class="${T.buffer < 0 ? 'bad' : 'good'}">${money(T.buffer)}</b></div>
        </div>
        <div class="list">${rows}</div>
        <div class="section"><div class="btn-row"><button class="btn" data-act="new-acc" type="button">+ חשבון</button><button class="btn sec" data-act="reconcile-all" type="button">⚖️ התאמה לבנק</button></div></div>
        <div class="h2"><span>כרטיסי אשראי ${infoBtn('credit')}</span><button data-act="page" data-v="credit" type="button">חיובים ותשלומים</button></div>
        <div class="list">${cardRows}</div>
        <div class="section"><button class="btn sec" data-act="new-card" type="button">+ כרטיס אשראי</button></div>
        ${hidden.length ? `<div class="h2"><span>מוסתרים</span></div><div class="list">${hidden.map((a) => `<button class="row" data-act="edit-acc" data-v="${a.id}" type="button"><span class="em" aria-hidden="true">${a.e}</span><span class="mid"><div class="t">${esc(a.n)}</div></span><span class="end">${money(T.bal[a.id] || 0)}</span></button>`).join('')}</div>` : ''}`;
    },
    credit() {
      const T = totals(), cm = commitments(4);
      const charges = cardCharges().map((q) => `<div class="kv"><span><b>💳 ${esc(q.c.n)}</b> <span class="muted">· יורד מ${esc(q.acc.n)}</span></span><b></b></div>${q.list.map((r) => `<div class="kv sub"><span>${shortDate(r.d)}</span><b>${money(r.a)}</b></div>`).join('')}`).join('');
      const groups = {};
      for (const x of S.tx) if (isCredit(x) && x.g) { (groups[x.g] = groups[x.g] || []).push(x); }
      const inst = Object.values(groups).map((g) => {
        g.sort((p, q) => p.d.localeCompare(q.d));
        const left = g.filter((x) => chargeDate(x) > today());
        if (!left.length) return '';
        const name = (g[0].n || '').replace(/\s*\(\d+\/\d+\)$/, '');
        return `<div class="kv"><span>${esc(name)} · נשארו ${left.length} מתוך ${g.length}</span><b>${money(left.reduce((p, x) => p + x.a, 0))}</b></div>`;
      }).join('');
      const sal = S.settings.salary;
      return pageHead('אשראי והתחייבויות') + `
        <div class="card section prose"><p style="margin:0">💳 קנייה באשראי נספרת בתקציב <b>ביום הקנייה</b>, אבל יורדת מהבנק רק <b>ביום החיוב</b>. כאן רואים מה עוד לא ירד.</p></div>
        <div class="h2"><span>חיובים שעוד לא ירדו</span></div>
        <div class="card section">${charges || '<div class="muted small">אין חיובים פתוחים</div>'}${T.pending ? `<div class="kv"><span><b>סה״כ</b></span><b>${money(T.pending)}</b></div>` : ''}</div>
        ${inst ? `<div class="h2"><span>עסקאות בתשלומים ${infoBtn('installments')}</span></div><div class="card section">${inst}</div>` : ''}
        <div class="h2"><span>התחייבויות ידועות לחודשים הבאים</span></div>
        <div class="card section">${cm.map((m) => `<div class="kv"><span>${monthName(m.mk)}</span><b>${money(m.credit + m.rec)}</b></div><div class="kv sub"><span>אשראי ${money(m.credit)} · הוצאות קבועות ${money(m.rec)}</span><b>${sal ? `${pct(m.credit + m.rec, sal)}% מהתקציב` : ''}</b></div>`).join('')}</div>`;
    },
    money() {
      const s = S.settings, T = totals();
      const mode = (v, l) => `<button class="${s.budgetMode === v ? 'on' : ''}" data-act="budget-mode" data-v="${v}" type="button">${l}</button>`;
      return pageHead('תקציב ומאגר') + `
        <div class="card section">
          <div class="kv"><span>זמין בחשבונות (אחרי אשראי, בלי חיסכון)</span><b>${money(T.available)}</b></div>
          <div class="kv"><span>פחות קופת מס</span><b>${money(-T.taxReserve)}</b></div>
          <div class="kv"><span>פחות יעדי חיסכון</span><b>${money(-T.goals)}</b></div>
          <div class="kv"><span>= המאגר הפנוי ${infoBtn('buffer')}</span><b class="${T.buffer < 0 ? 'bad' : 'good'}">${money(T.buffer)}</b></div>
          ${T.runway != null ? `<div class="kv"><span>מכסה</span><b>${T.buffer < 0 ? '—' : T.runway.toFixed(1) + ' חודשים'} (יעד: ${s.bufferTarget})</b></div>` : ''}
          ${s.salary ? `<div class="prog"><i class="${T.runway < 1 ? 'bad' : T.runway < s.bufferTarget ? 'warn' : ''}" style="width:${Math.max(0, Math.min(100, pct(T.buffer, s.bufferTarget * s.salary)))}%"></i></div>` : ''}
        </div>
        ${(() => { const em = essentialMonthly(), tgt = em * 3; return `<div class="card section"><div class="k">🛟 קרן חירום ${infoBtn('emergency')}</div>
          <div class="small" style="margin-top:4px">יעד מינימלי: 3 חודשי הוצאות הכרחיות = <b>${money(tgt)}</b> (≈ ${money(em)} בחודש)</div>
          <div class="prog"><i class="${T.buffer < tgt ? 'warn' : ''}" style="width:${Math.max(0, Math.min(100, pct(T.buffer, tgt)))}%"></i></div>
          <div class="small muted" style="margin-top:4px">${T.buffer >= tgt ? (T.runway != null && T.runway < s.bufferTarget ? `✅ הבסיס מכוסה – יש מספיק להוצאות ההכרחיות ל-3 חודשים. היעד המלא של המאגר (${s.bufferTarget} חודשי תקציב, כדי לספוג חודשים חלשים בלי לקצץ) עוד לא הושג.` : '✅ קרן החירום מלאה, וגם המאגר ביעד.') : `חסרים ${money(tgt - Math.max(0, T.buffer))} לבסיס.`} <button class="link-in" data-act="page" data-v="cats" type="button">אילו קטגוריות הכרחיות?</button></div></div>`; })()}
        <div class="h2"><span>התקציב החודשי ${infoBtn('adaptive')}</span></div>
        <div class="section"><div class="seg">${mode('adaptive', '🔄 מסתגל (מומלץ)')}${mode('manual', '✋ ידני')}</div>
          <div class="small muted" style="margin:6px 4px 0">${s.budgetMode === 'adaptive' ? 'בתחילת כל חודש תקבל הצעה לתקציב חדש לפי ההכנסות ומצב המאגר, עם הסבר. אתה מאשר בלחיצה.' : 'התקציב נשאר כמו שקבעת עד שתשנה אותו. ההמלצה עדיין תוצג בתובנות.'}</div></div>
        ${budgetCard()}
        <div class="section">
          <div class="field"><label for="f-sal">תקציב החודש (₪)</label><input class="in" id="f-sal" inputmode="decimal" value="${budgetFor(curMonth()) || ''}">
            <div class="help">אפשר לשנות ידנית בכל רגע. שינוי כאן חל על החודש הנוכחי.</div></div>
          <div class="field"><label for="f-odate">תאריך פתיחה</label><input class="in" id="f-odate" type="date" value="${s.openingDate}">
            <div class="help">היתרות ההתחלתיות של כל חשבון (במסך "חשבונות") נכונות לתאריך הזה. תנועות מלפניו לא משנות יתרות, אבל נספרות בהיסטוריית ההכנסות.</div></div>
          <div class="field"><label for="f-ep">תשלום ממוצע לאירוע (₪)</label><input class="in" id="f-ep" inputmode="decimal" value="${s.eventPay || ''}" placeholder="${eventPay() ? 'אוטומטי: ' + Math.round(eventPay()) : 'למשל 450'}">
            <div class="help">משמש ל"שווה X אירועים". השאר ריק לחישוב אוטומטי מההכנסות שלך.</div></div>
          <div class="field"><label for="f-target">יעד מאגר (בחודשי תקציב)</label><input class="in" id="f-target" inputmode="decimal" value="${s.bufferTarget}">
            <div class="help">כמה חודשים חלשים ברצף המאגר צריך לספוג. להכנסה תנודתית: 3–6.</div></div>
          <button class="btn" data-act="save-money" type="button">שמור</button>
          <button class="btn sec" data-act="reconcile-all" type="button">⚖️ היתרות בבנק לא תואמות? התאמה</button>
        </div>`;
    },
    recv() {
      const open = recvOpen().sort((a, b) => (a.due || '9').localeCompare(b.due || '9'));
      const paid = S.recv.filter((r) => r.paid).sort((a, b) => b.paid.localeCompare(a.paid)).slice(0, 20);
      const row = (r) => {
        const c = catById(r.c), late = !r.paid && r.due && r.due < today();
        const status = r.paid ? `<span class="pill good">שולם ${shortDate(r.paid)}</span>${c.src === 'patur' && !r.rc ? ' <span class="pill warn">חסרה קבלה</span>' : ''}` : late ? `<span class="pill bad">באיחור ${daysBetween(r.due, today())} ימים</span>` : r.due ? `<span class="pill">צפוי ${shortDate(r.due)}</span>` : '';
        return `<button class="row" data-act="edit-recv" data-v="${r.id}" type="button"><span class="em" aria-hidden="true">${c.e}</span><span class="mid"><div class="t">${esc(r.n)}</div><div class="d">${shortDate(r.d)} · ${esc(c.n)} ${status}</div></span><span class="end">${money(r.a, true)}</span></button>`;
      };
      const sum = open.reduce((s, r) => s + r.a, 0);
      return pageHead('חייבים לי') + `
        <div class="grid2"><div class="card"><div class="k">פתוח</div><div class="v">${money(sum)}</div><div class="s">${plural(open.length, 'תשלום אחד', 'תשלומים')}</div></div>
        <div class="card"><div class="k">באיחור</div><div class="v ${recvOverdue().length ? 'bad' : ''}">${money(recvOverdue().reduce((s, r) => s + r.a, 0))}</div><div class="s">${plural(recvOverdue().length, 'תשלום אחד', 'תשלומים')}</div></div></div>
        <div class="section"><button class="btn" data-act="new-recv" type="button">+ אירוע שעבדתי ועוד לא שולם</button></div>
        <p class="small muted" style="margin:0 18px 10px">כשהכסף נכנס – לחץ על השורה וסמן "שולם". זה ירשם אוטומטית כהכנסה.</p>
        ${open.length ? `<div class="h2"><span>ממתינים</span></div><div class="list">${open.map(row).join('')}</div>` : ''}
        ${paid.length ? `<div class="h2"><span>שולמו לאחרונה</span></div><div class="list">${paid.map(row).join('')}</div>` : ''}
        ${!S.recv.length ? '<div class="list"><div class="empty">עבדת באירוע ועוד לא קיבלת כסף? תרשום כאן כדי שאף שקל לא ילך לאיבוד.</div></div>' : ''}`;
    },
    goals() {
      const T = totals();
      const cards = S.goals.map((g) => {
        const saved = goalSaved(g.id), p2 = g.target ? Math.min(100, pct(saved, g.target)) : 0;
        let need = '';
        if (g.deadline && g.target > saved) {
          const months = Math.max(1, (parseD(g.deadline) - new Date()) / (86400000 * 30.4));
          need = `צריך ${plainMoney((g.target - saved) / months)} בחודש עד ${shortDate(g.deadline)}`;
        } else if (saved >= g.target && g.target) need = '🎉 היעד הושג!';
        return `<div class="card section"><div style="display:flex;justify-content:space-between;align-items:center"><b>${g.e || '🎯'} ${esc(g.n)}</b><button class="small" style="color:var(--b);font-weight:600" data-act="edit-goal" data-v="${g.id}" type="button">עריכה</button></div>
          <div style="margin-top:6px">${money(saved)} <span class="muted">מתוך ${money(g.target)}</span></div>
          <div class="prog"><i style="width:${p2}%"></i></div><div class="small muted" style="margin-top:4px">${need}</div>
          <div class="btn-row" style="margin-top:10px"><button class="btn" data-act="goal-move" data-v="${g.id}" data-dir="1" type="button">+ הפקדה</button><button class="btn sec" data-act="goal-move" data-v="${g.id}" data-dir="-1" type="button">− משיכה</button></div></div>`;
      }).join('');
      return pageHead('יעדי חיסכון') + `
        <p class="small muted" style="margin:0 18px 10px">הפקדה ליעד מעבירה כסף מהמאגר הפנוי ל"מגירה" נפרדת. מאגר פנוי כרגע: <b>${money(T.buffer)}</b>.</p>
        ${cards || '<div class="list"><div class="empty">אין עדיין יעדים.</div></div>'}
        <div class="section"><button class="btn" data-act="new-goal" type="button">+ יעד חדש</button></div>
        <div class="h2"><span>רעיונות מהירים</span></div>
        <div class="chips" style="flex-wrap:wrap">${GOAL_TEMPLATES.map((t, i) => `<button class="chip" data-act="goal-tpl" data-v="${i}" type="button">${t.e} ${esc(t.n)}</button>`).join('')}</div>
        <div class="card section prose"><p style="margin:0"><b>הוצאות שנתיות הן לא הפתעה.</b> שכר לימוד, ביטוח/טסט לרכב, מתנות לחגים – הן מגיעות כל שנה. פתח להן יעד, חלק את הסכום ב-12, והפקד כל חודש. כשהחשבון מגיע – הכסף כבר מחכה, והתקציב החודשי לא נפגע.</p></div>`;
    },
    recurring() {
      const list = S.recurring.map((r) => {
        const c = catById(r.c);
        const left = recLeft(r);
        const pay = r.m === 'credit' ? `💳 ${cardById(r.card).n}` : r.m === 'cash' ? '💵 מזומן' : `${METHODS[r.m]?.e || ''} ${METHODS[r.m]?.n || ''} · ${accById(r.acc).n}`;
        const span = r.count > 0 ? (left > 0 ? ` · נשארו ${left} מתוך ${r.count}` : ' · הסתיים') : '';
        const startTxt = r.start && r.start > curMonth() ? ` · מתחיל ב${monthName(r.start)}` : '';
        return `<button class="row" data-act="edit-rec" data-v="${r.id}" type="button"><span class="em" aria-hidden="true">${c.e}</span><span class="mid"><div class="t">${esc(r.n)}</div><div class="d">כל ${r.day} בחודש · ${esc(pay)}${span}${startTxt}${r.on || left === 0 ? '' : ' · מושהה'}</div></span><span class="end">${money(r.a, true)}</span></button>`;
      }).join('');
      const sum = S.recurring.filter((r) => r.on && (!r.start || r.start <= curMonth())).reduce((s, r) => s + r.a, 0);
      return pageHead('הוצאות קבועות') + `
        <div class="grid2"><div class="card"><div class="k">בחודש</div><div class="v">${money(sum)}</div></div><div class="card"><div class="k">בשנה (בקצב הנוכחי)</div><div class="v">${money(sum * 12)}</div></div></div>
        <p class="small muted" style="margin:0 18px 10px">שכירות בצ׳ק ב-15, שכר לימוד ב-2 לחודש ל-10 חודשים, ספוטיפיי… נרשמות לבד ביום החיוב, ומנוכות מראש מ"נשאר להוציא".</p>
        ${list ? `<div class="list">${list}</div>` : '<div class="list"><div class="empty">טלפון, ספוטיפיי, חדר כושר, שכירות… כל מה שיורד כל חודש.</div></div>'}
        <div class="section"><button class="btn" data-act="new-rec" type="button">+ הוצאה קבועה</button></div>`;
    },
    budgets() {
      const st = monthStats(curMonth());
      return pageHead('תקציב לפי קטגוריה') + `
        <p class="small muted" style="margin:0 18px 10px">לא חובה. הגדר תקרה רק לקטגוריות שבורחות לך – תקבל התראה ב-80% וב-100%.</p>
        <div class="list">${visibleCats('exp').filter((c) => c.special !== 'tax').map((c) => `<div class="row"><span class="em" aria-hidden="true">${c.e}</span><span class="mid"><div class="t">${esc(c.n)}</div><div class="d">החודש: ${plainMoney(st.byCat[c.id] || 0)}</div></span><input class="in" style="width:110px;text-align:center" inputmode="decimal" placeholder="ללא" data-budget="${c.id}" aria-label="תקציב חודשי ל${esc(c.n)}" value="${S.budgets[c.id] || ''}"></div>`).join('')}</div>
        <div class="section"><button class="btn" data-act="save-budgets" type="button">שמור תקציבים</button></div>`;
    },
    patur() {
      const s = S.settings, T = totals(), y = yearOf(today()), py = paturYear(y), ceil = s.paturCeiling || PATUR_CEILING_2026;
      const doy = daysBetween(`${y}-01-01`, today()) + 1, proj = py ? (py / doy) * 365 : 0;
      const years = taxYears().filter((o) => o.reserved || o.paid || o.released || o.y === y);
      const yc = (o) => `<div class="card section taxyear">
          <div class="ty-h"><b>שנת מס ${o.y}</b><span class="pill ${o.closed ? 'good' : ''}">${o.closed ? 'נסגרה' : o.y === y ? 'שנה נוכחית' : 'פתוחה'}</span></div>
          <div class="kv"><span>הכנסות כעוסק פטור</span><b>${money(o.inc)}</b></div>
          <div class="kv"><span>הופרש לקופה${o.inc ? ` (${o.pct}%)` : ''}</span><b>${money(o.reserved)}</b></div>
          ${o.paid ? `<div class="kv"><span>שולם (מקדמות / מס / ביטוח לאומי)</span><b>${money(-o.paid)}</b></div>` : ''}
          ${o.released ? `<div class="kv"><span>שוחרר לכסף הפנוי</span><b>${money(-o.released)}</b></div>` : ''}
          <div class="kv total"><span>נשאר בקופה של ${o.y}</span><b>${money(o.left)}</b></div>
          ${o.closed && o.still ? `<div class="small muted">שמור לתשלום שעוד נשאר: ${money(o.still)}</div>` : ''}
          <div class="btn-row" style="margin-top:10px"><button class="btn sec" data-act="tax-pay" data-v="${o.y}" type="button">רשום תשלום</button>${o.left > 0 && o.y < yearOf(today()) ? `<button class="btn" data-act="tax-close" data-v="${o.y}" type="button">${o.closed ? 'שחרור יתרה' : 'סגירת שנה'}</button>` : ''}</div>
          ${o.y === yearOf(today()) ? `<div class="hint" style="margin-top:8px">סגירת שנה – אחרי שהשנה נגמרת ורו״ח מגיש את הדוח (בדרך כלל במהלך ${Number(o.y) + 1}).</div>` : ''}
        </div>`;
      return pageHead('עוסק פטור וקופת מס') + `
        <div class="card section"><div class="k">מחזור ${y} כעוסק פטור</div><div class="v">${money(py)}</div>
          <div class="prog"><i class="${py > ceil * 0.8 ? 'bad' : py > ceil * 0.6 ? 'warn' : ''}" style="width:${Math.min(100, pct(py, ceil))}%"></i></div>
          <div class="small muted" style="margin-top:6px">${pct(py, ceil)}% מתקרה של ${money(ceil)}${proj ? ` · תחזית לסוף השנה: ${money(proj)}` : ''}</div></div>
        <div class="h2"><span>קופת מס – לפי שנה ${infoBtn('tax')}</span><span class="small muted">סה״כ ${money(T.taxReserve)}</span></div>
        <p class="small muted" style="margin:-4px 20px 10px">מכל הכנסה כעוסק פטור מופרשים ${s.taxPct}% לקופה של <b>אותה שנה</b>. כל שנה נסגרת בנפרד: אחרי שרו״ח סגר את השנה – לוחצים "סגירת שנה" ומשחררים את מה שנשאר.</p>
        ${years.map(yc).join('')}
        <div class="h2"><span>הגדרות</span></div>
        <div class="section">
          <div class="field"><label for="f-tax">אחוז הפרשה למס (%)</label><input class="in" id="f-tax" inputmode="decimal" value="${s.taxPct}"><div class="help">חל על הכנסות חדשות. 30% זו הפרשה שמרנית: סביר שיישאר עודף – והוא ישוחרר אליך בסגירת השנה.</div></div>
          <div class="field"><label for="f-ceil">תקרת עוסק פטור לשנה הנוכחית (₪)</label><input class="in" id="f-ceil" inputmode="decimal" value="${ceil}"><div class="help">ב-2026: ‏122,833 ₪. התקרה מתעדכנת כל ינואר – עדכן כאן.</div></div>
          <button class="btn" data-act="save-patur" type="button">שמור</button>
          ${py > 0 ? `<button class="btn sec" data-act="tax-retro" type="button">החל ${s.taxPct}% על כל הכנסות הפטור של ${y}</button>` : ''}
        </div>
        <div class="card section prose">
          <h4 style="margin-top:0">מה חשוב לדעת</h4>
          <p>• התקרה נמדדת לפי <b>מחזור</b> (כל מה שנכנס), לא לפי רווח.</p>
          <p>• חובה להוציא קבלה על כל תשלום. ברשימת "חייבים לי" יש סימון לזה.</p>
          <p>• מומלץ להשאיר את כסף הקופה בחשבון העסק – כך הוא לא מתערבב בהוצאות.</p>
          <p>• שילוב תלוש + עוסק פטור משפיע על נקודות הזיכוי ועל הסיווג בביטוח לאומי. ההפרשה כאן היא כרית – לא חישוב מס.</p>
          <p class="muted small">זה לא ייעוץ מס. פגישה עם רו״ח בתחילת שנה שווה את הכסף.</p>
        </div>`;
    },
    cats() {
      const row = (c) => `<div class="row"><span class="em" aria-hidden="true">${c.e}</span><span class="mid"><div class="t">${esc(c.n)}</div><div class="d">${c.hidden ? 'מוסתרת' : c.special === 'tax' ? 'יורדת מקופת המס' : c.src === 'patur' ? 'מפרישה למס' : ''}</div></span>
        <button class="small" style="color:var(--b);font-weight:600;padding:6px" data-act="edit-cat" data-v="${c.id}" type="button">עריכה</button></div>`;
      return pageHead('קטגוריות') + `<div class="h2"><span>הוצאות</span></div><div class="list">${S.categories.filter((c) => c.t === 'exp').map(row).join('')}</div>
        <div class="h2"><span>הכנסות</span></div><div class="list">${S.categories.filter((c) => c.t === 'inc').map(row).join('')}</div>
        <div class="section"><button class="btn" data-act="new-cat" type="button">+ קטגוריה חדשה</button></div>`;
    },
    security() {
      const s = S.settings;
      const opt = (v, l) => `<button class="${s.lockSec === v ? 'on' : ''}" data-act="lock-sec" data-v="${v}" type="button">${l}</button>`;
      return pageHead('אבטחה ופרטיות') + `
        <div class="card section prose"><p style="margin:0">🔐 הנתונים מוצפנים ב-AES-256 עם מפתח שנגזר מהקוד שלך. הם לא יוצאים מהטלפון – לאפליקציה אין בכלל הרשאה לגשת לאינטרנט.</p></div>
        <div class="h2"><span>נעילה אוטומטית ביציאה מהאפליקציה</span></div>
        <div class="section"><div class="seg">${opt(0, 'מיד')}${opt(60, 'דקה')}${opt(300, '5 דקות')}</div></div>
        <div class="section"><label class="check"><input type="checkbox" id="f-priv" ${s.privacy ? 'checked' : ''}> מצב דיסקרטי: טשטש סכומים כברירת מחדל</label>
          <div class="small muted" style="margin:0 4px">שימושי כשמראים למישהו את המסך. אפשר להחליף מהר עם 👁️ במסך הבית.</div></div>
        <div class="section"><button class="btn sec" data-act="change-pin" type="button">שינוי קוד</button><button class="btn sec" data-act="lock" type="button">נעל עכשיו</button></div>
        <div class="h2"><span>אזור מסוכן</span></div>
        <div class="section"><button class="btn danger" data-act="wipe" type="button">מחק את כל הנתונים</button></div>`;
    },
    backup() {
      const s = S.settings;
      return pageHead('גיבוי ושחזור') + `
        <div class="card section prose"><p style="margin:0">הנתונים קיימים <b>רק בטלפון הזה</b>. מחיקת האפליקציה ממסך הבית, איפוס הטלפון או מעבר מכשיר = הכול נמחק. גבה פעם בשבועיים ושמור את הקובץ ב-iCloud Drive / קבצים.</p></div>
        <div class="card section"><div class="kv"><span>גיבוי אחרון</span><b>${s.lastBackup ? new Date(s.lastBackup).toLocaleDateString('he-IL') : 'אף פעם'}</b></div><div class="kv"><span>תנועות</span><b>${S.tx.length}</b></div></div>
        <div class="section">
          <button class="btn" data-act="export" type="button">💾 גיבוי מוצפן</button>
          <div class="small muted" style="margin:6px 4px 12px">הקובץ מוצפן עם הקוד הנוכחי שלך. בלי הקוד – הוא חסר ערך לכל מי שימצא אותו.</div>
          <button class="btn sec" data-act="import" type="button">♻️ שחזור מקובץ</button>
          <input type="file" id="import-file" accept=".json,application/json" hidden>
          <button class="btn sec" data-act="csv" type="button">📄 ייצוא לאקסל (CSV)</button>
          <div class="small muted" style="margin:6px 4px">⚠️ קובץ האקסל <b>לא מוצפן</b>. אל תשאיר אותו במקומות משותפים.</div>
        </div>`;
    },
    guide() {
      return pageHead('איך זה עובד') + `<div class="card section prose">
        <h4 style="margin-top:0">הבעיה</h4><p>כשההכנסה קופצת (9,000 בחודש אחד, 3,500 בחודש הבא), אי אפשר לתכנן לפי "כמה נכנס החודש". חודש חזק גורם להוציא יותר, וחודש חלש מכניס למינוס.</p>
        <h4>הפתרון: מאגר + תקציב מסתגל</h4><p>כל ההכנסות נכנסות ל<b>מאגר</b>. בתחילת כל חודש האפליקציה מציעה <b>תקציב לחודש</b> לפי ההכנסות של החודשים האחרונים ומצב המאגר, ואתה מאשר בלחיצה. במהלך החודש התקציב לא זז, כדי שתוכל לתכנן לפיו.</p>
        <p><b>יורד מהר, עולה לאט.</b> חודש חלש מוריד את התקציב כבר בחודש הבא. חודש טוב מעלה אותו רק בהדרגה, חצי מהפער בכל חודש, כי חודש טוב אחד עוד לא מגמה.</p>
        <p><b>דוגמה:</b> ינואר נכנסו 7,000 ותקציב 5,500 (+1,500 למאגר). פברואר 6,500 (+1,000). מרץ 4,500 (−1,000). באפריל התקציב יורד לבד ל-4,900, ובמאי ל-4,500. במקום שהמאגר יתרוקן בגלל רצף חודשים חלשים – התקציב מתיישר עם המציאות.</p>
        <p>המספר הגדול במסך הבית = תקציב החודש − מה שכבר הוצאת − חיובים קבועים שעוד יגיעו.</p>
        <h4>חשבונות, אשראי והעברות</h4><p>כל חשבון מנוהל בנפרד: עו״ש אישי, עסק, מזומן, פיקדון. בכל הוצאה בוחרים איך שילמת – והאפליקציה יודעת מאיזה חשבון ומתי הכסף יוצא. <b>אשראי</b> נספר בתקציב ביום הקנייה, אבל יורד מהבנק רק ביום החיוב – לכן "כמה יש לך באמת" כבר מוריד אותו. משכת מזומן או העברת מהעסק? זו <b>העברה</b> – לא הוצאה ולא הכנסה.</p>
        <h4>הכלל של 5 שניות</h4><p>שילמת? פתח, הקלד סכום, לחץ על קטגוריה. נשמר. אל תדחה לערב – מה שלא נרשם מיד, נשכח.</p>
        <h4>טקס חודשי (10 דקות, בתחילת חודש)</h4>
        <p>1. מסך תובנות: איפה חרגת ולמה.<br>2. אשר את התקציב המוצע לחודש החדש (או קבע אחר).<br>3. מאגר מעל היעד? העבר עודף ליעד חיסכון.<br>4. עבור על "חייבים לי" – מי עוד לא שילם?<br>5. התאמה לבנק: היתרות באפליקציה תואמות לבנק?<br>6. גבה.</p>
        <h4>מה היעד</h4><p>מאגר של 3 חודשי תקציב. ברגע שיש לך את זה – חודש חלש הוא אי-נוחות, לא משבר. YNAB קוראים לזה "לחיות מהכסף של החודש שעבר".</p>
        <h4>קופת מס</h4><p>על הכנסות כעוסק פטור מופרש אחוז קבוע לקופה נפרדת. הכסף הזה לא שלך להוצאה – הוא של רשות המסים וביטוח לאומי, רק שהם עוד לא ביקשו.</p></div>`;
    },
  };

  const GOAL_TEMPLATES = [
    { e: '🎓', n: 'שכר לימוד שנתי' },
    { e: '🚗', n: 'ביטוח וטסט לרכב' },
    { e: '🎁', n: 'מתנות וחגים' },
    { e: '💻', n: 'לפטופ' },
    { e: '✈️', n: 'טיול' },
  ];

  /* ================= content: explanations & tips ================= */
  const INFO = {
    real: ['כמה יש לך באמת', 'כל הכסף בחשבונות ובמזומן, פחות קניות באשראי שעוד לא ירדו מהבנק. הבנק מראה לך יותר – כי האשראי עוד לא חויב. המספר הזה הוא האמת.'],
    buffer: ['המאגר = קרן החירום שלך', 'הכסף הזמין אחרי שהורדנו את קופת המס (של רשות המסים, לא שלך) ויעדי החיסכון. ממנו מגיע התקציב החודשי. כשחודש חלש – המאגר משלים. כשחודש חזק – העודף נשאר בו.'],
    emergency: ['קרן חירום', 'כסף לאירועים לא צפויים: טלפון שנשבר, רופא שיניים, חודש בלי אירועים. כלל אצבע: 3 חודשים של הוצאות הכרחיות בלבד (סופר, תחבורה, טלפון, דיור, בריאות, לימודים) – לא של כל ההוצאות. איפה לשמור: במקום נזיל ובלי סיכון (עו״ש, פיקדון קצר, קרן כספית) – לא בבורסה. השקעות מתחילים רק אחרי שהקרן מלאה.'],
    credit: ['אשראי: מתי הכסף יורד?', 'קנייה באשראי נספרת בתקציב ביום הקנייה, אבל יורדת מהבנק רק ביום החיוב בחודש הבא (למשל ב-10). לכן בעו״ש נראה שיש יותר כסף ממה שיש באמת. האפליקציה מורידה לבד את הסכום מהחשבון ביום החיוב.'],
    debit: ['דביט מול אשראי', 'דביט (ובביט/העברה) – הכסף יורד מיד מהעו״ש. אשראי – יורד פעם בחודש ביום החיוב. שניהם אותה הוצאה בתקציב; ההבדל רק מתי העו״ש רואה אותה.'],
    installments: ['תשלומים', 'קנייה של 1,200 ב-4 תשלומים = 300 בכל חודש בתקציב, במשך 4 חודשים. נוח – אבל זו התחייבות עתידית: התקציב של החודשים הבאים כבר "תפוס". מעל 20% מהתקציב בתשלומים = דגל אדום. ותבדוק תמיד אם התשלומים "ללא ריבית" באמת.'],
    adaptive: ['תקציב מסתגל', 'בתחילת כל חודש: הנמוך מבין ממוצע ההכנסה של 3 ושל 6 החודשים האחרונים, מתוקן לפי מצב המאגר. יורד מיד כשההכנסה יורדת, עולה בהדרגה (חצי מהפער בחודש). במהלך החודש לא זז – כדי שתוכל לתכנן.'],
    tax: ['קופת מס', 'מכל הכנסה כעוסק פטור מופרשים 30% לקופה של אותה שנה. זה כסף של מס הכנסה וביטוח לאומי – רק שהם עוד לא ביקשו. כל שנה מנוהלת בנפרד: תשלומים (מקדמות, מס, ביטוח לאומי) נרשמים לשנה שעליה הם משולמים. אחרי שרו״ח סגר את השנה – "סגירת שנה": רושמים כמה עוד נשאר לשלם, ומשחררים את השאר (כולו או חלק) לכסף הפנוי.'],
    saving: ['חסכונות', 'פיקדון, קופת גמל להשקעה, חיסכון לילד – וגם יעדים שסימנת בצד. הכסף שלך, אבל לא זמין להוצאה: נכלל ב"כמה יש לך", לא ב"פנוי" ולא בתקציב. מכניסים אליו כסף ב"העברה" (למשל מהעו״ש לפיקדון). במסך החסכונות רואים את ההצטברות לאורך 12 חודשים.'],
    compound: ['ריבית דריבית', 'הרווח מרוויח בעצמו. 500 ₪ בחודש בתשואה שנתית של 5% – אחרי 10 שנים הפקדת 60,000, ויש לך בערך 77,600. אחרי 20 שנה הפקדת 120,000 ויש לך בערך 205,000. הזמן הוא המשתנה הכי חזק – ולכן גם 200 ₪ בחודש מגיל 20 שווים יותר מ-500 מגיל 35. (חישוב לפני מס ודמי ניהול; תשואה בעבר לא מבטיחה עתיד.)'],
    recurring: ['הוצאות קבועות', 'כל מה שיורד אוטומטית: שכירות, טלפון, מנויים, שכר לימוד. אפשר לקבוע תאריך התחלה ומספר חודשים (למשל לימודים ל-10 חודשים). הן נרשמות לבד ביום החיוב, ומנוכות מראש מ"נשאר להוציא".'],
    transfer: ['העברה', 'כסף שעובר מכיס לכיס: משיכה מכספומט, מהעסק לפרטי, הפקדה לפיקדון. לא הוצאה ולא הכנסה – רק היתרות בחשבונות משתנות.'],
  };
  const TIP_TOPICS = { budget: 'תקציב', credit: 'אשראי', save: 'חיסכון', tax: 'מס ועוסק פטור', bank: 'בנק', buy: 'קניות', income: 'הכנסות' };
  const TIPS = [
    ['budget', 'התקציב המסתגל עובד רק אם כל הוצאה נרשמת. 5 שניות בקופה חוסכות שעה של ניחושים בסוף החודש.'],
    ['budget', 'הגדר תקרה רק לקטגוריה אחת שבורחת לך. תקציב לכל דבר = לא עומדים באף אחד.'],
    ['budget', 'הסכום החשוב בחודש הוא לא כמה הרווחת – אלא כמה נשאר.'],
    ['budget', 'חודש חזק? לפני שמוציאים, בדוק כמה המאגר מכסה. רק מה שמעל היעד הוא באמת "עודף".'],
    ['budget', 'הוצאות שנתיות (שכר לימוד, ביטוח רכב, מתנות לחגים) הן לא הפתעה. חלק ב-12 והפרש כל חודש ליעד.'],
    ['budget', 'אוכל בחוץ הוא בדרך כלל הקטגוריה שהכי בורחת. לא חייבים לוותר – רק להחליט מראש כמה בחודש.'],
    ['budget', 'יום בלי הוצאות פעם בשבוע עושה יותר ממה שנדמה: 4 ימים בחודש × 60 ₪ = כמעט 3,000 ₪ בשנה.'],
    ['budget', 'סוף חודש: 10 דקות של סיכום שוות יותר מכל אפליקציה. מה עבד, מה ברח, מה משנים.'],
    ['credit', '"תשלומים ללא ריבית" ו"קרדיט" זה לא אותו דבר. בעסקת קרדיט משלמים ריבית – תמיד תשאל לפני שמאשרים.'],
    ['credit', '3 עסקאות של 4 תשלומים = 4 חודשים שבהם חלק מהתקציב כבר תפוס עוד לפני שהחודש התחיל.'],
    ['credit', 'האשראי יורד רק ביום החיוב, ולכן העו״ש נראה מלא יותר ממה שהוא. "כמה יש לך באמת" כבר מוריד את זה.'],
    ['credit', 'כרטיס נוסף "לחירום" נוטה להפוך לכרטיס להוצאות רגילות. מספיק אחד אישי ואחד לעסק.'],
    ['credit', 'עבור על פירוט האשראי פעם בחודש. חיובים כפולים ומנויים ששכחת מהם מתגלים רק כך.'],
    ['credit', 'אוכל או בילוי בתשלומים – סימן שהתקציב החודשי לא מחזיק. עדיף לצמצם מאשר לדחות לחודש הבא.'],
    ['credit', 'קנייה בכרטיס העסקי יורדת מחשבון העסק. הקפד לשלם בו רק על דברים של העסק – כך התמונה נשארת נקייה.'],
    ['save', 'קרן חירום לא אמורה להרוויח. התפקיד שלה להיות שם ביום רע – נזילה ובטוחה.'],
    ['save', 'קודם קרן חירום, אחר כך השקעות. השקעה שצריך למשוך באמצע ירידה – היא הפסד.'],
    ['save', 'חיסכון אוטומטי מנצח כוח רצון: העברה קבועה לפיקדון ביום שהכסף נכנס.'],
    ['save', 'ריבית דריבית אוהבת זמן: 300 ₪ בחודש מגיל 22 עשויים להצטבר ליותר מ-500 ₪ בחודש מגיל 32.'],
    ['save', 'קופת גמל להשקעה: חיסכון גמיש שאפשר למשוך בכל זמן, עם הטבת מס אם מושכים כקצבה בגיל פרישה.'],
    ['save', 'דמי ניהול של 1% נשמעים מעט – אבל לאורך 20 שנה הם יכולים לאכול חלק גדול מהרווח. תמיד תשאל ותתמקח.'],
    ['save', 'כסף שיושב בעו״ש מעל קרן החירום והתקציב נשחק באינפלציה. שווה לחשוב איפה הוא יעבוד בשבילך.'],
    ['save', 'ויתרת על קנייה? העבר את הסכום לחיסכון באותו יום – אחרת הוא פשוט "יתאדה".'],
    ['tax', 'עוסק פטור: קבלה על כל תשלום שקיבלת. זו חובה, וזה גם מה שמגן עליך מול רשות המסים.'],
    ['tax', 'תקרת עוסק פטור נמדדת לפי מחזור – כל מה שנכנס – לא לפי רווח.'],
    ['tax', 'כסף בקופת המס הוא לא שלך להוצאה. הוא של מס הכנסה וביטוח לאומי, רק שהם עוד לא ביקשו.'],
    ['tax', 'השאר את כסף המס בחשבון העסק. כך הוא לא מתערבב בהוצאות היומיומיות.'],
    ['tax', 'עבדת אצל כמה מעסיקים באותה שנה? כדאי לעשות תיאום מס – כדי לא לשלם יותר מדי במהלך השנה.'],
    ['tax', 'תואר אקדמי מזכה בנקודות זיכוי במס אחרי הסיום. כדאי לבדוק כשמתחילים לעבוד.'],
    ['tax', 'שווה לבדוק עם רו״ח אם עדיף לך מסלול "בעל עסק זעיר" (ניכוי הוצאות קבוע) או ניכוי ההוצאות בפועל.'],
    ['tax', 'פגישה עם רו״ח בתחילת השנה עולה מעט ביחס לטעויות שהיא חוסכת – במיוחד כשיש גם תלוש וגם עוסק פטור.'],
    ['tax', 'אחרי שהשנה נסגרה מול רו״ח – סגור אותה גם כאן ושחרר את מה שנשאר בקופה. זה כסף שלך.'],
    ['bank', 'מינוס בעו״ש הוא כנראה ההלוואה הכי יקרה שתיקח. קודם יוצאים מהמינוס – אחר כך חוסכים.'],
    ['bank', 'סטודנט? בדוק שאתה במסלול לסטודנטים בבנק – לרוב יש הנחות בעמלות, אבל לא תמיד אוטומטית.'],
    ['bank', 'עבור פעם בשנה על העמלות בדף החשבון. עמלה של 10 ₪ בחודש היא 120 ₪ בשנה.'],
    ['bank', 'התאמה לבנק פעם בחודש. סטייה קטנה שלא תופסים היום הופכת לחור גדול.'],
    ['bank', 'ביט ופייבוקס מרגישים כמו "לא באמת כסף". זה כסף – כל העברה יוצאת מהעו״ש.'],
    ['bank', 'גבה את האפליקציה פעם בשבועיים. בלי גיבוי, טלפון אבוד = כל ההיסטוריה אבודה.'],
    ['buy', 'כלל 48 השעות: רוצה משהו לא מתוכנן מעל 200 ₪? רשום ברשימת המשאלות וחכה יומיים.'],
    ['buy', 'לפני קנייה גדולה: כמה אירועים אני צריך לעבוד בשביל זה?'],
    ['buy', 'עבור פעם ב-3 חודשים על המנויים. מנוי שלא השתמשת בו בחודש האחרון – בטל. תמיד אפשר לחזור.'],
    ['buy', 'חבילת סלולר: אם אתה משלם מעל 50 ₪ לחודש, סביר שיש חבילה דומה בפחות. 10 דקות בדיקה פעם בשנה.'],
    ['buy', 'בדוק ביטוחים כפולים: הרבה סטודנטים משלמים על כיסוי שכבר יש להם דרך הקופה או ההורים.'],
    ['buy', 'קנית באינטרנט או בטלפון? לרוב אפשר לבטל תוך 14 יום לפי חוק הגנת הצרכן (בתנאים, לפעמים עם דמי ביטול).'],
    ['buy', 'מזומן בארנק נעלם הכי מהר. תעד ברגע שאתה משלם – גם 12 ₪.'],
    ['buy', 'קפה ב-15 ₪ כל יום עבודה = כ-3,600 ₪ בשנה. לא חייבים לוותר – רק לדעת את המחיר.'],
    ['income', 'בקש מקדמה מלקוחות חדשים. "חייבים לי" שגדל הוא סיכון.'],
    ['income', 'שלח תזכורת תשלום ביום שבו המועד עבר – לא אחרי שבוע. כל יום שעובר מוריד את הסיכוי לגבות.'],
    ['income', 'חודש חלש הוא הזמן לבנות את החודשים הבאים: לקוחות חדשים, הצעות, בקשה להמלצות.'],
    ['income', 'כשאתה מתמחר אירוע – זכור שמכל 1,000 ₪ כעוסק פטור, 300 הולכים לקופת המס.'],
    ['income', 'הכסף מההורים הוא הכנסה לכל דבר. אם לא רושמים אותו, התמונה מעוותת.'],
    ['income', 'דע מה הממוצע שלך לאירוע. כשמבקשים העלאה – יש לך מספר לעמוד מאחוריו.'],
  ];
  function tipContext() {
    const T = totals(), cm = curMonth(), want = [];
    const idx = (part) => TIPS.findIndex((t) => t[1].includes(part));
    if (S.accounts.some((a) => a.kind === 'bank' && (T.bal[a.id] || 0) < 0)) want.push(idx('מינוס בעו״ש'));
    if (S.tx.some((x) => x.g && chargeDate(x) > today())) want.push(idx('3 עסקאות של 4'), idx('"תשלומים ללא ריבית"'));
    if (S.tx.filter((x) => x.t === 'exp' && x.m === 'cash' && x.d.startsWith(cm)).length >= 5) want.push(idx('מזומן בארנק'));
    if (S.recv.some((r) => r.paid && catById(r.c).src === 'patur' && !r.rc)) want.push(idx('קבלה על כל תשלום'));
    if (recvOverdue().length) want.push(idx('שלח תזכורת תשלום'));
    if (S.settings.salary && T.buffer >= 0 && T.buffer < essentialMonthly() * 3) want.push(idx('קרן חירום לא אמורה'), idx('קודם קרן חירום'));
    if (S.settings.salary && T.runway >= S.settings.bufferTarget) want.push(idx('נשחק באינפלציה'), idx('חיסכון אוטומטי'));
    if (S.cards.some((c) => c.acc === 'biz')) want.push(idx('בכרטיס העסקי'));
    if (taxYears().some((o) => !o.closed && o.y < yearOf(today()) && o.left > 0)) want.push(idx('אחרי שהשנה נסגרה'));
    return want.filter((i) => i >= 0);
  }
  function tipHtml() {
    const ctx = tipContext();
    const doy = daysBetween(`${today().slice(0, 4)}-01-01`, today());
    const shift = S.settings.tipShift || 0;
    const pool = ctx.length && (doy + shift) % 2 === 0 ? ctx : TIPS.map((_, i) => i);
    const i = pool[(doy + shift) % pool.length];
    const [topic, text] = TIPS[i];
    return `<div class="tip section" role="note"><div class="tip-h"><span>💡 טיפ היום <span class="pill">${TIP_TOPICS[topic]}</span></span><button data-act="tip-next" type="button">עוד טיפ ›</button></div><div class="tip-b">${esc(text)}</div><button class="link-in" data-act="page" data-v="tips" type="button">כל הטיפים</button></div>`;
  }
  function infoSheet(k) {
    const it = INFO[k]; if (!it) return;
    openSheet(`<h3>ⓘ ${esc(it[0])}</h3><p class="prose">${esc(it[1])}</p><button class="btn" data-x type="button">הבנתי</button>`, (sh) => { $('[data-x]', sh).onclick = () => closeSheet(); });
  }

  /* ================= tour ================= */
  const TOUR = [
    ['👋', 'ברוך הבא לקופה', 'אפליקציה לניהול כסף כשההכנסה לא קבועה. הכול נשמר רק בטלפון שלך, מוצפן. 5 מסכים קצרים ואתה מוכן.'],
    ['🎯', 'המספר הגדול', '"נשאר להוציא" = התקציב של החודש פחות מה שכבר הוצאת. התקציב מתעדכן לבד בתחילת כל חודש לפי ההכנסות שלך – ואתה מאשר.'],
    ['⚡', 'הוספה ב-5 שניות', 'לחץ + ← סכום ← (הערה, לא חובה) ← קטגוריה = נשמר. מה שאתה קונה שוב ושוב יופיע ככפתור של לחיצה אחת. בחר אשראי / דביט / מזומן / ביט – והאפליקציה יודעת מאיפה ומתי הכסף יורד.'],
    ['🏦', 'חשבונות ואשראי', 'עו״ש, עסק, מזומן, פיקדון – כל אחד בנפרד. משכת מזומן? "העברה". קנית באשראי? יורד לבד ביום החיוב. במסך הבית: כמה יש לך באמת ובכל חשבון.'],
    ['🔒', 'פרטיות וגיבוי', 'אין שרת ואין חשבון – רק אתה. המחיר: אם הטלפון אובד ואין גיבוי, הנתונים אבודים. גבה פעם בשבועיים (עוד ← גיבוי). ⓘ ליד כל מושג מסביר אותו.'],
  ];
  function startTour(i = 0) {
    const [e, t, d] = TOUR[i];
    openSheet(`<div class="tour"><div class="tour-e" aria-hidden="true">${e}</div><h3>${esc(t)}</h3><p class="prose">${esc(d)}</p>
      <div class="dots-t" aria-label="שלב ${i + 1} מתוך ${TOUR.length}">${TOUR.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
      <button class="btn" data-tn type="button">${i < TOUR.length - 1 ? 'הבא' : 'יאללה, מתחילים'}</button>${i < TOUR.length - 1 ? '<button class="btn sec" data-ts type="button">דלג</button>' : ''}</div>`, (sh) => {
      const done = () => { S.settings.tourDone = true; persist(); closeSheet(); };
      $('[data-tn]', sh).onclick = () => { if (i < TOUR.length - 1) startTour(i + 1); else done(); };
      $('[data-ts]', sh) && ($('[data-ts]', sh).onclick = done);
    });
  }

  /* ================= calculators ================= */
  function calcUpdate() {
    const v = (id) => parseAmount($('#' + id)?.value) || 0;
    const p = v('h-p'), f = v('h-f'), r = v('h-r');
    const yearly = p * f * 52;
    if ($('#h-out')) $('#h-out').innerHTML = `<div class="kv"><span>בחודש</span><b>${money(yearly / 12)}</b></div><div class="kv"><span>בשנה</span><b>${money(yearly)}</b></div>
      ${eventPay() ? `<div class="kv"><span>שווה בעבודה</span><b>${(yearly / eventPay()).toFixed(1)} אירועים בשנה</b></div>` : ''}
      <div class="small" style="margin:8px 0 2px;font-weight:700">ואם היית משקיע את זה במקום (${r}% בשנה):</div>
      ${[5, 10, 20].map((y) => `<div class="kv"><span>אחרי ${y} שנים</span><b class="good">${money(fv(yearly / 12, r, y))}</b></div>`).join('')}
      <p class="small muted" style="margin:6px 0 0">לא חייבים לוותר – רק לדעת כמה זה באמת עולה, ולבחור.</p>`;
    const ci = v('c-i'), cmn = v('c-m'), cr = v('c-r'), cy = Math.min(60, Math.round(v('c-y')));
    if (!$('#c-out')) return;
    const total = fv(cmn, cr, cy, ci), dep = ci + cmn * 12 * cy;
    const W = 320, H = 120, bars = Math.min(cy, 30), step = cy / Math.max(1, bars);
    const pts = Array.from({ length: bars }, (_, i) => { const y = Math.round((i + 1) * step); return { y, val: fv(cmn, cr, y, ci), dep: ci + cmn * 12 * y }; });
    const mx = Math.max(1, ...pts.map((q) => q.val));
    const bw = W / Math.max(1, bars);
    const svg = `<svg class="chart" viewBox="0 0 ${W} ${H + 14}" role="img" aria-label="צמיחה לאורך השנים">${pts.map((q, i) => { const x = W - (i + 1) * bw; const h1 = (q.val / mx) * H, h2 = (q.dep / mx) * H; return `<rect x="${x + 1}" y="${H - h1}" width="${bw - 2}" height="${h1}" rx="2" fill="var(--good)" opacity=".85"/><rect x="${x + 1}" y="${H - h2}" width="${bw - 2}" height="${h2}" rx="2" fill="var(--ink-3)"/>`; }).join('')}<text x="${W}" y="${H + 12}" font-size="10" fill="var(--ink-3)" text-anchor="end">שנה 1</text><text x="0" y="${H + 12}" font-size="10" fill="var(--ink-3)">שנה ${cy}</text></svg>`;
    $('#c-out').innerHTML = `<div class="kv"><span>סה״כ אחרי ${cy} שנים</span><b class="good">${money(total)}</b></div><div class="kv"><span>מתוכם הפקדת</span><b>${money(dep)}</b></div><div class="kv"><span>רווח מריבית דריבית</span><b class="good">${money(total - dep)}</b></div>${cy > 0 ? svg + '<div class="legend"><span><i style="background:var(--ink-3)"></i>הפקדות</span><span><i style="background:var(--good)"></i>שווי</span></div>' : ''}`;
  }
  const fv = (monthly, ratePct, years, initial = 0) => { const r = ratePct / 100 / 12, n = years * 12; return r ? initial * (1 + r) ** n + monthly * (((1 + r) ** n - 1) / r) : initial + monthly * n; };
  /* ================= sheets: transaction ================= */
  function usageOrder(t) {
    const since = addDays(today(), -60), cnt = {};
    for (const x of S.tx) if (x.t === t && x.d >= since) cnt[x.c] = (cnt[x.c] || 0) + 1;
    return visibleCats(t).map((c, i) => ({ c, k: (cnt[c.id] || 0) * 100 - i })).sort((a, b) => b.k - a.k).map((o) => o.c);
  }
  function defaultCard() {
    const since = addDays(today(), -60), cnt = {};
    for (const x of S.tx) if (isCredit(x) && !x.g && !x.rid && x.d >= since && x.d <= today()) cnt[x.card || S.cards[0].id] = (cnt[x.card || S.cards[0].id] || 0) + 1;
    const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0];
    return top && S.cards.find((c) => c.id === top[0]) ? top[0] : S.cards[0].id;
  }
  function defaultMethod() {
    const since = addDays(today(), -30), cnt = { credit: 0, debit: 0, cash: 0, bit: 0, check: 0 };
    for (const x of S.tx) if (x.t === 'exp' && x.m in cnt && x.d >= since && x.d <= today() && !x.rid && !x.g && catById(x.c).special !== 'adjust') cnt[x.m]++;
    const [top, n] = Object.entries(cnt).sort((p, q) => q[1] - p[1])[0];
    return n > 0 ? top : 'credit';
  }
  const KEYWORDS = [
    [/קפה|אספרסו|הפוך|מאפה|קרואסון|בית קפה/, 'coffee'], [/סופר|שופרסל|רמי לוי|ויקטורי|יוחננוף|מכולת|טיב טעם|אושר עד/, 'super'],
    [/מסעדה|פיצה|המבורגר|שווארמה|פלאפל|סושי|וולט|wolt|תן ביס|משלוח אוכל|ארוחה/i, 'food'], [/מונית|גט|gett|אוטובוס|רכבת|רב.?קו|מטרו|יאנגו/i, 'transport'],
    [/דלק|חניה|חנייה|טסט|מוסך|ביטוח רכב/, 'car'], [/בר|מסיבה|הופעה|סרט|קולנוע|בירה|אלכוהול|מועדון/, 'fun'], [/בגד|נעליים|חולצה|זארה|קסטרו|h&m/i, 'clothes'],
    [/ספר|צילומים|קורס|שכר לימוד|אוניברסיטה|מכללה/, 'study'], [/תרופה|רופא|סופר.?פארם|בית מרקחת|רופא שיניים/, 'health'], [/מתנה|יום הולדת|חתונה/, 'gifts'],
    [/חדר כושר|ספורט|כדורגל|סטודיו/, 'sport'], [/ספוטיפיי|נטפליקס|spotify|netflix|apple|icloud|מנוי/i, 'subs'],
  ];
  function catForNote(n, t) {
    const q = n.trim().toLowerCase();
    if (q.length < 2) return null;
    let best = null;
    for (const x of S.tx) {
      if (x.t !== t || !x.n || catById(x.c).hidden) continue;
      const xn = x.n.toLowerCase();
      if ((xn === q || xn.startsWith(q)) && (!best || x.ts > best.ts)) best = x;
    }
    if (best) return best.c;
    if (t === 'exp') for (const [re, c] of KEYWORDS) if (re.test(q) && S.categories.find((k) => k.id === c && !k.hidden)) return c;
    return null;
  }
  function quickPatterns() {
    const since = addDays(today(), -60), map = {};
    for (const x of S.tx) {
      if (x.t !== 'exp' || x.rid || x.d < since || catById(x.c).special || catById(x.c).hidden) continue;
      const k = x.c + '|' + (x.n || '').trim();
      const m = map[k] || (map[k] = { c: x.c, n: (x.n || '').trim(), cnt: 0, last: x, amts: [] });
      m.cnt++; m.amts.push(x.a); if (x.ts > m.last.ts) m.last = x;
    }
    // one-tap only for purchases with a stable price (coffee yes, supermarket no)
    const stable = (a) => { const avg = a.reduce((p, v) => p + v, 0) / a.length; return avg > 0 && Math.max(...a.map((v) => Math.abs(v - avg))) / avg <= 0.2; };
    return Object.values(map).filter((m) => m.cnt >= 2 && stable(m.amts) && (m.n || m.last.a <= 200)).sort((a, b) => b.cnt - a.cnt || b.last.ts - a.last.ts).slice(0, 4)
      .map((m) => ({ c: m.c, n: m.n, a: m.last.a, m: m.last.m }));
  }
  const XFER_PRESETS = [
    { e: '🏧', n: 'משיכה מכספומט', from: 'bank', to: 'cash' },
    { e: '💼', n: 'מהעסק לפרטי', from: 'biz', to: 'bank' },
    { e: '💵', n: 'הפקדת מזומן', from: 'cash', to: 'bank' },
  ];
  const xferPresets = () => { const sv = S.accounts.find((a) => a.kind === 'save' && !a.hidden); return sv ? [...XFER_PRESETS, { e: '🔒', n: 'הפקדה לחיסכון', from: 'bank', to: sv.id }] : XFER_PRESETS; };
  const eventWorth = (a) => { const ep = eventPay(); return ep > 0 && a >= 100 ? `≈ ${(a / ep).toFixed(1).replace(/\.0$/, '')} אירועי עבודה` : ''; };
  function txSheet(existing, presetType, prefill) {
    const isEdit = !!existing;
    const ex = existing || prefill || {};
    const st = {
      t: ex.t || presetType || 'exp', c: ex.c || null, m: ex.m || defaultMethod(), d: ex.d || today(), n: ex.n || '',
      acc: ex.acc || null, accTouched: isEdit, card: ex.card || defaultCard(), inst: 1,
      from: ex.from || 'bank', to: ex.to || 'cash', details: false, picked: isEdit,
    };
    if (!S.accounts.find((a) => a.id === st.from)) st.from = S.accounts[0].id;
    if (!S.accounts.find((a) => a.id === st.to)) st.to = (S.accounts[1] || S.accounts[0]).id;
    const quick = isEdit ? [] : quickPatterns();
    const curAcc = () => (st.accTouched && st.acc ? st.acc : st.t === 'inc' ? (st.c ? defaultAccFor('inc', null, st.c) : null) : defaultAccFor('exp', st.m));
    const accChips = (attr, sel) => S.accounts.filter((a) => !a.hidden || a.id === sel).map((a) => `<button class="achip ${sel === a.id ? 'on' : ''}" data-${attr}="${a.id}" type="button">${a.e} ${esc(a.n)}</button>`).join('');
    const methodLine = () => {
      if (st.m === 'credit') { const c = cardById(st.card); const cd = chargeDate({ d: st.d, card: c.id }); return `💳 ${esc(c.n)} · יורד ב-${shortDate(cd)} מ${esc(accById(c.acc).n)}${st.inst > 1 ? ` · ${st.inst} תשלומים` : ''}`; }
      return `${METHODS[st.m].e} ${METHODS[st.m].d}${st.m !== 'cash' ? ` · ${esc(accById(curAcc()).n)}` : ''}`;
    };
    const html = () => {
      const seg = `<div class="seg ${st.t}" style="margin-bottom:4px">${[['exp', 'הוצאה'], ['inc', 'הכנסה'], ['xfer', 'העברה']].map(([v, l]) => `<button class="${st.t === v ? 'on' : ''}" data-tt="${v}" type="button">${l}</button>`).join('')}</div>`;
      const amount = `<div class="amount-wrap"><span class="cur" aria-hidden="true">₪</span><input class="amount-in" id="tx-amt" inputmode="decimal" placeholder="0" autocomplete="off" enterkeyhint="next" aria-label="סכום בשקלים" value="${ex.a || ''}"></div>`;
      if (st.t === 'xfer') {
        return seg + (isEdit ? '' : `<div class="quick">${xferPresets().filter((p) => S.accounts.find((a) => a.id === p.from) && S.accounts.find((a) => a.id === p.to)).map((p, i) => `<button class="qchip ${st.from === p.from && st.to === p.to ? 'on' : ''}" data-preset="${i}" type="button">${p.e} ${p.n}</button>`).join('')}</div>`) + amount +
          `<div class="accrow"><span class="al">מ:</span>${accChips('from', st.from)}</div>
          <div class="accrow"><span class="al">אל:</span>${accChips('to', st.to)}</div>
          <input class="in note-in" id="tx-note" aria-label="הערה" placeholder="הערה (לא חובה)" value="${esc(st.n)}" maxlength="80">
          <div class="field" style="margin-top:8px"><input class="in" id="tx-date" aria-label="תאריך" type="date" value="${st.d}"></div>
          <div class="hint">העברה לא נספרת כהוצאה או כהכנסה – הכסף רק עובר מכיס לכיס.</div>
          <button class="btn" data-save type="button" style="margin-top:10px">${isEdit ? 'שמור שינויים' : 'העבר'}</button>${isEdit ? '<button class="btn danger" data-del type="button">מחק העברה</button>' : ''}`;
      }
      const cats = usageOrder(st.t);
      if (isEdit && st.c && !cats.find((c) => c.id === st.c)) cats.push(catById(st.c));
      const patur = st.t === 'inc' && catById(st.c).src === 'patur';
      let mid = '';
      if (st.t === 'exp') {
        const banks = S.accounts.filter((a) => a.kind === 'bank' && !a.hidden);
        let pick = '';
        if (st.m === 'credit') pick = `<div class="accrow"><span class="al">כרטיס:</span>${S.cards.map((c) => `<button class="achip ${st.card === c.id ? 'on' : ''}" data-card="${c.id}" type="button">💳 ${esc(c.n)}</button>`).join('')}${isEdit ? '' : '<button class="achip add" data-newcard type="button">+ כרטיס</button>'}</div>`;
        else if (['debit', 'bit', 'check'].includes(st.m) && banks.length > 1) pick = `<div class="accrow"><span class="al">מחשבון:</span>${banks.map((a) => `<button class="achip ${curAcc() === a.id ? 'on' : ''}" data-acc="${a.id}" type="button">${a.e} ${esc(a.n)}</button>`).join('')}</div>`;
        mid = `<div class="mseg" role="radiogroup" aria-label="אמצעי תשלום">${Object.entries(METHODS).map(([k, v]) => `<button class="${st.m === k ? 'on' : ''}" data-m="${k}" type="button" role="radio" aria-checked="${st.m === k}"><span aria-hidden="true">${v.e}</span>${v.n}</button>`).join('')}</div>
          ${pick}<div class="mline">${methodLine()}</div>`;
      } else {
        const ca = curAcc();
        mid = `<div class="accrow"><span class="al">נכנס ל:</span>${accChips('acc', ca)}</div>${!st.accTouched && !st.c ? '<div class="hint" style="margin-top:2px">אוטומטי לפי הסוג: תלוש ← עו״ש · פטור ← עסק · הורים ← מזומן</div>' : ''}`;
      }
      const det = [];
      det.push(`<input class="in" id="tx-date" aria-label="תאריך" type="date" value="${st.d}" max="${addDays(today(), 366)}">`);
      if (st.t === 'exp' && st.m === 'credit') {
        if (!isEdit) det.push(`<div class="accrow"><span class="al">תשלומים:</span><button class="achip" data-inst="-1" type="button">−</button><b class="num" style="min-width:28px;text-align:center">${st.inst}</b><button class="achip" data-inst="1" type="button">+</button>${st.inst > 1 ? `<span class="small muted">${plainMoney(0)}`.replace(plainMoney(0), '') + `≈ ${plainMoney((parseAmount($('#tx-amt')?.value) || 0) / st.inst)} לחודש</span>` : ''}</div>`);
      }
      return seg + (st.t === 'exp' && quick.length ? `<div class="quick"><div class="ql">לחיצה אחת ונשמר:</div>${quick.map((q, i) => `<button class="qchip" data-quick="${i}" type="button">${catById(q.c).e} ${esc(q.n || catById(q.c).n)} <b>${plainMoney(q.a)}</b></button>`).join('')}</div>` : '') + amount +
        `<input class="in note-in" id="tx-note" placeholder="${st.t === 'exp' ? 'על מה? (לא חובה) – קפה ומאפה, מונית…' : 'מאיפה? (לא חובה) – חתונה, בר מצווה…'}" value="${esc(st.n)}" maxlength="80" enterkeyhint="done" autocomplete="off" aria-label="הערה">
        <div id="note-sug" class="note-sug" aria-live="polite"></div>
        ${mid}
        <button class="details-toggle" data-details type="button">${st.details ? 'הסתר' : `📅 ${dayLabel(st.d)}${st.t === 'exp' && st.m === 'credit' ? (st.inst > 1 ? ` · ${st.inst} תשלומים` : ' · תשלומים?') : ''} · שינוי תאריך ▾`}</button>
        <div id="tx-details" class="det" ${st.details ? '' : 'hidden'}>${det.join('')}</div>
        ${patur ? `<div class="hint">יופרשו ${S.settings.taxPct}% לקופת המס</div>` : ''}
        <div id="big-warn" class="big-warn" role="alert" hidden></div>
        <div class="cat-grid">${cats.map((c) => `<button class="cat ${st.c === c.id ? 'sel' : ''}" data-cat="${c.id}" type="button"><span class="e">${c.e}</span>${esc(c.n)}</button>`).join('')}</div>
        ${isEdit ? `<div style="margin-top:14px"><button class="btn" data-save type="button">שמור שינויים</button>${!ex.g ? '<button class="btn sec" data-dup type="button">⧉ שכפל להיום</button>' : ''}<button class="btn danger" data-del type="button">${ex.g ? 'מחק (כל התשלומים)' : 'מחק תנועה'}</button></div>`
          : `<button class="btn" data-save type="button" style="margin-top:12px" ${st.c ? '' : 'hidden'}>שמור ${st.c ? esc(catById(st.c).e + ' ' + catById(st.c).n) : ''}</button><div class="hint">סכום ← קטגוריה = נשמר. ההערה לא חובה.</div>`}`;
    };
    const sh = openSheet(`<div id="txs"></div>`, () => {});
    const box = $('#txs', sh);
    const readFields = () => {
      const note = $('#tx-note', box), date = $('#tx-date', box);
      if (note) st.n = note.value.trim();
      if (date && date.value) st.d = date.value;
    };
    const draw = () => {
      const amt = $('#tx-amt', box)?.value;
      readFields();
      box.innerHTML = html();
      if (amt !== undefined && !isEdit) $('#tx-amt', box).value = amt;
      else if (amt !== undefined) $('#tx-amt', box).value = amt;
      bind();
    };
    const save = async () => {
      readFields();
      const a = parseAmount($('#tx-amt', box).value);
      if (!(a > 0)) { $('#tx-amt', box).focus(); toast('הקלד סכום'); return; }
      if (st.t === 'xfer') {
        if (st.from === st.to) { toast('בחר שני חשבונות שונים'); return; }
        const data = { t: 'xfer', a, from: st.from, to: st.to, d: st.d, n: st.n };
        closeSheet();
        if (isEdit) { const before = { ...existing }; Object.assign(existing, data); delete existing.c; delete existing.m; delete existing.acc; commit('עודכן', () => Object.assign(existing, before)); }
        else { const tx = { id: uid(), ...data, ts: Date.now() }; S.tx.push(tx); commit(`🔁 ${plainMoney(a)}: ${accById(st.from).n} ← ${accById(st.to).n}`, () => removeTx(tx.id)); }
        return;
      }
      if (!st.c) { toast('בחר קטגוריה'); return; }
      if (!st.bigOk) {
        const hist = S.tx.filter((x) => x.t === st.t && x.c === st.c && x !== existing && !x.g).slice(-12).map((x) => x.a).sort((p, q) => p - q);
        if (hist.length >= 3) {
          const med = hist[Math.floor(hist.length / 2)];
          if (a > Math.max(med * 5, med + 300)) {
            st.bigOk = true;
            const w = $('#big-warn', box);
            if (w) { w.hidden = false; w.innerHTML = `⚠️ ${plainMoney(a)} על ${esc(catById(st.c).n)}? בדרך כלל זה בערך ${plainMoney(med)}.<br><b>לחץ שוב לאישור</b>, או תקן את הסכום.`; w.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
            return;
          }
        }
      }
      const acc = st.t === 'exp' && st.m === 'credit' ? cardById(st.card).acc : curAcc() || defaultAccFor(st.t, st.m, st.c);
      const base = { t: st.t, c: st.c, n: st.n, m: st.t === 'exp' ? st.m : undefined, acc, card: st.t === 'exp' && st.m === 'credit' ? st.card : undefined };
      if (isEdit) {
        const before = { ...existing };
        Object.assign(existing, base, { a, d: st.d });
        delete existing.from; delete existing.to;
        if (existing.t === 'inc') { delete existing.m; delete existing.card; }
        if (existing.m !== 'credit') delete existing.card;
        const cat = catById(st.c);
        existing.r = existing.t === 'inc' && cat.src === 'patur' ? (before.c === st.c && before.a === a && before.r != null ? before.r : round2(a * (S.settings.taxPct / 100))) : 0;
        closeSheet();
        commit('עודכן', () => { for (const k of Object.keys(existing)) delete existing[k]; Object.assign(existing, before); });
        return;
      }
      closeSheet();
      const c = catById(st.c);
      if (st.t === 'exp' && st.m === 'credit' && st.inst > 1) {
        const g = uid(), each = Math.floor((a / st.inst) * 100) / 100, ids = [];
        for (let i = 0; i < st.inst; i++) {
          const amt = i === st.inst - 1 ? round2(a - each * (st.inst - 1)) : each;
          const tx = { id: uid(), ...base, a: amt, d: addMonthsDate(st.d, i), n: `${st.n || c.n} (${i + 1}/${st.inst})`, g, ts: Date.now() + i };
          addTx(tx); ids.push(tx.id);
        }
        commit(`${c.e} ${plainMoney(a)} ב-${st.inst} תשלומים של ${plainMoney(each)}`, () => ids.forEach(removeTx));
        return;
      }
      const tx = { id: uid(), ...base, a, d: st.d, ts: Date.now() };
      addTx(tx);
      const w = st.t === 'exp' ? eventWorth(a) : '';
      const split = tx.r ? ` · ${plainMoney(tx.r)} לקופת המס ${yearOf(tx.d)} · ${plainMoney(a - tx.r)} פנויים` : '';
      commit(`${c.e} ${plainMoney(a)} נשמר${split}${w ? ' · ' + w : ''}`, () => removeTx(tx.id), split ? 6000 : undefined);
    };
    function bind() {
      $$('[data-tt]', box).forEach((b) => b.onclick = () => { if (st.t === b.dataset.tt) return; st.t = b.dataset.tt; st.c = isEdit && existing.t === st.t ? existing.c : null; st.picked = isEdit; st.accTouched = false; draw(); });
      $('[data-details]', box) && ($('[data-details]', box).onclick = () => { st.details = !st.details; draw(); });
      $$('[data-m]', box).forEach((b) => b.onclick = () => { st.m = b.dataset.m; st.accTouched = false; if (st.m !== 'credit') st.inst = 1; draw(); });
      $$('[data-acc]', box).forEach((b) => b.onclick = () => { st.acc = b.dataset.acc; st.accTouched = true; draw(); });
      $$('[data-card]', box).forEach((b) => b.onclick = () => { st.card = b.dataset.card; draw(); });
      $('[data-newcard]', box) && ($('[data-newcard]', box).onclick = () => {
        readFields();
        const keep = { t: 'exp', a: parseAmount($('#tx-amt', box).value) || '', n: st.n, m: 'credit', d: st.d };
        cardSheet(null, (nc) => txSheet(null, 'exp', { ...keep, card: nc.id }));
      });
      $$('[data-inst]', box).forEach((b) => b.onclick = () => { st.inst = Math.max(1, Math.min(36, st.inst + Number(b.dataset.inst))); draw(); });
      $$('[data-from]', box).forEach((b) => b.onclick = () => { st.from = b.dataset.from; draw(); });
      $$('[data-to]', box).forEach((b) => b.onclick = () => { st.to = b.dataset.to; draw(); });
      $$('[data-preset]', box).forEach((b) => b.onclick = () => { const p = xferPresets().filter((q) => S.accounts.find((a) => a.id === q.from) && S.accounts.find((a) => a.id === q.to))[Number(b.dataset.preset)]; st.from = p.from; st.to = p.to; draw(); $('#tx-amt', box).focus(); });
      $$('[data-cat]', box).forEach((b) => b.onclick = () => { st.c = b.dataset.cat; st.picked = true; if (isEdit) draw(); else save(); });
      $$('[data-quick]', box).forEach((b) => b.onclick = () => {
        const q = quick[Number(b.dataset.quick)];
        const m = q.m || defaultMethod();
        const tx = { id: uid(), t: 'exp', a: q.a, c: q.c, d: today(), n: q.n, m, acc: defaultAccFor('exp', m), card: m === 'credit' ? cardById().id : undefined, ts: Date.now() };
        addTx(tx); closeSheet();
        commit(`${catById(q.c).e} ${plainMoney(q.a)} נשמר`, () => removeTx(tx.id));
      });
      const amt = $('#tx-amt', box), note = $('#tx-note', box);
      amt.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); note.focus(); } });
      note.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (st.c || st.t === 'xfer') save(); else note.blur(); } });
      amt.addEventListener('input', () => { st.bigOk = false; const w = $('#big-warn', box); if (w) w.hidden = true; });
      const sugBox = $('#note-sug', box);
      const showSug = () => {
        if (!sugBox) return;
        const q = note.value.trim().toLowerCase();
        if (q.length < 2) { sugBox.innerHTML = ''; return; }
        const seen = new Set(), out = [];
        for (const x of [...S.tx].sort((p, r) => r.ts - p.ts)) {
          if (x.t !== st.t || !x.n || x.g) continue;
          const n = x.n.trim(), ln = n.toLowerCase();
          if (ln === q || seen.has(ln) || !ln.includes(q)) continue;
          seen.add(ln); out.push(n);
          if (out.length >= 3) break;
        }
        sugBox.innerHTML = out.map((n) => `<button class="sug" data-sug="${esc(n)}" type="button">${esc(n)}</button>`).join('');
        $$('[data-sug]', sugBox).forEach((b) => b.onclick = () => { note.value = b.dataset.sug; note.dispatchEvent(new Event('input')); sugBox.innerHTML = ''; });
      };
      if (st.t !== 'xfer') note.addEventListener('input', () => {
        st.n = note.value.trim();
        showSug();
        if (st.picked) return;
        const c = catForNote(note.value, st.t);
        st.c = c;
        $$('[data-cat]', box).forEach((b) => b.classList.toggle('sel', b.dataset.cat === c));
        const sv = $('[data-save]', box);
        if (sv) { sv.hidden = !c; if (c) sv.textContent = `שמור ${catById(c).e} ${catById(c).n}`; }
      });
      $('[data-save]', box).onclick = save;
      if (isEdit && $('[data-dup]', box)) $('[data-dup]', box).onclick = () => {
        readFields();
        const a = parseAmount($('#tx-amt', box).value) || existing.a;
        const copy = { ...existing, id: uid(), a, d: today(), ts: Date.now() };
        delete copy.recv; delete copy.rid;
        if (copy.t === 'inc') copy.r = catById(copy.c).src === 'patur' ? round2(a * S.settings.taxPct / 100) : 0;
        S.tx.push(copy); closeSheet();
        commit(`שוכפל להיום · ${plainMoney(a)}`, () => removeTx(copy.id));
      };
      if (isEdit) {
        $('[data-del]', box).onclick = async () => {
          if (existing.g) {
            const group = S.tx.filter((x) => x.g === existing.g);
            closeSheet();
            group.forEach((x) => removeTx(x.id));
            commit(`נמחקו ${group.length} תשלומים`, () => S.tx.push(...group));
            return;
          }
          const x = removeTx(existing.id);
          closeSheet();
          commit('נמחק', () => { S.tx.push(x); if (x.recv) { const r = S.recv.find((q) => q.id === x.recv); if (r) { r.paid = x.d; r.txId = x.id; } } });
        };
      }
    }
    box.innerHTML = html();
    bind();
    if (!isEdit) $('#tx-amt', box).focus();
  }

  /* ================= sheets: other ================= */
  function formSheet(title, fieldsHtml, onSave, extraButtons = '', onMount) {
    openSheet(`<h3>${esc(title)}</h3>${fieldsHtml}<button class="btn" data-fsave type="button">שמור</button>${extraButtons}<button class="btn sec" data-fcancel type="button">ביטול</button>`, (sh) => {
      $('[data-fsave]', sh).onclick = async () => { const ok = await onSave(sh); if (ok !== false) closeSheet(); };
      $('[data-fcancel]', sh).onclick = () => closeSheet();
      if (onMount) onMount(sh);
    });
  }
  const field = (id, label, value = '', attrs = '', help = '') => `<div class="field"><label for="${id}">${label}</label><input class="in" id="${id}" value="${esc(value)}" ${attrs}>${help ? `<div class="help">${help}</div>` : ''}</div>`;
  const catSelect = (id, t, sel) => `<div class="field"><label for="${id}">קטגוריה</label><select class="in" id="${id}">${S.categories.filter((c) => c.t === t && (!c.hidden || c.id === sel)).map((c) => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${c.e} ${esc(c.n)}</option>`).join('')}</select></div>`;

  function recvSheet(r) {
    const isEdit = !!r;
    const defDue = (cid, d) => catById(cid).src === 'payslip' ? `${addMonths(d.slice(0, 7), 1)}-10` : addDays(d, 30);
    const r0 = r || { n: '', a: '', d: today(), c: 'payslip', due: defDue('payslip', today()), rc: false };
    const incCats = S.categories.filter((c) => c.t === 'inc' && (c.src === 'payslip' || c.src === 'patur' || c.src === 'other'));
    formSheet(isEdit ? 'עריכת תשלום צפוי' : 'אירוע שעוד לא שולם',
      field('r-n', 'שם האירוע / הלקוח', r0.n, 'maxlength="60" placeholder="למשל: חתונה – אולמי הגן"') +
      field('r-a', 'סכום (₪)', r0.a, 'inputmode="decimal"') +
      `<div class="field"><label for="r-c">איך משלמים לך</label><select class="in" id="r-c">${incCats.map((c) => `<option value="${c.id}" ${c.id === r0.c ? 'selected' : ''}>${c.e} ${esc(c.n)}</option>`).join('')}</select></div>` +
      `<div class="btn-row">${field('r-d', 'תאריך האירוע', r0.d, 'type="date"')}${field('r-due', 'צפוי להיכנס עד', r0.due || '', 'type="date"')}</div>` +
      `<label class="check"><input type="checkbox" id="r-rc" ${r0.rc ? 'checked' : ''}> הוצאתי קבלה (לעוסק פטור)</label>`,
      async (sh) => {
        const a = parseAmount($('#r-a', sh).value), n = $('#r-n', sh).value.trim();
        if (!n || !(a > 0)) { toast('חסר שם או סכום'); return false; }
        const data = { n, a, c: $('#r-c', sh).value, d: $('#r-d', sh).value || today(), due: $('#r-due', sh).value || null, rc: $('#r-rc', sh).checked };
        if (isEdit) {
          Object.assign(r, data);
          if (r.txId) { const tx = S.tx.find((x) => x.id === r.txId); if (tx) { tx.a = a; tx.c = data.c; tx.n = n; tx.r = catById(data.c).src === 'patur' ? round2(a * S.settings.taxPct / 100) : 0; } }
        } else S.recv.push({ id: uid(), ...data, paid: null, txId: null });
        commit(isEdit ? 'עודכן' : 'נוסף לרשימת החייבים');
      },
      isEdit ? (r.paid ? `<button class="btn sec" data-unpay type="button">בטל סימון "שולם"</button>` : `<button class="btn" style="background:var(--good)" data-pay type="button">✓ שולם – רשום כהכנסה</button>`) + `<button class="btn danger" data-rdel type="button">מחק</button>` : '',
      (sh) => {
        const dEl = $('#r-d', sh), cEl = $('#r-c', sh), dueEl = $('#r-due', sh);
        let dueTouched = isEdit;
        dueEl.addEventListener('input', () => { dueTouched = true; });
        const upd = () => { if (!dueTouched && dEl.value) dueEl.value = defDue(cEl.value, dEl.value); };
        dEl.addEventListener('change', upd); cEl.addEventListener('change', upd);
        if (!isEdit) return;
        $('[data-pay]', sh) && ($('[data-pay]', sh).onclick = () => {
          const def = defaultAccFor('inc', null, r.c);
          openSheet(`<h3>לאן נכנס הכסף?</h3><p class="prose">${esc(r.n)} · ${plainMoney(r.a)}</p>
            <div class="accrow" style="flex-wrap:wrap">${S.accounts.filter((a) => a.kind !== 'save' && !a.hidden).map((a) => `<button class="achip ${a.id === def ? 'on' : ''}" data-payacc="${a.id}" type="button">${a.e} ${esc(a.n)}</button>`).join('')}</div>
            <button class="btn" data-payok type="button" style="margin-top:12px">✓ רשום כהכנסה</button>`, (s2) => {
            let acc = def;
            $$('[data-payacc]', s2).forEach((b) => b.onclick = () => { acc = b.dataset.payacc; $$('[data-payacc]', s2).forEach((x) => x.classList.toggle('on', x === b)); });
            $('[data-payok]', s2).onclick = () => {
              const tx = { id: uid(), t: 'inc', a: r.a, c: r.c, d: today(), n: r.n, recv: r.id, acc, ts: Date.now() };
              addTx(tx);
              r.paid = today(); r.txId = tx.id;
              closeSheet();
              commit(`+${plainMoney(r.a)} נרשם כהכנסה ל${accById(acc).n}${tx.r ? ` · ${plainMoney(tx.r)} לקופת המס` : ''}`, () => removeTx(tx.id), tx.r ? 6000 : undefined);
            };
          });
        });
        $('[data-unpay]', sh) && ($('[data-unpay]', sh).onclick = () => { if (r.txId) removeTx(r.txId); r.paid = null; r.txId = null; closeSheet(); commit('הסימון בוטל וההכנסה נמחקה'); });
        $('[data-rdel]', sh).onclick = async () => {
          closeSheet();
          const i = S.recv.indexOf(r); S.recv.splice(i, 1);
          commit('נמחק (ההכנסה שנרשמה נשארת)', () => S.recv.splice(i, 0, r));
        };
      });
  }

  function goalSheet(g, tpl) {
    const isEdit = !!g;
    if (!g && tpl) g = undefined;
    const pre = g || tpl || {};
    formSheet(isEdit ? 'עריכת יעד' : 'יעד חדש',
      `<div class="btn-row icon-row">${field('g-e', 'אימוג׳י', pre.e || '🎯', 'maxlength="16" style="text-align:center"')}<div style="flex:3">${field('g-n', 'שם היעד', pre.n || '', 'maxlength="40" placeholder="קרן חירום"')}</div></div>` +
      field('g-t', 'סכום יעד (₪)', g?.target || '', 'inputmode="decimal"') +
      field('g-d', 'עד מתי (לא חובה)', g?.deadline || '', 'type="date"'),
      async (sh) => {
        const n = $('#g-n', sh).value.trim(), target = parseAmount($('#g-t', sh).value);
        if (!n || !(target > 0)) { toast('חסר שם או סכום'); return false; }
        const data = { n, target, e: sanEmoji($('#g-e', sh).value, '🎯'), deadline: $('#g-d', sh).value || null };
        if (isEdit) Object.assign(g, data); else S.goals.push({ id: uid(), ...data, created: today() });
        commit(isEdit ? 'עודכן' : 'יעד נוצר');
      },
      isEdit ? `<button class="btn danger" data-gdel type="button">מחק יעד (הכסף חוזר למאגר)</button>` : '',
      (sh) => {
        if (!isEdit) return;
        $('[data-gdel]', sh).onclick = async () => {
          closeSheet();
          const i = S.goals.indexOf(g), moves = S.goalTx.filter((x) => x.g === g.id);
          S.goals.splice(i, 1); S.goalTx = S.goalTx.filter((x) => x.g !== g.id);
          commit('היעד נמחק', () => { S.goals.splice(i, 0, g); S.goalTx.push(...moves); });
        };
      });
  }
  function goalMoveSheet(g, dir) {
    const saved = goalSaved(g.id), T = totals();
    formSheet(dir > 0 ? `הפקדה ל"${g.n}"` : `משיכה מ"${g.n}"`,
      field('gm-a', 'סכום (₪)', '', 'inputmode="decimal"', dir > 0 ? `מאגר פנוי: ${plainMoney(T.buffer)}` : `ביעד: ${plainMoney(saved)}`),
      async (sh) => {
        const a = parseAmount($('#gm-a', sh).value);
        if (!(a > 0)) { toast('הקלד סכום'); return false; }
        if (dir < 0 && a > saved + 0.001) { toast('אין מספיק כסף ביעד'); return false; }
        const mv = { id: uid(), g: g.id, a: dir * a, d: today() };
        S.goalTx.push(mv);
        commit(dir > 0 ? `${plainMoney(a)} הועברו ליעד` : `${plainMoney(a)} חזרו למאגר`, () => { S.goalTx = S.goalTx.filter((x) => x.id !== mv.id); });
      }, '', (sh) => $('#gm-a', sh).focus());
  }

  function recurringSheet(r) {
    const isEdit = !!r;
    const dNow = new Date().getDate();
    const r0 = r || { n: '', a: '', day: dNow, c: 'subs', m: 'debit', acc: defaultAccFor('exp', 'debit'), card: cardById().id, start: curMonth(), count: 0 };
    const banks = S.accounts.filter((a) => a.kind === 'bank' && !a.hidden);
    const monthOpts = Array.from({ length: 15 }, (_, i) => addMonths(curMonth(), i - 2));
    formSheet(isEdit ? 'עריכת הוצאה קבועה' : 'הוצאה קבועה חדשה',
      field('rc-n', 'שם', r0.n, 'maxlength="40" placeholder="למשל: שכירות / שכר לימוד"') +
      `<div class="btn-row">${field('rc-a', 'סכום בכל חודש (₪)', r0.a, 'inputmode="decimal"')}${field('rc-day', 'יום בחודש', r0.day, 'inputmode="numeric"')}</div>` +
      catSelect('rc-c', 'exp', r0.c) +
      `<div class="field"><label for="rc-m">אמצעי תשלום</label><select class="in" id="rc-m">${Object.entries(METHODS).map(([k, v]) => `<option value="${k}" ${r0.m === k ? 'selected' : ''}>${v.e} ${v.n}</option>`).join('')}</select></div>
      <div class="field" id="rc-accw"><label for="rc-acc">יורד מחשבון</label><select class="in" id="rc-acc">${banks.map((a) => `<option value="${a.id}" ${r0.acc === a.id ? 'selected' : ''}>${a.e} ${esc(a.n)}</option>`).join('')}</select></div>
      <div class="field" id="rc-cardw"><label for="rc-card">כרטיס</label><select class="in" id="rc-card">${S.cards.map((c) => `<option value="${c.id}" ${r0.card === c.id ? 'selected' : ''}>💳 ${esc(c.n)}</option>`).join('')}</select></div>
      <div class="btn-row">
        <div class="field" style="flex:1"><label for="rc-start">מתחיל בחודש</label><select class="in" id="rc-start">${monthOpts.map((mk) => `<option value="${mk}" ${r0.start === mk ? 'selected' : ''}>${monthName(mk)}</option>`).join('')}</select></div>
        ${field('rc-count', 'כמה חודשים? (0 = ללא הגבלה)', r0.count || 0, 'inputmode="numeric"')}
      </div>
      <div class="help" id="rc-sum" style="margin:-4px 4px 10px"></div>` +
      (isEdit ? `<label class="check"><input type="checkbox" id="rc-on" ${r.on ? 'checked' : ''}> פעילה</label>` : ''),
      async (sh) => {
        const n = $('#rc-n', sh).value.trim(), a = parseAmount($('#rc-a', sh).value);
        const day = Math.min(31, Math.max(1, parseInt($('#rc-day', sh).value, 10) || 1));
        const count = Math.max(0, Math.min(120, parseInt($('#rc-count', sh).value, 10) || 0));
        if (!n || !(a > 0)) { toast('חסר שם או סכום'); return false; }
        const m = $('#rc-m', sh).value;
        const data = { n, a, day, c: $('#rc-c', sh).value, m, acc: m === 'cash' ? defaultAccFor('exp', 'cash') : $('#rc-acc', sh).value, card: $('#rc-card', sh).value, count };
        if (isEdit) {
          const startChanged = $('#rc-start', sh).value !== r.start && !r.done;
          Object.assign(r, data, { on: $('#rc-on', sh).checked });
          if (startChanged) { r.start = $('#rc-start', sh).value; r.last = null; }
        } else S.recurring.push({ id: uid(), ...data, on: true, start: $('#rc-start', sh).value, last: null, done: 0 });
        const posted = postRecurring();
        commit(isEdit ? 'עודכן' : `נוספה${posted ? ` ונרשמו ${posted} חיובים שכבר עברו` : ''}`);
      },
      isEdit ? `<button class="btn danger" data-rcdel type="button">מחק (תנועות שנרשמו נשארות)</button>` : '',
      (sh) => {
        const upd = () => {
          const m = $('#rc-m', sh).value;
          $('#rc-accw', sh).hidden = m === 'cash' || m === 'credit';
          $('#rc-cardw', sh).hidden = m !== 'credit';
          const cnt = parseInt($('#rc-count', sh).value, 10) || 0, a = parseAmount($('#rc-a', sh).value) || 0, st0 = $('#rc-start', sh).value;
          $('#rc-sum', sh).textContent = cnt > 0 ? `${cnt} חיובים: ${monthName(st0)} עד ${monthName(addMonths(st0, cnt - 1))}${a ? ` · סה״כ ${plainMoney(a * cnt)}` : ''}` : 'ללא תאריך סיום – עד שתעצור.';
        };
        ['rc-m', 'rc-count', 'rc-a', 'rc-start'].forEach((id) => { $('#' + id, sh).addEventListener('input', upd); $('#' + id, sh).addEventListener('change', upd); });
        upd();
        if (!isEdit) return;
        $('[data-rcdel]', sh).onclick = () => { closeSheet(); const i = S.recurring.indexOf(r); S.recurring.splice(i, 1); commit('נמחקה', () => S.recurring.splice(i, 0, r)); };
      });
  }
  const recLeft = (r) => (r.count > 0 ? Math.max(0, r.count - (r.done || 0)) : null);

  function accountSheet(a, presetKind) {
    const isEdit = !!a;
    const T = totals();
    const banks = S.accounts.filter((x) => x.kind === 'bank' && (!a || x.id !== a.id));
    const a0 = a || (presetKind === 'save' ? { n: '', e: '🔒', kind: 'save', opening: 0, parent: 'bank' } : { n: '', e: '🏦', kind: 'bank', opening: 0, parent: '' });
    const used = isEdit && S.tx.some((x) => x.acc === a.id || x.from === a.id || x.to === a.id);
    formSheet(isEdit ? 'עריכת חשבון' : 'חשבון חדש',
      `<div class="btn-row icon-row">${field('ac-e', 'אייקון', a0.e, 'maxlength="16" style="text-align:center"')}<div style="flex:3">${field('ac-n', 'שם', a0.n, 'maxlength="30" placeholder="למשל: פיקדון בלאומי"')}</div></div>
      <div class="field"><label for="ac-k">סוג</label><select class="in" id="ac-k">${Object.entries(ACC_KINDS).map(([k, v]) => `<option value="${k}" ${a0.kind === k ? 'selected' : ''}>${v.e} ${v.n}</option>`).join('')}</select>
        <div class="help">"חיסכון" = הכסף שלך, אבל לא נספר כזמין להוצאה (פיקדון, גמל להשקעה).</div></div>
      <div class="field" id="ac-pw"><label for="ac-p">שייך ל (לתצוגה)</label><select class="in" id="ac-p"><option value="">— לא משויך —</option>${banks.map((b) => `<option value="${b.id}" ${a0.parent === b.id ? 'selected' : ''}>${b.e} ${esc(b.n)}</option>`).join('')}</select></div>` +
      field('ac-o', `יתרה ביום הפתיחה (${shortDate(S.settings.openingDate)})`, a0.opening || 0, 'inputmode="text"', isEdit ? `יתרה נוכחית לפי התיעוד: ${plainMoney(T.bal[a.id] || 0)}` : 'אם פותחים את החשבון היום – פשוט כמה יש בו עכשיו.') +
      (isEdit ? `<label class="check"><input type="checkbox" id="ac-h" ${a.hidden ? 'checked' : ''}> הסתר (חשבון שנסגר)</label>` : ''),
      async (sh) => {
        const n = $('#ac-n', sh).value.trim();
        if (!n) { toast('חסר שם'); return false; }
        const op = parseSigned($('#ac-o', sh).value);
        const kind = $('#ac-k', sh).value;
        const data = { n, e: sanEmoji($('#ac-e', sh).value, ACC_KINDS[kind].e), kind, opening: Number.isFinite(op) ? op : 0, parent: kind === 'save' ? $('#ac-p', sh).value : '' };
        if (isEdit) {
          if (data.kind === 'save' && S.cards.some((c) => c.acc === a.id)) { toast('כרטיס אשראי יורד מהחשבון הזה – לא יכול להיות חיסכון'); return false; }
          const hide = $('#ac-h', sh).checked, bal = totals().bal[a.id] || 0;
          if (hide && !a.hidden && Math.abs(bal) >= 1) { toast(`יש בחשבון ${plainMoney(bal)} – העבר או התאם לאפס לפני הסתרה`); return false; }
          Object.assign(a, data, { hidden: hide });
        } else S.accounts.push({ id: 'a_' + uid(), ...data, since: today() });
        commit(isEdit ? 'החשבון עודכן' : 'החשבון נוסף');
      },
      isEdit ? `<button class="btn sec" data-acrec type="button">⚖️ התאם ליתרה בבנק</button><button class="btn sec" data-actx type="button">📋 תנועות בחשבון</button>${!used && S.accounts.length > 1 && !S.cards.some((c) => c.acc === a.id) ? '<button class="btn danger" data-acdel type="button">מחק חשבון</button>' : ''}` : '',
      (sh) => {
        const kindEmojis = Object.values(ACC_KINDS).map((k) => k.e);
        const upd = () => { $('#ac-pw', sh).hidden = $('#ac-k', sh).value !== 'save'; };
        $('#ac-k', sh).addEventListener('change', () => { const e = $('#ac-e', sh); if (!e.value.trim() || kindEmojis.includes(e.value.trim())) e.value = ACC_KINDS[$('#ac-k', sh).value].e; upd(); });
        upd();
        if (!isEdit) return;
        $('[data-acrec]', sh).onclick = () => { closeSheet(); setTimeout(() => reconcileAll(a.id), 250); };
        $('[data-actx]', sh).onclick = () => { closeSheet(); ui.acc = a.id; ui.view = 'tx'; ui.page = null; render(); };
        $('[data-acdel]', sh) && ($('[data-acdel]', sh).onclick = () => { closeSheet(); const i = S.accounts.indexOf(a); S.accounts.splice(i, 1); commit('החשבון נמחק', () => S.accounts.splice(i, 0, a)); });
      });
  }
  function cardSheet(c, onDone) {
    const isEdit = !!c;
    const banks = S.accounts.filter((x) => x.kind === 'bank' && !x.hidden);
    const hasPersonal = S.cards.some((k) => k.acc === 'bank'), hasBiz = S.cards.some((k) => k.acc === 'biz');
    const c0 = c || (hasPersonal && !hasBiz && banks.find((b) => b.id === 'biz') ? { n: 'אשראי עסקי', day: 10, acc: 'biz' } : { n: '', day: 10, acc: banks[0]?.id });
    const used = isEdit && S.tx.some((x) => isCredit(x) && (x.card || S.cards[0].id) === c.id);
    formSheet(isEdit ? 'עריכת כרטיס' : 'כרטיס אשראי חדש',
      field('cc-n', 'שם הכרטיס', c0.n, 'maxlength="30" placeholder="למשל: אשראי עסקי (מקס)"') +
      field('cc-d', 'יום החיוב בחודש', c0.day, 'inputmode="numeric"', 'בדרך כלל 2, 10 או 15. קניות של חודש יורדות ביום הזה בחודש הבא.') +
      `<div class="field"><label for="cc-a">יורד מחשבון</label><select class="in" id="cc-a">${banks.map((b) => `<option value="${b.id}" ${c0.acc === b.id ? 'selected' : ''}>${b.e} ${esc(b.n)}</option>`).join('')}</select></div>`,
      async (sh) => {
        const n = $('#cc-n', sh).value.trim(), day = Math.min(28, Math.max(1, parseInt($('#cc-d', sh).value, 10) || 10));
        if (!n) { toast('חסר שם'); return false; }
        const data = { n, day, acc: $('#cc-a', sh).value };
        if (isEdit) {
          Object.assign(c, data);
          for (const x of S.tx) if (isCredit(x) && (x.card || S.cards[0].id) === c.id) x.acc = c.acc;
        } else {
          const nc = { id: 'cc_' + uid(), ...data };
          S.cards.push(nc);
          if (onDone) { await persist(); render(); setTimeout(() => onDone(nc), 260); return; }
        }
        commit(isEdit ? 'הכרטיס עודכן' : 'הכרטיס נוסף');
      },
      isEdit && !used && S.cards.length > 1 ? '<button class="btn danger" data-ccdel type="button">מחק כרטיס</button>' : '',
      (sh) => { $('[data-ccdel]', sh) && ($('[data-ccdel]', sh).onclick = () => { closeSheet(); const i = S.cards.indexOf(c); S.cards.splice(i, 1); commit('הכרטיס נמחק', () => S.cards.splice(i, 0, c)); }); });
  }
  function taxCloseSheet(y) {
    const o = taxYears().find((q) => q.y === y);
    if (!o) return;
    if (y >= yearOf(today())) { toast(`שנת ${y} עוד לא הסתיימה – אפשר לסגור אותה רק אחרי שהיא נגמרת`); return; }
    openSheet(`<h3>${o.closed ? 'שחרור יתרה' : 'סגירת שנת מס'} ${esc(y)}</h3>
      <div class="card tc-sum" style="margin-bottom:12px">
        <div class="kv total"><span>בקופה של ${esc(y)}</span><b>${money(o.left)}</b></div>
        <div class="small muted">הופרש ${plainMoney(o.reserved)} · שולם ${plainMoney(o.paid)}${o.released ? ` · שוחרר ${plainMoney(o.released)}` : ''}</div>
      </div>
      ${field('tc-still', `כמה עוד נשאר לשלם על ${esc(y)}? (לפי רו״ח)`, o.closed ? o.still || 0 : '', 'inputmode="decimal" placeholder="0 אם הכול שולם"', 'הסכום הזה יישאר בקופה עד שתשלם.')}
      ${field('tc-rel', 'כמה לשחרר עכשיו לכסף הפנוי? (₪)', '', 'inputmode="decimal"')}
      <div class="quick" id="tc-pcts">${[25, 50, 75, 100].map((p) => `<button class="qchip" data-pct="${p}" type="button">${p}%</button>`).join('')}</div>
      <div class="hint" id="tc-can"></div>
      <label class="check"><input type="checkbox" id="tc-closed" checked> השנה סגורה מול רו״ח</label>
      <button class="btn" data-tcok type="button">שחרר וסגור</button>`, (sh) => {
      const relEl = $('#tc-rel', sh), stillEl = $('#tc-still', sh);
      const filled = () => stillEl.value.trim() !== '' && Number.isFinite(parseAmount(stillEl.value));
      const can = () => Math.max(0, round2(o.left - (parseAmount(stillEl.value) || 0)));
      const upd = (setVal) => {
        $('#tc-can', sh).textContent = filled() ? `אפשר לשחרר עד ${plainMoney(can())} (מה שבקופה פחות מה שעוד צריך לשלם).` : 'קודם רשום כמה עוד נשאר לשלם (0 אם הכול שולם).';
        if (setVal) relEl.value = filled() && can() ? Math.floor(can()) : '';
      };
      stillEl.addEventListener('input', () => upd(true));
      $$('[data-pct]', sh).forEach((b) => b.onclick = () => { if (!filled()) { toast('קודם רשום כמה עוד נשאר לשלם'); stillEl.focus(); return; } relEl.value = Math.floor((can() * Number(b.dataset.pct)) / 100); });
      $('#tc-closed', sh).addEventListener('change', () => { $('[data-tcok]', sh).textContent = $('#tc-closed', sh).checked ? 'שחרר וסגור' : 'שחרר (השנה נשארת פתוחה)'; });
      upd(true);
      $('[data-tcok]', sh).onclick = () => {
        if (!filled()) { toast('רשום כמה עוד נשאר לשלם על השנה (0 אם הכול שולם)'); stillEl.focus(); return; }
        const rel = parseAmount(relEl.value) || 0, still = parseAmount(stillEl.value) || 0;
        if (rel < 0 || rel > can() + 0.01) { toast(`אפשר לשחרר עד ${plainMoney(can())}`); return; }
        const prevMeta = S.taxYears[y] ? { ...S.taxYears[y] } : null;
        const r = rel > 0 ? { id: uid(), d: today(), a: round2(rel), y } : null;
        if (r) S.taxRel.push(r);
        S.taxYears[y] = { closed: $('#tc-closed', sh).checked, still, at: today() };
        closeSheet();
        commit(r ? `${plainMoney(rel)} מקופת ${y} שוחררו לכסף הפנוי 🎉` : `שנת ${y} עודכנה`, () => { if (r) S.taxRel = S.taxRel.filter((q) => q.id !== r.id); if (prevMeta) S.taxYears[y] = prevMeta; else delete S.taxYears[y]; }, 6000);
      };
    });
  }
  function ensureAdjustCats() {
    if (!S.categories.find((c) => c.id === 'adjust_in')) S.categories.push({ id: 'adjust_in', n: 'התאמת יתרה', e: '⚖️', t: 'inc', src: 'other', hidden: true, special: 'adjust' }, { id: 'adjust_out', n: 'התאמת יתרה', e: '⚖️', t: 'exp', hidden: true, special: 'adjust' });
  }
  function reconcileAll(only) {
    const T = totals();
    const accs = S.accounts.filter((a) => !a.hidden && (!only || a.id === only));
    formSheet(only ? `התאמה: ${accById(only).n}` : 'התאמה לבנק',
      `<p class="prose small" style="margin-top:0">כתוב כמה יש <b>בפועל</b> בכל חשבון (לפי אפליקציית הבנק / הארנק). שדה ריק = תואם. ההפרש יירשם כתנועת התאמה, שלא נספרת כהוצאה או כהכנסה.</p>` +
      accs.map((a) => `<div class="obacc"><span>${a.e} ${esc(a.n)}<br><small class="muted">לפי התיעוד: ${plainMoney(T.bal[a.id] || 0)}</small></span><input class="in" data-rcacc="${a.id}" aria-label="יתרה בפועל: ${esc(a.n)}" inputmode="text" placeholder="${Math.round(T.bal[a.id] || 0)}"></div>`).join(''),
      async (sh) => {
        ensureAdjustCats();
        const made = [];
        for (const inp of $$('[data-rcacc]', sh)) {
          const v = parseSigned(inp.value);
          if (!Number.isFinite(v)) continue;
          const diff = round2(v - (T.bal[inp.dataset.rcacc] || 0));
          if (Math.abs(diff) < 1) continue;
          const tx = { id: uid(), t: diff > 0 ? 'inc' : 'exp', a: Math.abs(diff), c: diff > 0 ? 'adjust_in' : 'adjust_out', d: today(), n: 'התאמה ליתרה בפועל', acc: inp.dataset.rcacc, m: diff > 0 ? undefined : 'debit', ts: Date.now() };
          addTx(tx); made.push(tx.id);
        }
        S.settings.lastReconcile = curMonth();
        commit(made.length ? `נרשמו ${made.length} התאמות` : 'הכול תואם 👌', made.length ? () => made.forEach(removeTx) : null);
      });
  }
  function catSheet(c) {
    const isEdit = !!c;
    formSheet(isEdit ? 'עריכת קטגוריה' : 'קטגוריה חדשה',
      `<div class="btn-row icon-row">${field('c-e', 'אימוג׳י', c?.e || '🏷️', 'maxlength="16" style="text-align:center"')}<div style="flex:3">${field('c-n', 'שם', c?.n || '', 'maxlength="24"')}</div></div>` +
      (isEdit ? `${c.t === 'exp' && !c.special ? `<label class="check"><input type="checkbox" id="c-ess" ${c.ess ? 'checked' : ''}> הוצאה הכרחית (נכנסת לחישוב קרן החירום)</label>` : ''}<label class="check"><input type="checkbox" id="c-h" ${c.hidden ? 'checked' : ''}> הסתר ממסך ההוספה</label>` :
        `<div class="field"><label for="c-t">סוג</label><select class="in" id="c-t"><option value="exp">הוצאה</option><option value="inc">הכנסה</option></select></div>
         <label class="check"><input type="checkbox" id="c-patur"> הכנסה כעוסק פטור (מפרישה למס)</label>`),
      async (sh) => {
        const n = $('#c-n', sh).value.trim();
        if (!n) { toast('חסר שם'); return false; }
        const e = sanEmoji($('#c-e', sh).value, '🏷️');
        if (isEdit) Object.assign(c, { n, e, hidden: $('#c-h', sh).checked }, $('#c-ess', sh) ? { ess: $('#c-ess', sh).checked } : {});
        else {
          const t = $('#c-t', sh).value;
          S.categories.push({ id: 'c_' + uid(), n, e, t, ...(t === 'inc' ? { src: $('#c-patur', sh).checked ? 'patur' : 'other' } : {}) });
        }
        commit(isEdit ? 'עודכן' : 'נוספה');
      });
  }

  function changePinSheet() {
    formSheet('שינוי קוד',
      field('p-old', 'קוד נוכחי', '', 'type="password" inputmode="numeric" autocomplete="off"') +
      field('p-new', 'קוד חדש (4 או 6 ספרות)', '', 'type="password" inputmode="numeric" autocomplete="off"') +
      field('p-new2', 'שוב, לאישור', '', 'type="password" inputmode="numeric" autocomplete="off"', 'גיבויים ישנים יישארו מוצפנים עם הקוד הישן.'),
      async (sh) => {
        const o = $('#p-old', sh).value, n1 = $('#p-new', sh).value, n2 = $('#p-new2', sh).value;
        try { await openVault(readVault(), o); } catch { toast('הקוד הנוכחי שגוי'); return false; }
        if (!/^\d{4}$|^\d{6}$/.test(n1)) { toast('קוד חייב להיות 4 או 6 ספרות'); return false; }
        if (n1 !== n2) { toast('הקודים החדשים לא תואמים'); return false; }
        SESS = await newSession(n1);
        await persist();
        toast('הקוד שונה');
      });
  }

  /* ================= backup ================= */
  async function shareOrDownload(blob, filename) {
    graceLock();
    const file = new File([blob], filename, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: filename }); return true; } catch (e) { if (e.name === 'AbortError') return false; }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return true;
  }
  async function exportBackup() {
    await persist();
    const ok = await shareOrDownload(new Blob([localStorage.getItem(VAULT_KEY)], { type: 'application/json' }), `kupa-backup-${today()}.json`);
    if (ok) { S.settings.lastBackup = Date.now(); await persist(); render(); toast('הגיבוי נוצר – שמור אותו ב"קבצים"'); }
  }
  function exportCsv() {
    const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [['תאריך', 'סוג', 'קטגוריה', 'סכום', 'אמצעי תשלום', 'חשבון', 'יורד מהבנק ב-', 'הערה', 'הופרש למס']];
    [...S.tx].sort((a, b) => a.d.localeCompare(b.d)).forEach((x) => {
      if (x.t === 'xfer') { rows.push([x.d, 'העברה', '', x.a, '', `${accById(x.from).n} ← ${accById(x.to).n}`, '', x.n || '', '']); return; }
      rows.push([x.d, x.t === 'inc' ? 'הכנסה' : 'הוצאה', catById(x.c).n, x.a, x.m ? METHODS[x.m]?.n : '', isCredit(x) ? cardById(x.card).n : accById(x.acc).n, isCredit(x) ? chargeDate(x) : '', x.n || '', x.r || '']);
    });
    const csv = '﻿' + rows.map((r) => r.map(q).join(',')).join('\r\n');
    shareOrDownload(new Blob([csv], { type: 'text/csv;charset=utf-8' }), `kupa-${today()}.csv`);
  }
  async function readBackupFile(file) {
    const text = await file.text();
    const v = JSON.parse(text);
    if (!v || v.app !== 'kupa' || !v.ct || !v.salt || !v.iv) throw new Error('bad');
    return v;
  }
  function importFlow(vault) {
    formSheet('שחזור מגיבוי', field('ip-pin', 'הקוד שהיה בשימוש כשהגיבוי נוצר', '', 'type="password" inputmode="numeric" autocomplete="off"', 'הנתונים הנוכחיים יוחלפו בנתוני הגיבוי. הקוד הנוכחי שלך יישאר.'),
      async (sh) => {
        let state;
        try { ({ state } = await openVault(vault, $('#ip-pin', sh).value)); } catch { toast('קוד שגוי לגיבוי הזה'); return false; }
        const ok = await confirmSheet('להחליף את כל הנתונים?', `בגיבוי יש ${state.tx?.length || 0} תנועות. כרגע יש לך ${S.tx.length}. הנתונים הנוכחיים יימחקו.`, 'כן, שחזר', true);
        if (!ok) return;
        S = migrate(state);
        postRecurring();
        await persist();
        ui.page = null; ui.view = 'home';
        render();
        toast('השחזור הושלם');
      });
  }

  /* ================= actions ================= */
  const ACTIONS = {
    nav: (el) => { ui.view = el.dataset.v; ui.page = null; if (el.dataset.v !== 'tx' && el.dataset.v !== 'insights') ui.month = curMonth(); render(); window.scrollTo(0, 0); },
    page: (el) => { ui.page = el.dataset.v; render(); window.scrollTo(0, 0); },
    back: () => { ui.page = null; render(); window.scrollTo(0, 0); },
    add: () => txSheet(null),
    'edit-tx': (el) => { const x = S.tx.find((t) => t.id === el.dataset.v); if (x) txSheet(x); },
    month: (el) => { const n = addMonths(ui.month, Number(el.dataset.v)); if (n > curMonth()) return; ui.month = n; render(); },
    filter: (el) => { ui.filter = el.dataset.v; render(); },
    privacy: async () => { S.settings.privacy = !S.settings.privacy; document.body.classList.toggle('privacy', S.settings.privacy); render(); await persist(); },
    lock: () => lock(),
    'month-review': (el) => { ui.view = 'insights'; ui.page = null; ui.month = el.dataset.v; render(); window.scrollTo(0, 0); },
    explain: () => {
      const s = S.settings, p = monthPlan(), T = totals(), st = p.st;
      openSheet(`<h3>איך מחושב "נשאר להוציא"?</h3><div class="prose">
        <p>בתחילת כל חודש האפליקציה מחשבת <b>תקציב לחודש</b> לפי ההכנסות של החודשים האחרונים ומצב המאגר. במהלך החודש התקציב לא משתנה – כדי שתוכל לתכנן לפיו. המספר הגדול = התקציב פחות מה שכבר הוצאת.</p>
        <div class="card" style="margin:10px 0">
          <div class="kv"><span>התקציב ${s.firstMonth === curMonth() && s.firstMonthCap ? 'לחלק החודש שנשאר' : 'החודשי שלך'}</span><b>${money(p.sal)}</b></div>
          <div class="kv"><span>פחות מה שכבר הוצאת החודש</span><b>${money(-p.spent)}</b></div>
          ${p.upcoming ? `<div class="kv"><span>פחות חיובים קבועים שעוד יגיעו</span><b>${money(-p.upcoming)}</b></div>` : ''}
          <div class="kv"><span>= נשאר להוציא</span><b>${money(p.left)}</b></div>
        </div>
        <p>ומה עם ההכנסות? החודש נכנסו ${money(st.inc)}${st.reserve ? ` (מתוכם ${money(st.reserve)} לקופת המס)` : ''}. הן נכנסות ל<b>מאגר</b> (כרגע ${money(T.buffer)}). אם נכנס יותר מהתקציב – העודף נשאר במאגר לחודש חלש. אם נכנס פחות – המאגר משלים.</p>
        <p><b>ובחודש הבא?</b> אם ההכנסות ירדו – התקציב יורד מיד. אם עלו – הוא עולה בהדרגה. כך לא תוציא 9,000 בחודש טוב ותיכנס למינוס בחודש חלש, וגם לא תיתקע עם תקציב גבוה כשיש רצף של חודשים חלשים.</p></div>
        <button class="btn" data-x type="button">הבנתי</button>`, (sh) => { $('[data-x]', sh).onclick = () => closeSheet(); });
    },
    'budget-accept': (el) => { const pb = adaptiveBudget(); setBudget(Number(el.dataset.v), 'auto', pb ? pb.reasons : []); commit('התקציב לחודש נקבע'); },
    'budget-keep': () => { const prev = S.settings.salary; setBudget(prev, 'keep', ['השארת את התקציב של החודש הקודם']); commit('התקציב נשאר כמו בחודש שעבר'); },
    'budget-mode': async (el) => { S.settings.budgetMode = el.dataset.v; render(); await persist(); },
    'apply-salary': async (el) => { const pb = adaptiveBudget(); setBudget(Number(el.dataset.v), 'auto', pb ? pb.reasons : []); commit('התקציב עודכן'); },
    'save-money': async () => {
      const sal = parseAmount($('#f-sal').value);
      const ep = parseAmount($('#f-ep').value);
      S.settings.eventPay = ep > 0 ? ep : 0;
      const tg = parseFloat($('#f-target').value);
      if ((sal > 0 ? sal : 0) !== budgetFor(curMonth())) { setBudget(sal > 0 ? sal : 0, 'manual', ['קבעת ידנית']); S.settings.firstMonthCap = 0; }
      S.settings.openingDate = $('#f-odate').value || S.settings.openingDate;
      if (tg > 0 && tg <= 24) S.settings.bufferTarget = tg;
      commit('נשמר');
    },
    'reconcile-all': () => reconcileAll(),
    'reconcile-acc': (el) => reconcileAll(el.dataset.v),
    'new-save-acc': () => accountSheet(null, 'save'),
    'save-deposit': () => {
      const sv = S.accounts.find((a) => a.kind === 'save' && !a.hidden);
      if (!sv) { toast('קודם הוסף חשבון חיסכון (פיקדון / גמל)'); accountSheet(null, 'save'); return; }
      txSheet(null, 'xfer', { t: 'xfer', from: 'bank', to: sv.id, n: 'הפקדה לחיסכון' });
    },
    'look-theme': (el) => { const l = readLook(); l.theme = el.dataset.v; localStorage.setItem(LOOK_KEY, JSON.stringify(l)); applyLook(l); render(); },
    'look-mode': (el) => { const l = readLook(); l.mode = el.dataset.v; localStorage.setItem(LOOK_KEY, JSON.stringify(l)); applyLook(l); render(); },
    'add-xfer': (el) => txSheet(null, 'xfer', { t: 'xfer', to: el.dataset.v || 'bank', from: S.accounts.find((a) => a.kind === 'bank' && a.id !== el.dataset.v)?.id || 'cash' }),
    info: (el) => infoSheet(el.dataset.v),
    'tip-next': async () => { S.settings.tipShift = (S.settings.tipShift || 0) + 1; render(); await persist(); },
    tour: () => startTour(0),
    'wish-new': () => formSheet('משהו שאני רוצה', field('w-n', 'מה?', '', 'maxlength="50" placeholder="למשל: אוזניות"') + field('w-a', 'כמה זה עולה? (₪)', '', 'inputmode="decimal"'),
      async (sh) => {
        const n = $('#w-n', sh).value.trim(), a = parseAmount($('#w-a', sh).value);
        if (!n || !(a > 0)) { toast('חסר שם או סכום'); return false; }
        S.wish.push({ id: uid(), n, a, ts: Date.now(), done: null });
        const ew = eventWorth(a);
        commit(`נוסף. נדבר בעוד 48 שעות${ew ? ' · ' + ew : ''}`);
      }),
    'wish-skip': (el) => { const w = S.wish.find((q) => q.id === el.dataset.v); if (!w) return; w.done = 'skip'; w.doneAt = Date.now(); commit(`💪 חסכת ${plainMoney(w.a)}`, () => { w.done = null; }); },
    'wish-buy': (el) => { const w = S.wish.find((q) => q.id === el.dataset.v); if (!w) return; w.done = 'buy'; persist(); render(); txSheet(null, 'exp', { t: 'exp', a: w.a, n: w.n }); },
    'accfilter': (el) => { ui.acc = el.dataset.v; render(); },
    'new-acc': () => accountSheet(null),
    'edit-acc': (el) => { const a = S.accounts.find((q) => q.id === el.dataset.v); if (a) accountSheet(a); },
    'new-card': () => cardSheet(null),
    'edit-card': (el) => { const c = S.cards.find((q) => q.id === el.dataset.v); if (c) cardSheet(c); },
    'new-recv': () => recvSheet(null),
    'edit-recv': (el) => { const r = S.recv.find((q) => q.id === el.dataset.v); if (r) recvSheet(r); },
    'new-goal': () => goalSheet(null),
    'goal-tpl': (el) => { const t = GOAL_TEMPLATES[Number(el.dataset.v)]; goalSheet(null, t); },
    'edit-goal': (el) => { const g = S.goals.find((q) => q.id === el.dataset.v); if (g) goalSheet(g); },
    'goal-move': (el) => { const g = S.goals.find((q) => q.id === el.dataset.v); if (g) goalMoveSheet(g, Number(el.dataset.dir)); },
    'new-rec': () => recurringSheet(null),
    'edit-rec': (el) => { const r = S.recurring.find((q) => q.id === el.dataset.v); if (r) recurringSheet(r); },
    'new-cat': () => catSheet(null),
    'edit-cat': (el) => { const c = S.categories.find((q) => q.id === el.dataset.v); if (c) catSheet(c); },
    'save-budgets': () => {
      $$('[data-budget]').forEach((inp) => { const v = parseAmount(inp.value); if (v > 0) S.budgets[inp.dataset.budget] = v; else delete S.budgets[inp.dataset.budget]; });
      commit('התקציבים נשמרו');
    },
    'save-patur': () => {
      const t = parseFloat($('#f-tax').value), c = parseAmount($('#f-ceil').value);
      if (t >= 0 && t <= 60) S.settings.taxPct = t;
      if (c > 0) { S.settings.paturCeiling = c; S.settings.paturCeilingYear = Number(curMonth().slice(0, 4)); }
      commit('נשמר');
    },
    'tax-retro': async () => {
      const y = today().slice(0, 4), pctv = S.settings.taxPct;
      const list = S.tx.filter((x) => x.t === 'inc' && catById(x.c).src === 'patur' && x.d.startsWith(y));
      const before = list.map((x) => [x, x.r]);
      const ok = await confirmSheet(`להחיל ${pctv}% על ${list.length} הכנסות?`, `ההפרשה לקופת המס תחושב מחדש לכל הכנסות הפטור של ${y}.`, 'כן, החל');
      if (!ok) return;
      list.forEach((x) => { x.r = round2(x.a * pctv / 100); });
      commit('ההפרשה עודכנה', () => before.forEach(([x, r]) => { x.r = r; }));
    },
    'tax-pay': (el) => {
      const ys = taxYears().map((o) => o.y);
      const cur = yearOf(today()), prev = String(Number(cur) - 1);
      const def = el?.dataset?.v || (Number(curMonth().slice(5)) <= 4 && taxYears().find((o) => o.y === prev && !o.closed && o.left > 0) ? prev : cur);
      const yopts = [...new Set([cur, prev, ...ys])].sort().reverse();
      const banks = S.accounts.filter((a) => a.kind === 'bank' && !a.hidden);
      formSheet('תשלום מס / ביטוח לאומי', field('tp-a', 'כמה שילמת? (₪)', '', 'inputmode="decimal"') +
        `<div class="field"><label for="tp-y">על איזו שנת מס?</label><select class="in" id="tp-y">${yopts.map((y) => `<option value="${y}" ${y === def ? 'selected' : ''}>${y}</option>`).join('')}</select><div class="help">מקדמות במהלך השנה – השנה הנוכחית. תשלום אחרי הדוח השנתי – השנה שעליה הדוח.</div></div>` +
        `<div class="field"><label for="tp-acc">מאיזה חשבון</label><select class="in" id="tp-acc">${banks.map((b) => `<option value="${b.id}" ${b.id === 'biz' ? 'selected' : ''}>${b.e} ${esc(b.n)}</option>`).join('')}</select></div>` +
        field('tp-n', 'על מה', 'מס הכנסה / ביטוח לאומי', 'maxlength="40"'),
        async (sh) => {
          const a = parseAmount($('#tp-a', sh).value);
          if (!(a > 0)) { toast('הקלד סכום'); return false; }
          const ty = $('#tp-y', sh).value;
          const tx = { id: uid(), t: 'exp', a, c: 'tax', m: 'debit', acc: $('#tp-acc', sh).value, d: today(), ty, n: $('#tp-n', sh).value.trim(), ts: Date.now() };
          addTx(tx);
          commit(`התשלום נרשם וירד מהקופה של ${ty}`, () => removeTx(tx.id));
        });
    },
    'tax-close': (el) => taxCloseSheet(el.dataset.v),
    'tax-release': () => { const o = taxYears().find((q) => q.left > 0 && q.y < yearOf(today())); if (o) taxCloseSheet(o.y); else toast('אין שנה שהסתיימה עם כסף בקופה'); },
    'lock-sec': async (el) => { S.settings.lockSec = Number(el.dataset.v); render(); await persist(); },
    'change-pin': () => changePinSheet(),
    wipe: async () => {
      const ok = await confirmSheet('למחוק הכול?', 'כל התנועות, היעדים וההגדרות יימחקו מהטלפון לצמיתות. אם אין לך גיבוי – אין דרך חזרה.', 'מחק הכול', true);
      if (ok && await confirmSheet('בטוח לגמרי?', 'זו הפעולה האחרונה.', 'כן, מחק', true)) wipeAll();
    },
    export: () => exportBackup(),
    csv: () => exportCsv(),
    import: () => { graceLock(); $('#import-file').click(); },
  };

  // PIN keypad: act on pointerdown so fast typing never loses a digit (click can be swallowed on quick repeats)
  document.addEventListener('pointerdown', (e) => {
    if (S && lockState.mode !== 'money') return;
    const k = e.target.closest('[data-lk="d"], [data-lk="del"]');
    if (!k) return;
    e.preventDefault();
    k.classList.add('pressed'); setTimeout(() => k.classList.remove('pressed'), 120);
    if (k.dataset.lk === 'del') lockAction('del'); else pinDigit(k.dataset.v);
  });
  document.addEventListener('click', (e) => {
    const lk = e.target.closest('[data-lk]');
    if (lk && (lk.dataset.lk === 'd' || lk.dataset.lk === 'del') && e.detail !== 0) return; // handled on pointerdown (keyboard Enter has detail 0)
    if (lk && (!S || lockState.mode === 'money')) { lockAction(lk.dataset.lk, lk); return; }
    const el = e.target.closest('[data-act]');
    if (!el || !S) return;
    const fn = ACTIONS[el.dataset.act];
    if (fn) fn(el, e);
  });
  document.addEventListener('change', async (e) => {
    if (e.target.id === 'f-priv') { S.settings.privacy = e.target.checked; document.body.classList.toggle('privacy', S.settings.privacy); await persist(); }
    if (e.target.id === 'import-file' && e.target.files[0]) {
      try { importFlow(await readBackupFile(e.target.files[0])); } catch { toast('הקובץ לא נראה כמו גיבוי של קופה'); }
      e.target.value = '';
    }
    if (e.target.id === 'restore-file' && e.target.files[0]) {
      try { lockState.restoreVault = await readBackupFile(e.target.files[0]); lockState.mode = 'restorepin'; lockState.buf = ''; renderLock(); } catch { toast('הקובץ לא נראה כמו גיבוי של קופה'); }
      e.target.value = '';
    }
  });
  document.addEventListener('input', (e) => {
    if (S && ui.page === 'calc' && /^(h|c)-/.test(e.target.id || '')) calcUpdate();
    if (e.target.id === 'tx-search') {
      ui.q = e.target.value;
      const { list, q } = txFiltered();
      const box = $('#tx-list'); if (box) box.innerHTML = txListHtml(list, q);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (S && (e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-act][role=link]')) { e.preventDefault(); e.target.click(); return; }
    if (S || !/^[0-9]$|^Backspace$/.test(e.key)) return;
    if (!['unlock', 'set1', 'set2', 'restorepin'].includes(lockState.mode)) return;
    if (e.key === 'Backspace') lockAction('del'); else pinDigit(e.key);
  });

  /* ================= lifecycle ================= */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); document.body.classList.add('veil'); return; }
    document.body.classList.remove('veil');
    if (!S) return;
    const grace = Date.now() < lockGraceUntil; lockGraceUntil = 0;
    if (!grace && Date.now() - hiddenAt >= S.settings.lockSec * 1000) { lock(); return; }
    if (postRecurring()) { persist(); }
    render();
  });
  window.addEventListener('pagehide', () => document.body.classList.add('veil'));
  window.addEventListener('pageshow', () => document.body.classList.remove('veil'));

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) toast('גרסה חדשה הותקנה', 'רענן', () => location.reload(), 8000); });
  }
  // Double-tap zoom is disabled via CSS touch-action: manipulation. Deliberate two-finger pinch stays available (accessibility).
  if (window.visualViewport) {
    const vv = window.visualViewport;
    const onVV = () => {
      const kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      document.documentElement.style.setProperty('--kb', kb + 'px');
      document.documentElement.style.setProperty('--vvh', vv.height + 'px');
    };
    vv.addEventListener('resize', onVV); vv.addEventListener('scroll', onVV); onVV();
  }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

  render();
})();
