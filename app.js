'use strict';
// Save Travels: a daily travel budget that lives on the phone. No accounts, no AI.

const KEY = 'save-travels-v1';
const DAY = 86400000;
const P = {
  food: 'M7 3v8M4.5 3v4.5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 21V3c-2.2 1.2-3.5 4-3.5 8h3.5',
  shopping: 'M5 8h14l-1.2 12H6.2L5 8zM9 8V6.5a3 3 0 0 1 6 0V8',
  transport: 'M7 4h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM5 11h14M8.5 21l1.5-4M15.5 21l-1.5-4',
  trip: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16',
  budget: 'M12 3v9h9M12 3a9 9 0 1 0 9 9',
  day: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6',
  plus: 'M12 5v14M5 12h14',
  back: 'M15 5l-7 7 7 7',
  x: 'M6 6l12 12M18 6L6 18',
  check: 'M5 12l5 5L20 7',
  clip: 'M20 11.5l-7.8 7.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8',
  pulse: 'M3 12h3l3-8 4 16 3-8h5'
};
const CATS = [['food', 'Food'], ['shopping', 'Shopping'], ['transport', 'Transport']];
const icon = (d, size = 20, extra = '') => `<svg class="i" style="width:${size}px;height:${size}px${extra}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

// Countries: name, currency, theme. Japan, United States and Thailand have drawn bands; the rest a ribbon in flag colors.
const COUNTRIES = [
  ['Austria', 'EUR', 'at', ['#ED2939', '#FFFFFF', '#ED2939']], ['Azerbaijan', 'AZN', 'az', ['#00B5E2', '#EF3340', '#509E2F']],
  ['Bahrain', 'BHD', 'bh', ['#FFFFFF', '#CE1126', '#CE1126']], ['Bosnia and Herzegovina', 'BAM', 'ba', ['#002395', '#FECB00', '#002395']],
  ['Canada', 'CAD', 'ca', ['#D80621', '#FFFFFF', '#D80621']], ['Egypt', 'EGP', 'eg', ['#CE1126', '#FFFFFF', '#000000']],
  ['France', 'EUR', 'fr', ['#0055A4', '#FFFFFF', '#EF4135']], ['Georgia', 'GEL', 'ge', ['#FFFFFF', '#FF0000', '#FFFFFF']],
  ['Germany', 'EUR', 'de', ['#000000', '#DD0000', '#FFCE00']], ['Greece', 'EUR', 'gr', ['#0D5EAF', '#FFFFFF', '#0D5EAF', '#FFFFFF']],
  ['India', 'INR', 'in', ['#FF9933', '#FFFFFF', '#138808']], ['Indonesia', 'IDR', 'id', ['#FF0000', '#FFFFFF']],
  ['Italy', 'EUR', 'it', ['#009246', '#FFFFFF', '#CE2B37']], ['Japan', 'JPY', 'jp', null],
  ['Jordan', 'JOD', 'jo', ['#000000', '#FFFFFF', '#007A3D', '#CE1126']], ['Kuwait', 'KWD', 'kw', ['#007A3D', '#FFFFFF', '#CE1126', '#000000']],
  ['Lebanon', 'LBP', 'lb', ['#ED1C24', '#FFFFFF', '#00A651', '#FFFFFF', '#ED1C24']], ['Malaysia', 'MYR', 'my', ['#010066', '#CC0001', '#FFFFFF', '#FFCC00']],
  ['Maldives', 'MVR', 'mv', ['#D21034', '#007E3A', '#D21034']], ['Morocco', 'MAD', 'ma', ['#C1272D', '#006233', '#C1272D']],
  ['Netherlands', 'EUR', 'nl', ['#AE1C28', '#FFFFFF', '#21468B']], ['Norway', 'NOK', 'no', ['#BA0C2F', '#FFFFFF', '#00205B', '#FFFFFF', '#BA0C2F']],
  ['Oman', 'OMR', 'om', ['#DB161B', '#FFFFFF', '#008000']], ['Qatar', 'QAR', 'qa', ['#FFFFFF', '#8A1538', '#8A1538']],
  ['Saudi Arabia', 'SAR', 'sa', ['#006C35', '#FFFFFF', '#006C35']], ['Singapore', 'SGD', 'sg', ['#EF3340', '#FFFFFF']],
  ['South Korea', 'KRW', 'kr', ['#FFFFFF', '#CD2E3A', '#0047A0', '#000000']], ['Spain', 'EUR', 'es', ['#AA151B', '#F1BF00', '#AA151B']],
  ['Sweden', 'SEK', 'se', ['#006AA7', '#FECC00', '#006AA7']], ['Switzerland', 'CHF', 'ch', ['#DA291C', '#FFFFFF', '#DA291C']],
  ['Syria', 'SYP', 'sy', ['#007A3D', '#FFFFFF', '#000000']], ['Thailand', 'THB', 'th', null],
  ['Turkey', 'TRY', 'tr', ['#E30A17', '#FFFFFF', '#E30A17']], ['United Arab Emirates', 'AED', 'ae', ['#FF0000', '#00732F', '#FFFFFF', '#000000']],
  ['United Kingdom', 'GBP', 'gb', ['#012169', '#FFFFFF', '#C8102E', '#FFFFFF', '#012169']], ['United States', 'USD', 'us', null]
];
const OTHER = 'Other country';
const CURRENCIES = ['AED', 'AUD', 'AZN', 'BAM', 'BHD', 'CAD', 'CHF', 'CNY', 'CZK', 'EGP', 'EUR', 'GBP', 'GEL', 'HKD', 'IDR', 'INR', 'JOD', 'JPY', 'KRW', 'KWD', 'LBP', 'MAD', 'MVR', 'MYR', 'NOK', 'NZD', 'OMR', 'PHP', 'QAR', 'SAR', 'SEK', 'SGD', 'SYP', 'THB', 'TRY', 'USD', 'VND', 'ZAR'];
// Rough value of 1 unit in US dollars: used only until live rates load.
const USD = { USD: 1, KWD: 3.26, SAR: 0.2667, AED: 0.2723, QAR: 0.2747, BHD: 2.65, OMR: 2.6, GBP: 1.27, EUR: 1.08, SEK: 0.095, NOK: 0.093, CHF: 1.13, JPY: 0.0064, CAD: 0.73, INR: 0.0118, EGP: 0.02, LBP: 0.0000112, SYP: 0.000077, THB: 0.0293, TRY: 0.029, BAM: 0.55, GEL: 0.37, AZN: 0.59, MYR: 0.22, IDR: 0.000062, MVR: 0.065, KRW: 0.00072, SGD: 0.75, JOD: 1.41, MAD: 0.1, AUD: 0.66, CNY: 0.14, CZK: 0.043, HKD: 0.128, NZD: 0.6, PHP: 0.017, VND: 0.000039, ZAR: 0.054 };
const SYMBOLS = { JPY: '¥', USD: '\\$', EUR: '€', GBP: '£', INR: '₹', KRW: '₩', THB: '฿', TRY: '₺' };
const WORDS = [[/yen|jpy|¥/i, 'JPY'], [/eur|€/i, 'EUR'], [/usd|dollar|\$/i, 'USD'], [/gbp|pound|£/i, 'GBP'], [/aed|dirham/i, 'AED'], [/sar\b|riyal/i, 'SAR'], [/qar/i, 'QAR'], [/thb|baht/i, 'THB'], [/try\b|lira/i, 'TRY'], [/chf|franc/i, 'CHF'], [/kd\b|kwd|dinar/i, 'KWD']];

const SLIDES = [
  { t: 'Your trip budget, one day at a time', b: 'Set up your trip once. Every day the app tells you how much you can spend, and warns you before you go over.', d: P.pulse, pts: [], logo: true },
  { t: 'Start with Trip', b: 'Tell the app about your trip before you leave.', d: P.trip, pts: ['Where you are going and your dates', 'Your day to day budget for food, shopping and transport', 'Fixed costs paid before you go, like flights and hotels, in any currency'] },
  { t: 'Budget shows where you stand', b: 'One look tells you if today is on track.', d: P.budget, pts: ["What's left to spend today", 'What is left for the whole trip', 'Where you will end up if you keep this pace'] },
  { t: 'Add each payment in Day to day', b: 'It takes five seconds, right after you pay.', d: P.day, pts: ['Type the amount from the receipt', 'Pick Food, Shopping or Transport', 'Flip the cash switch if you paid cash'] },
  { t: 'Every night, share your bank statement', b: 'Before bed, attach one screenshot of the day from your bank app.', d: P.clip, pts: ['Checks what you typed against what the bank charged', 'Catches payments you forgot to type', "Swaps the estimated exchange rate for your card's real one"], key: true }
];

// ---------- state ----------
const blank = () => ({ seenIntro: false, trip: null, entries: [], closed: {}, rates: null, next: 1 });
let S = load();
let ui = { screen: S.seenIntro ? (S.trip ? 'budget' : 'trip') : 'intro', slide: 0, draft: null, ck: null, resetArm: false, err: '' };

function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && typeof s === 'object' ? Object.assign(blank(), s) : blank(); } catch (e) { return blank(); } }
function fixOld() { if (S.trip && S.trip.country === 'Another country') S.trip.country = OTHER; }
fixOld();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { ui.err = 'Your phone could not save this. Storage may be full.'; } }

// ---------- helpers ----------
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const keyOf = d => { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
const today = () => keyOf(Date.now());
const dnum = k => Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10)) / DAY;
const kfromN = n => new Date(n * DAY).toISOString().slice(0, 10);
const md = k => new Date(dnum(k) * DAY).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const n0 = v => (Math.round(v) || 0).toLocaleString('en-US');
const n2 = v => (+v).toLocaleString('en-US', { maximumFractionDigits: 2 });
const amtText = (a, c) => { const d = c === 'KWD' || c === 'BHD' || c === 'OMR' || c === 'JOD' ? 3 : c === 'JPY' || c === 'KRW' || c === 'IDR' || c === 'VND' || c === 'LBP' || c === 'SYP' ? 0 : 2; return c + ' ' + (+a).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); };
const unit = () => (S.trip && S.trip.home !== 'KWD' ? S.trip.home : 'KD');
const hm = v => n0(v) + ' ' + unit();
const countryOf = name => COUNTRIES.find(c => c[0] === name);
function readAmt(text, fallback) {
  const m = String(text).match(/\d[\d,]*(\.\d+)?/);
  const w = WORDS.find(x => x[0].test(text));
  return { amt: m ? parseFloat(m[0].replace(/,/g, '')) : 0, cur: w ? w[1] : fallback };
}

// ---------- rates ----------
function perHome(cur) { // home currency per 1 unit of cur
  const home = S.trip ? S.trip.home : 'KWD';
  if (cur === home) return 1;
  if (S.rates && S.rates.base === home && S.rates.r[cur]) return 1 / S.rates.r[cur];
  return (USD[cur] || 0) / (USD[home] || 1);
}
function rateFor(cur) {
  const t = S.trip; if (!t || cur === t.home) return 1;
  if (cur === t.cur && t.rateMode === 'card' && t.cardRates && t.cardRates[cur]) return t.cardRates[cur];
  if (cur === t.cur && t.rateMode === 'own' && t.ownRate > 0) return t.ownRate;
  return perHome(cur) * 1.015;
}
const toHome = (a, c) => a * rateFor(c);
async function refreshRates(force) {
  const home = S.trip ? S.trip.home : 'KWD';
  if (!force && S.rates && S.rates.base === home && Date.now() - S.rates.at < 12 * 3600000) return;
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/' + encodeURIComponent(home));
    const j = await res.json();
    if (j && j.result === 'success' && j.rates) { S.rates = { base: home, at: Date.now(), r: j.rates }; save(); render(); }
  } catch (e) { /* offline: keep the last rates or the built in ones */ }
}

// ---------- trip math ----------
const fixedTotal = t => (t && t.fixed || []).reduce((a, f) => a + toHome(f.amt, f.cur), 0);
const budgetMode = t => (t && t.budgetMode) || (t && +t.budget > 0 ? 'day' : 'total');
const dayBudget = t => (!t ? 0 : budgetMode(t) === 'total' ? Math.max(0, (+t.total || 0) - fixedTotal(t)) : +t.budget || 0);
function tripDays() { const t = S.trip; if (!t || !t.start || !t.end) return []; const a = dnum(t.start), b = dnum(t.end); const out = []; for (let n = a; n <= b && out.length < 400; n++) out.push(kfromN(n)); return out; }
const typedOn = k => S.entries.filter(e => e.day === k);
const spentOn = k => (S.closed[k] ? S.closed[k].kd : typedOn(k).reduce((a, e) => a + toHome(e.amt, e.cur), 0));
function figures() {
  const days = tripDays(), t = today(), budget = dayBudget(S.trip);
  if (!days.length) return null;
  const phase = t < days[0] ? 'before' : t > days[days.length - 1] ? 'after' : 'during';
  const past = days.filter(d => d < t).reduce((a, d) => a + spentOn(d), 0);
  const idx = phase === 'during' ? days.indexOf(t) : phase === 'before' ? -1 : days.length;
  const daysLeft = phase === 'during' ? days.length - idx : phase === 'before' ? days.length : 0;
  const spent = phase === 'during' ? spentOn(t) : 0;
  const cap = daysLeft > 0 ? (budget - past) / daysLeft : 0;
  const pastDays = Math.max(0, idx);
  const pace = pastDays > 0 && past > 0 ? past / pastDays : cap;
  const proj = phase === 'after' ? past : past + Math.max(spent, pace) + pace * Math.max(0, daysLeft - 1);
  const vals = days.map((d, i) => (i < idx ? spentOn(d) : i === idx ? spent : cap));
  return { days, phase, past, idx, daysLeft, spent, cap, left: cap - spent, tripLeft: budget - past - spent, budget, proj, diff: proj - budget, vals };
}

// ---------- theme ----------
function themeOf() {
  const c = S.trip ? countryOf(S.trip.country) : null;
  document.getElementById('app').className = 'tb' + (c ? (c[3] ? ' k-' : ' ') + c[2] : '');
  return c;
}
function band(c) {
  if (!c) return '';
  let art = '';
  if (c[2] === 'jp') art = '<circle cx="338" cy="28" r="19" fill="#BC002D"/><g fill="#F2A7B8"><ellipse cx="262" cy="16" rx="5" ry="3" transform="rotate(-30 262 16)"/><ellipse cx="282" cy="40" rx="5" ry="3" transform="rotate(25 282 40)"/><ellipse cx="232" cy="34" rx="4" ry="2.5" transform="rotate(-60 232 34)"/><ellipse cx="300" cy="12" rx="4" ry="2.5" transform="rotate(40 300 12)"/><ellipse cx="372" cy="48" rx="4" ry="2.5" transform="rotate(-20 372 48)"/></g>';
  else if (c[2] === 'us') { art = '<g fill="#B22234">'; for (let y = 0; y < 56; y += 16) art += `<rect x="230" y="${y}" width="160" height="8"/>`; art += '</g><g fill="#FFFFFF">'; for (let y = 8; y < 56; y += 16) art += `<rect x="230" y="${y}" width="160" height="8"/>`; art += '</g><rect x="230" y="0" width="68" height="32" fill="#3C3B6E"/><g fill="#FFFFFF">'; for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) art += `<circle cx="${240 + k * 12 + (r % 2) * 6}" cy="${8 + r * 8}" r="2"/>`; art += '</g>'; }
  else if (c[2] === 'th') art = '<g fill="#E9B949"><polygon points="300,56 322,14 344,56"/><polygon points="314,30 322,4 330,30"/><polygon points="256,56 272,26 288,56"/><polygon points="352,56 368,26 384,56"/></g><g fill="#0E2826"><rect x="318" y="40" width="8" height="16"/><rect x="268" y="44" width="8" height="12"/><rect x="364" y="44" width="8" height="12"/></g>';
  else if (window.MOTIFS && window.MOTIFS.ribbon(c[2])) art = window.MOTIFS.ribbon(c[2]) + window.MOTIFS.art(c[2]);
  else c[3].forEach((col, i, a) => { const x = 360 - a.length * 16 + i * 16; art += `<polygon points="${x},56 ${x + 22},0 ${x + 38},0 ${x + 16},56" fill="${col}"/>`; });
  const sub = { jp: 'Sun and sakura theme', us: 'Stars and stripes theme', th: 'Temple gold theme' }[c[2]] || (window.MOTIFS && window.MOTIFS.sub(c[2])) || 'Trip currency ' + c[1];
  return `<div class="band" aria-hidden="true"><svg width="100%" height="56" viewBox="0 0 390 56" preserveAspectRatio="xMaxYMid meet">${art}</svg><b>${esc(c[0])}</b><small>${esc(sub)}</small></div>`;
}

// ---------- screens ----------
function nav() {
  const tabs = [['trip', 'Trip', P.trip], ['budget', 'Budget', P.budget], ['day', 'Day to day', P.day]];
  return `<nav aria-label="Main">${tabs.map(([k, l, d]) => `<button data-act="go" data-to="${k}" ${ui.screen === k || (k === 'day' && (ui.screen === 'add' || ui.screen === 'check')) ? 'aria-current="page"' : ''}>${icon(d, 22)}${l}</button>`).join('')}</nav>`;
}
const LOGO = '<img src="icons/icon.svg" width="112" height="112" alt="Save Travels logo, a plane trailing a receipt" style="border-radius:26px">';

function vIntro() {
  const s = SLIDES[ui.slide], last = ui.slide === SLIDES.length - 1;
  return `<main style="min-height:100vh">
  <div class="row" style="justify-content:space-between"><span class="muted" style="font-weight:600">${ui.slide + 1} of ${SLIDES.length}</span><button data-act="skip" style="min-height:44px;font-weight:600" class="soft">Skip</button></div>
  <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:18px">
  ${s.logo ? LOGO + '<p style="font-size:20px;font-weight:700;color:var(--acc)">Save Travels</p>' : `<div style="width:112px;height:112px;border-radius:50%;background:${s.key ? 'var(--acc)' : 'var(--box)'};color:${s.key ? 'var(--on)' : 'var(--acc)'};display:flex;align-items:center;justify-content:center">${icon(s.d, 52)}</div>`}
  <h1 style="font-size:28px;line-height:1.2">${esc(s.t)}</h1>
  <p class="soft" style="font-size:16px;line-height:1.5">${esc(s.b)}</p>
  ${s.pts.map(p => `<div class="row" style="align-items:flex-start;gap:10px;font-size:15px;line-height:1.4">${icon(P.check, 18, ';color:var(--acc);flex:none;margin-top:2px')}<span>${esc(p)}</span></div>`).join('')}
  ${s.key ? '<div class="key"><p style="font-size:13px;font-weight:700;color:var(--acc);letter-spacing:.5px">THE MOST IMPORTANT STEP</p><p style="font-size:15px;line-height:1.45;margin-top:4px">Skip it and tomorrow\'s cap is only a guess. Do it and your numbers stay accurate.</p></div>' : ''}
  </div>
  <div class="dots" aria-hidden="true">${SLIDES.map((x, i) => `<i class="${i === ui.slide ? 'on' : ''}"></i>`).join('')}</div>
  <div class="row" style="gap:10px">${ui.slide > 0 ? '<button class="pill alt" data-act="prev" style="width:auto;padding:0 22px">Back</button>' : ''}<button class="pill" data-act="${last ? 'skip' : 'next'}" style="flex:1">${last ? 'Set up my trip' : 'Next'}</button></div>
  </main>`;
}

function pickList(q) {
  const n = String(q || '').trim().toLowerCase();
  const hits = COUNTRIES.filter(c => !n || c[0].toLowerCase().includes(n) || c[1].toLowerCase() === n);
  return hits.map(c => `<button class="opt" data-act="country" data-v="${esc(c[0])}" style="display:flex;align-items:center;gap:8px;text-align:left;width:100%;padding:8px 12px">${esc(c[0])}<span class="muted" style="margin-left:auto">${c[1]}</span></button>`).join('') +
    (hits.length ? '' : '<p class="muted" style="padding:6px 2px">No country by that name. Pick Other country below.</p>') +
    `<button class="opt" data-act="country" data-v="${OTHER}" style="display:flex;align-items:center;gap:8px;text-align:left;width:100%;padding:8px 12px">${OTHER}<span class="muted" style="margin-left:auto">type your own rate</span></button>`;
}
function pickerBox(t) {
  return `<div class="box" style="display:flex;flex-direction:column;gap:8px"><input id="cs" data-search="1" type="search" placeholder="Search countries" aria-label="Search countries" value="${esc(ui.q || '')}" autocomplete="off">
  <div id="cl" role="listbox" style="display:flex;flex-direction:column;gap:6px;max-height:300px;overflow-y:auto">${pickList(ui.q)}</div></div>`;
}
function setCountry(t, v) {
  t.country = v;
  if (!t.name || t.nameAuto) { t.name = v && v !== OTHER ? 'Trip to ' + v : (t.otherName ? 'Trip to ' + t.otherName : ''); t.nameAuto = true; }
  const c = countryOf(v);
  if (c) { t.cur = c[1]; t.rateMode = t.cardRates && t.cardRates[t.cur] ? 'card' : 'live'; }
  else if (v === OTHER) { if (COUNTRIES.some(x => x[1] === t.cur)) t.cur = ''; t.rateMode = t.cardRates && t.cardRates[t.cur] ? 'card' : 'own'; if (t.rateMode === 'own') t.ownRate = 0; }
}
function vTrip() {
  const t = S.trip || { name: '', home: 'KWD', country: '', cur: '', start: '', end: '', budget: '', fixed: [], rateMode: 'live', cardRates: {} };
  const c = countryOf(t.country), other = t.country === OTHER;
  const dCount = tripDays().length;
  const u = t.home === 'KWD' ? 'KD' : t.home;
  let rateBox = '';
  if (other) {
    const card = t.rateMode === 'card' && t.cardRates && t.cardRates[t.cur];
    rateBox = `<div class="box" style="display:flex;flex-direction:column;gap:8px"><label class="lbl" for="or" style="margin:0">Home currency conversion</label>
    <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><span style="font-weight:600">1 ${esc(t.cur || 'local')} =</span><input id="or" data-ch="ownRate" inputmode="decimal" placeholder="Insert Home currency conversion" value="${t.rateMode === 'own' && t.ownRate ? t.ownRate : ''}" style="flex:1;min-width:150px"><span style="font-weight:600">${esc(u)}</span></div>
    <p class="muted" style="line-height:1.4">${card ? 'Now using your card\u2019s real rate from your statements: ' + t.cardRates[t.cur].toPrecision(4) + ' ' + esc(u) + '. Type a rate to use your own instead.' : 'Type how much 1 unit of the local currency is in ' + esc(u) + '. Your first day check then swaps in your card\u2019s real rate.'}</p></div>`;
  } else if (t.cur && t.cur !== t.home) {
    const r = rateFor(t.cur), live = perHome(t.cur);
    const f = v => (v < 0.001 ? v.toPrecision(3) : v < 0.01 ? v.toFixed(5) : v.toFixed(4));
    const src = t.rateMode === 'card' && t.cardRates && t.cardRates[t.cur] ? "Your card's real rate, worked out from your statements." : t.rateMode === 'own' ? 'Your own rate.' : 'Estimate: the live rate of ' + f(live) + ' ' + u + ' plus a typical 1.5% bank fee. Your first day check swaps in your card\u2019s real rate.';
    rateBox = `<div class="box" style="display:flex;flex-direction:column;gap:6px"><p class="lbl" style="margin:0">Exchange rate</p><p style="font-size:22px;font-weight:700">1 ${esc(t.cur)} = ${f(r)} ${esc(u)}</p><p class="muted" style="line-height:1.4">${src}${S.rates && S.rates.base === t.home ? ' Rates updated ' + new Date(S.rates.at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + '.' : ' Live rates load when you are online.'}</p>
    ${t.rateMode === 'own' ? `<input data-ch="ownRate" inputmode="decimal" aria-label="Your own rate, ${esc(u)} for 1 ${esc(t.cur)}" value="${t.ownRate || ''}">` : ''}
    <button data-act="rateMode" style="align-self:flex-start;min-height:44px;font-size:14px;font-weight:600;color:var(--acc)">${t.rateMode === 'own' ? 'Go back to the automatic rate' : 'Use my own rate instead'}</button></div>`;
  }
  const fixedHome = fixedTotal(t), bm = budgetMode(t);
  const fr = ui.fixedDraft || { name: '', amt: '' };
  const fp = readAmt(fr.amt, t.home);
  return `<main>
  <div class="row" style="justify-content:space-between"><h1>Trip setup</h1><button data-act="intro" style="min-height:44px;font-size:14px;font-weight:600;color:var(--acc)">How it works</button></div>
  <div><label class="lbl" for="tn">Trip name</label><input id="tn" data-ch="name" value="${esc(t.name)}" placeholder="Trip to ${esc(t.country && t.country !== OTHER ? t.country : (t.otherName || 'your destination'))}"></div>
  <div class="grid2">
   <div><label class="lbl" for="hc">Home currency</label><select id="hc" data-ch="home">${['KWD', 'SAR', 'AED', 'QAR', 'BHD', 'OMR', 'USD', 'GBP', 'EUR'].map(x => `<option ${x === t.home ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
   <div><span class="lbl" id="tcl">Where to</span><button id="tc" data-act="pick" aria-labelledby="tcl" aria-expanded="${!!ui.pick}" style="width:100%;min-height:48px;padding:0 14px;border-radius:12px;background:var(--box2);border:1px solid var(--track);text-align:left;display:flex;justify-content:space-between;align-items:center;gap:6px"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;${t.country ? '' : 'color:var(--muted)'}">${esc(t.country || 'Choose')}</span><span aria-hidden="true">\u25BE</span></button></div>
  </div>
  ${ui.pick ? pickerBox(t) : ''}
  ${other ? `<div class="grid2"><div><label class="lbl" for="on">Country</label><input id="on" data-ch="otherName" placeholder="Country name" value="${esc(t.otherName || '')}"></div><div><label class="lbl" for="oc">Local currency</label><input id="oc" data-ch="curCode" placeholder="e.g. ZAR" maxlength="3" autocapitalize="characters" value="${esc(t.cur || '')}"></div></div>` : ''}
  ${rateBox}
  <div class="grid2">
   <div><label class="lbl" for="sd">First day</label><input id="sd" type="date" data-ch="start" value="${esc(t.start)}"></div>
   <div><label class="lbl" for="ed">Last day</label><input id="ed" type="date" data-ch="end" value="${esc(t.end)}"></div>
  </div>
  <p class="muted" style="margin-top:-6px">${dCount ? dCount + ' days. The app counts days from your dates, so it never needs your location.' : 'Pick your dates. The app counts days from them, not from your location.'}</p>
  <div class="box" style="display:flex;flex-direction:column;gap:4px">
   <p class="lbl">Fixed costs, paid before you go</p>
   ${(t.fixed || []).map(f => `<div class="row" style="gap:10px;padding:4px 0"><div style="flex:1;min-width:0"><p style="font-size:15px;font-weight:500;overflow-wrap:anywhere">${esc(f.name)}</p><p class="muted">${f.cur === t.home ? 'Paid in ' + esc(u) : 'Paid as ' + esc(amtText(f.amt, f.cur))}</p></div><p style="font-weight:600;white-space:nowrap">${hm(toHome(f.amt, f.cur))}</p><button class="x" data-act="delFixed" data-id="${f.id}" aria-label="Remove ${esc(f.name)}">${icon(P.x, 18)}</button></div>`).join('')}
   <div style="display:grid;grid-template-columns:minmax(0,1fr) 128px;gap:8px;margin-top:6px"><input data-fx="name" aria-label="Fixed cost name" placeholder="What was it" value="${esc(fr.name)}"><input data-fx="amt" aria-label="Fixed cost amount, add a currency word if it isn't in your home currency" placeholder="145 or 33000 yen" value="${esc(fr.amt)}"></div>
   <p class="muted" id="fxhint" style="line-height:1.4">${fp.amt > 0 ? 'Read as ' + esc(fp.cur === t.home ? n2(fp.amt) + ' ' + u : amtText(fp.amt, fp.cur) + ', about ' + hm(toHome(fp.amt, fp.cur))) + '.' : 'Type the amount as it was charged. With no currency word it counts as ' + esc(u) + '.'}</p>
   <button class="pill alt" data-act="addFixed" style="min-height:44px;margin-top:6px">Add fixed cost</button>
  </div>
  <div style="display:flex;flex-direction:column;gap:10px">
   <p class="lbl" style="margin:0">Your budget</p>
   <div class="grid2"><button class="opt ${bm === 'total' ? 'on' : ''}" data-act="bmode" data-v="total" aria-pressed="${bm === 'total'}">Total trip budget</button><button class="opt ${bm === 'day' ? 'on' : ''}" data-act="bmode" data-v="day" aria-pressed="${bm === 'day'}">Day to day only</button></div>
   ${bm === 'total'
    ? `<div><label class="lbl" for="bt">Total trip budget (${esc(u)})</label><input id="bt" data-ch="total" inputmode="decimal" value="${esc(t.total || '')}" placeholder="5000"><p class="muted" style="margin-top:6px;line-height:1.4">Everything for the trip, fixed costs included. ${+t.total > 0 ? (dayBudget(t) > 0 ? 'After fixed costs, ' + hm(dayBudget(t)) + ' is left for day to day spending.' : 'Your fixed costs already use the whole budget.') : 'The app takes off your fixed costs and the rest becomes your day to day budget.'}</p></div>`
    : `<div><label class="lbl" for="bd">Day to day budget (${esc(u)})</label><input id="bd" data-ch="budget" inputmode="decimal" value="${esc(t.budget || '')}" placeholder="1500"><p class="muted" style="margin-top:6px">Food, shopping and transport on the trip. Fixed costs stay apart.</p></div>`}
  </div>
  <div class="box" style="display:flex;flex-direction:column;gap:8px">
   <div class="row" style="justify-content:space-between"><span>Fixed costs</span><span>${hm(fixedHome)}</span></div>
   <div class="row" style="justify-content:space-between"><span>Day to day budget</span><span>${hm(dayBudget(t))}</span></div>
   <div class="row" style="justify-content:space-between;font-weight:700"><span>Whole trip</span><span>${hm(fixedHome + dayBudget(t))}</span></div>
  </div>
  <p class="err" role="alert">${esc(ui.err)}</p>
  <button class="pill" data-act="toBudget">See my budget</button>
  <p class="muted" style="line-height:1.4">Everything stays on this phone. Nothing is uploaded, and there is no account.</p>
  ${S.trip ? `<button class="pill alt" data-act="reset" style="min-height:44px">${ui.resetArm ? 'Tap again to delete this trip' : 'Start a new trip'}</button>` : ''}
  </main>`;
}

function needTrip() { return `<main><h1>Set up your trip first</h1><p class="soft" style="line-height:1.5">Add where you are going, your dates and your day to day budget.</p><button class="pill" data-act="go" data-to="trip">Go to Trip</button></main>`; }

function vBudget() {
  const F = figures(); if (!F || !(F.budget > 0)) return needTrip();
  const head = F.phase === 'before' ? 'Your daily cap' : F.phase === 'after' ? 'Trip spending' : F.left < 0 ? "Over today's cap" : 'Left today';
  const hero = F.phase === 'before' ? hm(F.cap) : F.phase === 'after' ? hm(F.past) : hm(Math.abs(F.left));
  const label = F.phase === 'before' ? 'Starts in ' + (dnum(F.days[0]) - dnum(today())) + ' days' : F.phase === 'after' ? 'Trip over' : 'Day ' + (F.idx + 1) + ' of ' + F.days.length;
  const top = Math.max(1, ...F.vals);
  return `<main>
  <div class="row" style="justify-content:space-between"><p class="soft" style="font-size:15px;overflow-wrap:anywhere">${esc(S.trip.name || 'My trip')}</p><span class="chip" style="font-weight:600;color:var(--soft);flex:none">${label}</span></div>
  <div><p class="soft" style="font-size:15px">${head}</p><h1 style="font-size:48px;line-height:1.1;margin:2px 0 10px">${hero}</h1>
  ${F.phase === 'during' ? `<div class="bar"><i style="width:${Math.max(2, Math.min(100, F.cap > 0 ? F.spent / F.cap * 100 : 100))}%"></i></div><p style="margin-top:10px;font-size:15px;font-weight:500">Spent ${hm(F.spent)} of ${hm(F.cap)} today</p>` : ''}</div>
  <div class="grid2">
   <div class="box"><p class="lbl">Trip left</p><p style="font-size:22px;font-weight:700">${hm(F.tripLeft)}</p><p class="muted" style="margin-top:4px">${F.budget > 0 ? Math.round(F.tripLeft / F.budget * 100) : 0}% of ${hm(F.budget)}</p></div>
   <div class="box"><p class="lbl">At this pace</p><p style="font-size:22px;font-weight:700">${hm(F.proj)}</p><p style="margin-top:4px;font-size:13px;font-weight:600;color:${F.diff > 0 ? 'var(--acc)' : 'var(--ok)'}">${F.diff > 0 ? hm(F.diff) + ' over' : hm(-F.diff) + ' under'}</p></div>
  </div>
  <div class="box"><div class="days" role="img" aria-label="Spending per day. Past days in light grey, today highlighted, days ahead at today's cap">${F.vals.map((v, i) => `<i style="height:${Math.max(6, v / top * 100)}%;background:${i === F.idx ? 'var(--acc)' : i < F.idx ? 'var(--soft)' : 'var(--track)'}"></i>`).join('')}</div>
  <div class="row muted" style="justify-content:space-between;margin-top:6px"><span>${md(F.days[0])}</span><span>${md(F.days[F.days.length - 1])}</span></div></div>
  ${F.phase === 'during' && F.idx > 0 && !S.closed[F.days[F.idx - 1]] ? `<button class="box row" data-act="closeY" style="text-align:left;width:100%"><span class="ic" style="background:var(--acc);color:var(--on)">${icon(P.clip)}</span><span style="flex:1"><b style="display:block;font-size:15px">Yesterday isn't closed yet</b><span class="muted">Attach its statement so today's cap is right</span></span></button>` : ''}
  </main>`;
}

function vDay() {
  const F = figures(); if (!F || !(F.budget > 0)) return needTrip();
  const t = today(), list = typedOn(t).slice().reverse();
  const cats = CATS.map(([k, l]) => `<span class="chip">${icon(P[k], 16, ';color:var(--acc)')}${l} ${hm(list.filter(e => e.cat === k).reduce((a, e) => a + toHome(e.amt, e.cur), 0))}</span>`).join('');
  const line = F.phase === 'during' ? (F.left < 0 ? hm(-F.left) + " over today's " : hm(F.left) + " left of today's ") + hm(F.cap) + ' cap' : F.phase === 'before' ? 'Your trip has not started yet' : 'Your trip is over';
  return `<main>
  <div class="row" style="justify-content:space-between"><h1>Day to day</h1><span class="chip" style="font-weight:600;color:var(--soft)">${md(t)}</span></div>
  <div class="box" style="display:flex;flex-direction:column;gap:10px"><p style="font-size:15px;font-weight:600">${line}</p>${F.phase === 'during' ? `<div class="bar" style="height:8px"><i style="width:${Math.max(2, Math.min(100, F.cap > 0 ? F.spent / F.cap * 100 : 100))}%"></i></div>` : ''}${S.closed[t] ? '<p class="muted">Today is closed from your statement.</p>' : ''}</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${cats}</div>
  <div class="row" style="justify-content:space-between;align-items:baseline"><h2>Today</h2><span class="muted">${list.length} ${list.length === 1 ? 'payment' : 'payments'}</span></div>
  <div>${list.length ? list.map(e => `<div class="item"><div class="ic">${icon(P[e.cat] || P.food)}</div><div class="t"><p>${esc(e.note || (CATS.find(c => c[0] === e.cat) || CATS[0])[1])}</p><p class="muted" style="margin-top:3px">${new Date(e.t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}, ${e.cash ? 'cash' : 'card'}</p></div><div class="a"><p>${esc(amtText(e.amt, e.cur))}</p><p class="muted" style="margin-top:3px;white-space:nowrap">${e.cur === S.trip.home ? '' : '\u2248 ' + n2(Math.round(toHome(e.amt, e.cur) * 10) / 10) + ' ' + unit()}</p></div><button class="x" data-act="delEntry" data-id="${e.id}" aria-label="Remove ${esc(e.note || 'payment')}, ${esc(amtText(e.amt, e.cur))}">${icon(P.x, 18)}</button></div>`).join('') : '<p class="soft" style="line-height:1.45">Nothing typed today yet. Tap Add a payment after you pay.</p>'}</div>
  <div class="box" style="display:flex;flex-direction:column;gap:12px;padding:18px">
   <div class="row"><span class="ic" style="background:var(--acc);color:var(--on)">${icon(P.clip)}</span><div><p style="font-size:16px;font-weight:600">Upload today's bank statement</p><p class="soft" style="font-size:13px;line-height:1.4;margin-top:2px">One screenshot at the end of the day checks your payments and closes the day.</p></div></div>
   <label class="pill" style="cursor:pointer">Attach statement<input class="vh" type="file" accept="image/*" data-file="1"></label>
  </div>
  </main>
  <div class="foot"><button class="pill" data-act="go" data-to="add">${icon(P.plus, 20)}Add a payment</button></div>`;
}

function vAdd() {
  const t = S.trip, d = ui.draft || (ui.draft = { amt: '', cur: t.cur || t.home, cat: 'food', cash: false, note: '' });
  const other = d.cur === t.cur ? t.home : t.cur;
  return `<main>
  <div class="row" style="gap:8px"><button class="x" data-act="go" data-to="day" aria-label="Back to day to day" style="background:var(--box);color:var(--ink)">${icon(P.back)}</button><h1>Add a payment</h1></div>
  <div><label class="lbl" for="amt">Amount</label><div class="row" style="gap:10px;align-items:stretch"><input id="amt" data-dr="amt" inputmode="decimal" placeholder="0" value="${esc(d.amt)}" style="font-size:34px;font-weight:700;min-height:68px;flex:1;min-width:0"><button data-act="cur" aria-label="Currency ${esc(d.cur)}, tap for ${esc(other)}" style="min-width:88px;border-radius:12px;background:var(--box2);border:1px solid var(--track);font-weight:600">${esc(d.cur)}</button></div>
  <p class="muted" id="prev" style="margin-top:8px">${prevText(d)}</p></div>
  <div><p class="lbl">What was it</p><div class="grid3">${CATS.map(([k, l]) => `<button class="cat ${d.cat === k ? 'on' : ''}" data-act="cat" data-k="${k}" aria-pressed="${d.cat === k}">${icon(P[k], 22)}${l}</button>`).join('')}</div></div>
  <button data-act="cash" aria-pressed="${d.cash}" class="row" style="justify-content:space-between;min-height:56px;padding:0 16px;border-radius:14px;background:var(--box);font-size:16px;font-weight:500"><span>Paid in cash</span><span class="sw ${d.cash ? 'on' : ''}"><i></i></span></button>
  <div><label class="lbl" for="nt">Note (optional)</label><input id="nt" data-dr="note" placeholder="Lunch at the market" value="${esc(d.note)}"></div>
  <p class="err" role="alert" id="adderr">${esc(ui.err)}</p>
  <button class="pill" data-act="save">Save payment</button>
  </main>`;
}
function prevText(d) { const a = parseFloat(String(d.amt).replace(/,/g, '')); return a > 0 && d.cur !== S.trip.home ? '\u2248 ' + n2(Math.round(toHome(a, d.cur) * 100) / 100) + ' ' + unit() : 'Type the amount from the receipt'; }

// ---------- day check ----------
function vCheck() {
  const ck = ui.ck; if (!ck) { ui.screen = 'day'; return vDay(); }
  const head = `<div class="row" style="gap:8px"><button class="x" data-act="go" data-to="day" aria-label="Back to day to day" style="background:var(--box);color:var(--ink)">${icon(P.back)}</button><div><h1>Close the day</h1><p class="soft" style="font-size:13px;margin-top:2px">${md(ck.day)}</p></div></div>`;
  const thumb = ck.img ? `<div class="box row"><img src="${ck.img}" alt="Your statement screenshot" style="width:56px;height:80px;object-fit:cover;border-radius:8px;flex:none"><p class="soft" style="font-size:13px;line-height:1.45">${ck.status === 'reading' ? 'Reading your statement on this phone' + (ck.pct ? ', ' + ck.pct + '%' : '') + '. The first time takes longer while the reader downloads.' : 'Statement attached. It was read on this phone and not uploaded.'}</p></div>` : '';
  if (ck.status === 'reading') return `<main>${head}${thumb}</main>`;
  if (ck.status === 'fail') return `<main>${head}${thumb}<div class="box" style="display:flex;flex-direction:column;gap:10px"><p style="font-weight:600">No amounts found in this screenshot</p><p class="soft" style="font-size:14px;line-height:1.45">${esc(ck.msg || 'Try a sharper screenshot that shows the amounts, or close the day with what you typed.')}</p></div><label class="pill" style="cursor:pointer">Try another screenshot<input class="vh" type="file" accept="image/*" data-file="1"></label><button class="pill alt" data-act="closeTyped">Close the day with what I typed</button></main>`;
  if (ck.status === 'done') return `<main>${head}<div class="box" style="display:flex;flex-direction:column;gap:12px;padding:20px"><p class="soft">${md(ck.day)} closed at</p><p style="font-size:40px;font-weight:700">${hm(ck.total)}</p>${ck.summary.map(([k, v]) => `<div class="row" style="justify-content:space-between;border-top:1px solid var(--box2);padding-top:10px;font-size:15px"><span class="soft">${esc(k)}</span><span style="font-weight:600;text-align:right">${esc(v)}</span></div>`).join('')}</div><button class="pill" data-act="go" data-to="budget">See my budget</button></main>`;
  const M = matchState(ck);
  const q = M.open.length + M.missing.length, answered = M.open.filter(l => ck.ans[l.id]).length + M.missing.filter(e => ck.ans['e' + e.id]).length;
  const opt = (key, list) => list.map(([k, t]) => `<button class="opt ${ck.ans[key] === k ? 'on' : ''}" data-act="ans" data-key="${key}" data-v="${k}" aria-pressed="${ck.ans[key] === k}">${t}</button>`).join('');
  const LA = [['trip', 'Trip'], ['not', 'Not trip'], ['yday', 'Belongs to yesterday'], ['dup', 'Already counted'], ['noise', 'Not a payment']];
  const MA = [['pending', 'Still pending'], ['cash', 'Paid in cash'], ['drop', 'Remove it']];
  return `<main>${head}${thumb}
  <div class="box" style="display:flex;flex-direction:column;gap:8px"><p class="lbl" style="margin:0">Today's tally</p>
   <div class="row" style="justify-content:space-between"><span class="soft">You typed by card</span><b>${M.typedCard.length} ${M.typedCard.length === 1 ? 'payment' : 'payments'}</b></div>
   <div class="row" style="justify-content:space-between"><span class="soft">Read from the statement</span><b>${ck.lines.length} lines</b></div>
   <div class="row" style="justify-content:space-between"><span class="soft">Matched</span><b>${M.matched.length} of ${ck.lines.length}</b></div>
   ${M.matched.length ? `<div style="border-top:1px solid var(--box2);padding-top:8px;display:flex;flex-direction:column;gap:6px"><p style="font-size:13px;font-weight:600;color:var(--ok)">Matched and logged</p>${M.matched.map(l => `<div class="row muted" style="justify-content:space-between"><span style="overflow-wrap:anywhere">${esc(l.name)}</span><span style="white-space:nowrap">${esc(amtText(l.amt, S.trip.cur))}</span></div>`).join('')}</div>` : ''}
  </div>
  ${M.rate ? `<div class="box"><p class="lbl">Your card's real rate</p><p style="font-size:22px;font-weight:700">1 ${esc(S.trip.cur)} = ${M.rate < 0.01 ? M.rate.toFixed(5) : M.rate.toFixed(4)} ${unit()}</p><p class="soft" style="font-size:13px;line-height:1.4;margin-top:4px">Worked out from lines that show both amounts. Once you close the day, the app uses this rate.</p></div>` : ''}
  <h2>${q - answered > 0 ? q - answered + ' to check' : q ? 'All checked' : 'Everything matches'}</h2>
  ${M.open.map(l => `<div class="box" style="display:flex;flex-direction:column;gap:10px"><div class="row" style="justify-content:space-between;align-items:flex-start"><div style="min-width:0"><p style="font-weight:600;overflow-wrap:anywhere">${esc(l.name)}</p><p class="muted" style="margin-top:3px">On the statement, not typed</p></div><p style="font-weight:600;white-space:nowrap">${esc(amtText(l.amt, S.trip.cur))}</p></div><div class="grid2">${opt(l.id, LA)}</div></div>`).join('')}
  ${M.missing.map(e => `<div class="box" style="display:flex;flex-direction:column;gap:10px"><div class="row" style="justify-content:space-between;align-items:flex-start"><div style="min-width:0"><p style="font-weight:600;overflow-wrap:anywhere">${esc(e.note || 'Payment')}</p><p class="muted" style="margin-top:3px">You typed it, not on the statement</p></div><p style="font-weight:600;white-space:nowrap">${esc(amtText(e.amt, e.cur))}</p></div><div class="grid2">${opt('e' + e.id, MA)}</div></div>`).join('')}
  <button class="pill" data-act="closeDay" ${answered < q ? 'disabled' : ''}>${answered < q ? 'Check ' + (q - answered) + ' more to close' : 'Close the day'}</button>
  </main>`;
}
function matchState(ck) {
  const typedCard = typedOn(ck.day).filter(e => !e.cash), used = {}, matched = [], open = [];
  ck.lines.forEach(l => { const e = typedCard.find(x => !used[x.id] && x.cur === S.trip.cur && Math.abs(x.amt - l.amt) < 0.005); if (e) { used[e.id] = 1; matched.push(l); } else open.push(l); });
  const missing = typedCard.filter(e => !used[e.id]);
  const withHome = ck.lines.filter(l => l.home > 0 && (matched.includes(l) || ck.ans[l.id] === 'trip'));
  const rate = withHome.length ? withHome.reduce((a, l) => a + l.home, 0) / withHome.reduce((a, l) => a + l.amt, 0) : 0;
  return { typedCard, matched, open, missing, rate };
}
function parseStatement(text) {
  const cur = S.trip.cur, est = rateFor(cur), out = [];
  const sym = SYMBOLS[cur] ? '|' + SYMBOLS[cur] : '';
  const curRe = new RegExp('(?:' + cur + sym + ')\\s*([\\d,]+(?:\\.\\d+)?)', 'i');
  String(text).split(/\n+/).forEach((raw, i) => {
    const line = raw.trim(); if (line.length < 3) return;
    if (/balance|available|limit|total|statement|minimum|due date|opening|closing|credit card payment/i.test(line)) return;
    const nums = []; const re = /(\d{1,3}(?:,\d{3})+|\d+)(\.\d{1,3})?/g; let m;
    while ((m = re.exec(line))) { const before = line[m.index - 1] || '', after = line[m.index + m[0].length] || ''; if (/[:\/]/.test(before) || /[:\/]/.test(after)) continue; nums.push(parseFloat(m[0].replace(/,/g, ''))); }
    if (!nums.length) return;
    const hit = line.match(curRe);
    let amt = hit ? parseFloat(hit[1].replace(/,/g, '')) : 0;
    if (!amt) { const big = nums.filter(n => !(n >= 1990 && n <= 2099 && Number.isInteger(n))).sort((a, b) => b - a); amt = big[0] || 0; if (big.length > 1 && amt <= 31) amt = 0; }
    if (!(amt > 0)) return;
    const home = nums.find(n => n !== amt && est > 0 && Math.abs(n - amt * est) / (amt * est) < 0.12) || 0;
    const name = line.replace(/[\d.,:\/]+/g, ' ').replace(new RegExp('\\b(' + cur + '|KWD|KD)\\b', 'gi'), ' ').replace(/[^\p{L}&' -]+/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 32) || 'Card payment';
    out.push({ id: 'l' + i, name, amt, home });
  });
  return out;
}
function loadReader() { return window.Tesseract ? Promise.resolve() : new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js'; s.onload = res; s.onerror = () => rej(new Error('The reader could not load. Check your internet and try again.')); document.head.appendChild(s); }); }
async function readShot(file) {
  if (!file) return;
  const t = today(), F = figures();
  const day = ui.ck && ui.ck.day && (ui.screen === 'check' || Date.now() - (ui.ck.pick || 0) < 120000) ? ui.ck.day : F && F.phase === 'after' ? F.days[F.days.length - 1] : t;
  if (ui.ck && ui.ck.img) URL.revokeObjectURL(ui.ck.img);
  ui.ck = { day, img: URL.createObjectURL(file), status: 'reading', pct: 0, lines: [], ans: {} };
  ui.screen = 'check'; render();
  try {
    await loadReader();
    const r = await window.Tesseract.recognize(file, 'eng', { logger: m => { if (m.status === 'recognizing text' && ui.ck) { const p = Math.round(m.progress * 100); if (p !== ui.ck.pct) { ui.ck.pct = p; render(); } } } });
    const lines = parseStatement(r.data.text);
    ui.ck.lines = lines; ui.ck.status = lines.length ? 'ask' : 'fail';
  } catch (e) { ui.ck.status = 'fail'; ui.ck.msg = e.message; }
  render();
}
function closeDay(fromTyped) {
  const ck = ui.ck, t = S.trip, F = figures();
  const capBefore = F ? capFor(ck.day) : 0;
  let total = 0, yAdd = 0, rateNew = 0;
  if (fromTyped) total = typedOn(ck.day).reduce((a, e) => a + toHome(e.amt, e.cur), 0);
  else {
    const M = matchState(ck);
    if (M.rate > 0) { rateNew = M.rate; t.cardRates = Object.assign({}, t.cardRates, { [t.cur]: M.rate }); t.rateMode = 'card'; }
    const lk = l => (l.home > 0 ? l.home : toHome(l.amt, t.cur));
    total += M.matched.reduce((a, l) => a + lk(l), 0);
    total += M.open.filter(l => ck.ans[l.id] === 'trip').reduce((a, l) => a + lk(l), 0);
    yAdd = M.open.filter(l => ck.ans[l.id] === 'yday').reduce((a, l) => a + lk(l), 0);
    M.missing.forEach(e => { const a = ck.ans['e' + e.id]; if (a === 'drop') S.entries = S.entries.filter(x => x.id !== e.id); if (a === 'cash') e.cash = true; if (a === 'pending' || a === 'cash') total += toHome(e.amt, e.cur); });
    total += typedOn(ck.day).filter(e => e.cash && !M.missing.includes(e)).reduce((a, e) => a + toHome(e.amt, e.cur), 0);
    if (yAdd > 0) { const y = kfromN(dnum(ck.day) - 1); if (S.closed[y]) S.closed[y].kd += yAdd; else S.entries.push({ id: S.next++, day: y, amt: yAdd, cur: t.home, cat: 'transport', cash: false, note: 'Late charges from the statement', t: Date.now() }); }
  }
  S.closed[ck.day] = { kd: total, at: Date.now() };
  save();
  const G = figures(), next = kfromN(dnum(ck.day) + 1), nextCap = G && G.days.includes(next) ? capFor(next) : null;
  ck.total = total; ck.status = 'done';
  ck.summary = [["That day's cap", hm(capBefore)], ['Moved to the day before', yAdd > 0 ? hm(yAdd) : 'None'], ['Card rate', rateNew ? '1 ' + t.cur + ' = ' + (rateNew < 0.01 ? rateNew.toFixed(5) : rateNew.toFixed(4)) + ' ' + unit() : 'Not on this statement'], ["Next day's cap", nextCap == null ? 'Trip over' : hm(nextCap)], ['Trip left', G ? hm(G.budget - G.days.filter(d => d <= ck.day).reduce((a, d) => a + spentOn(d), 0)) : '']];
  render();
}
function capFor(k) { const days = tripDays(), budget = dayBudget(S.trip), i = days.indexOf(k); if (i < 0) return 0; const before = days.slice(0, i).reduce((a, d) => a + spentOn(d), 0); return (budget - before) / (days.length - i); }

// ---------- render & events ----------
const app = document.getElementById('app');
function render() {
  const c = themeOf();
  let body;
  switch (ui.screen) {
    case 'intro': app.innerHTML = vIntro(); return;
    case 'trip': body = vTrip(); break;
    case 'budget': body = vBudget(); break;
    case 'day': body = vDay(); break;
    case 'add': body = S.trip ? vAdd() : needTrip(); break;
    case 'check': body = vCheck(); break;
    default: body = vBudget();
  }
  app.innerHTML = band(c) + body + nav();
}
function go(to) { ui.screen = to; ui.err = ''; ui.resetArm = false; if (to !== 'add') ui.draft = null; render(); window.scrollTo(0, 0); }
function ensureTrip() { if (!S.trip) S.trip = { name: '', home: 'KWD', country: '', cur: '', start: '', end: '', budget: '', total: '', budgetMode: 'total', fixed: [], rateMode: 'live', cardRates: {}, ownRate: 0 }; return S.trip; }

app.addEventListener('click', ev => {
  const b = ev.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, t = S.trip;
  if (a === 'go') go(b.dataset.to);
  else if (a === 'next') { ui.slide = Math.min(SLIDES.length - 1, ui.slide + 1); render(); }
  else if (a === 'prev') { ui.slide = Math.max(0, ui.slide - 1); render(); }
  else if (a === 'skip') { S.seenIntro = true; save(); ui.slide = 0; go(S.trip && dayBudget(S.trip) > 0 ? 'budget' : 'trip'); }
  else if (a === 'intro') { ui.slide = 0; go('intro'); }
  else if (a === 'toBudget') { if (!t || !t.cur || !t.start || !t.end || !(dayBudget(t) > 0)) { ui.err = t && budgetMode(t) === 'total' && +t.total > 0 ? 'Your total budget is not more than your fixed costs, so nothing is left for day to day.' : 'Add where you are going, both dates and your budget first.'; render(); return; } if (t.end < t.start) { ui.err = 'The last day is before the first day.'; render(); return; } if (t.country === OTHER && (t.cur.length !== 3 || !(rateFor(t.cur) > 0) || (t.rateMode === 'own' && !(t.ownRate > 0)))) { ui.err = 'Add the local currency code and insert the home currency conversion first.'; render(); return; } go('budget'); }
  else if (a === 'pick') { ui.pick = !ui.pick; ui.q = ''; render(); if (ui.pick) { const s = document.getElementById('cs'); if (s) s.focus(); } }
  else if (a === 'country') { const tr = ensureTrip(); setCountry(tr, b.dataset.v); ui.pick = false; ui.q = ''; ui.err = ''; save(); render(); if (tr.country === OTHER) { const f = document.getElementById(tr.otherName ? 'oc' : 'on'); if (f) f.focus(); } }
  else if (a === 'bmode') { const tr = ensureTrip(); tr.budgetMode = b.dataset.v; ui.err = ''; save(); render(); }
  else if (a === 'rateMode') { t.rateMode = t.rateMode === 'own' ? (t.cardRates && t.cardRates[t.cur] ? 'card' : 'live') : 'own'; if (t.rateMode === 'own' && !(t.ownRate > 0)) t.ownRate = +rateFor(t.cur).toPrecision(4); save(); render(); }
  else if (a === 'addFixed') { const tr = ensureTrip(), fr = ui.fixedDraft || {}, p = readAmt(fr.amt || '', tr.home); if (!(fr.name || '').trim() || !(p.amt > 0)) { ui.err = 'Add a name and an amount for the fixed cost.'; render(); return; } tr.fixed.push({ id: S.next++, name: fr.name.trim().slice(0, 60), amt: p.amt, cur: p.cur }); ui.fixedDraft = null; ui.err = ''; save(); render(); }
  else if (a === 'delFixed') { t.fixed = t.fixed.filter(f => String(f.id) !== b.dataset.id); save(); render(); }
  else if (a === 'reset') { if (!ui.resetArm) { ui.resetArm = true; render(); return; } S = Object.assign(blank(), { seenIntro: true, rates: S.rates }); save(); ui.resetArm = false; go('trip'); }
  else if (a === 'cur') { ui.draft.cur = ui.draft.cur === t.cur ? t.home : t.cur; render(); }
  else if (a === 'cat') { ui.draft.cat = b.dataset.k; render(); }
  else if (a === 'cash') { ui.draft.cash = !ui.draft.cash; render(); }
  else if (a === 'save') { const d = ui.draft, v = parseFloat(String(d.amt).replace(/,/g, '')); if (!(v > 0)) { ui.err = 'Type the amount first.'; render(); document.getElementById('amt').focus(); return; } S.entries.push({ id: S.next++, day: today(), amt: v, cur: d.cur, cat: d.cat, cash: d.cash, note: d.note.trim().slice(0, 80), t: Date.now() }); save(); go('day'); }
  else if (a === 'delEntry') { S.entries = S.entries.filter(e => String(e.id) !== b.dataset.id); save(); render(); }
  else if (a === 'ans') { ui.ck.ans[b.dataset.key] = b.dataset.v; render(); }
  else if (a === 'closeDay') closeDay(false);
  else if (a === 'closeTyped') closeDay(true);
  else if (a === 'closeY') { const F = figures(); ui.ck = { day: F.days[F.idx - 1], status: 'pick', pick: Date.now(), lines: [], ans: {} }; ui.screen = 'day'; render(); setTimeout(() => { const f = document.querySelector('[data-file]'); if (f) f.click(); }, 0); }
});
app.addEventListener('change', ev => {
  const el = ev.target;
  if (el.dataset.file) { readShot(el.files && el.files[0]); el.value = ''; return; }
  const k = el.dataset.ch; if (!k) return;
  const t = ensureTrip(); ui.err = '';
  if (k === 'otherName') { t.otherName = el.value.trim().slice(0, 40); if (!t.name || t.nameAuto) { t.name = t.otherName ? 'Trip to ' + t.otherName : ''; t.nameAuto = true; } }
  else if (k === 'curCode') { t.cur = el.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3); t.rateMode = t.cardRates && t.cardRates[t.cur] ? 'card' : 'own'; }
  else if (k === 'cur') { t.cur = el.value; t.rateMode = t.cardRates && t.cardRates[t.cur] ? 'card' : 'live'; }
  else if (k === 'home') { t.home = el.value; refreshRates(true); }
  else if (k === 'budget') t.budget = el.value.replace(/[^0-9.]/g, '');
  else if (k === 'total') t.total = el.value.replace(/[^0-9.]/g, '');
  else if (k === 'ownRate') { t.ownRate = parseFloat(el.value) || 0; if (t.ownRate > 0) t.rateMode = 'own'; }
  else if (k === 'name') { t.name = el.value; t.nameAuto = !el.value; }
  else t[k] = el.value;
  save(); render();
});
app.addEventListener('input', ev => {
  const el = ev.target;
  if (el.dataset.search) { ui.q = el.value; const l = document.getElementById('cl'); if (l) l.innerHTML = pickList(ui.q); return; }
  if (el.dataset.dr) { ui.draft[el.dataset.dr] = el.value; if (el.dataset.dr === 'amt') { const p = document.getElementById('prev'); if (p) p.textContent = prevText(ui.draft); } }
  if (el.dataset.fx) { ui.fixedDraft = Object.assign({ name: '', amt: '' }, ui.fixedDraft, { [el.dataset.fx]: el.value }); if (el.dataset.fx === 'amt') { const h = document.getElementById('fxhint'), tr = S.trip || { home: 'KWD' }, p = readAmt(el.value, tr.home); if (h) h.textContent = p.amt > 0 ? 'Read as ' + (p.cur === tr.home ? n2(p.amt) + ' ' + unit() : amtText(p.amt, p.cur) + ', about ' + hm(toHome(p.amt, p.cur))) + '.' : 'Type the amount as it was charged. With no currency word it counts as ' + unit() + '.'; } }
});

app.addEventListener('keydown', ev => { if (ev.target.dataset && ev.target.dataset.search && ev.key === 'Enter') { ev.preventDefault(); const f = document.querySelector('#cl [data-act=country]'); if (f) f.click(); } });

render();
refreshRates(false);
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
