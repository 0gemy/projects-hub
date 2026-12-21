'use strict';

const crypto = require('crypto');
const { SECTIONS, KEYWORDS } = require('../lib/data');

const COOKIE = 'hub_session';
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days, so he is not typing it every visit
const OWNER_EMAIL = (process.env.HUB_EMAIL || 'gemy1gg@gmail.com').trim().toLowerCase();
const PASSWORD = process.env.HUB_PASSWORD || '';
const SECRET = crypto.createHash('sha256').update('gemy-hub|' + PASSWORD).digest();

// ---- tiny helpers -------------------------------------------------------

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function safeEqual(a, b) {
  const ab = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  if (ab.length !== bb.length) {
    // still compare something of equal length so timing does not leak length
    crypto.timingSafeEqual(ab, ab);
    return false;
  }
  return crypto.timingSafeEqual(ab, bb);
}

function sign(payload) {
  return crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
}

function makeToken() {
  const payload = Buffer.from(JSON.stringify({ sub: OWNER_EMAIL, exp: Date.now() + MAX_AGE * 1000 })).toString('base64url');
  return payload + '.' + sign(payload);
}

function readCookie(header, name) {
  const parts = String(header || '').split(';');
  for (const part of parts) {
    const i = part.indexOf('=');
    if (i === -1) continue;
    if (part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return '';
}

function validSession(req) {
  const token = readCookie(req.headers.cookie, COOKIE);
  if (!token) return false;
  const dot = token.lastIndexOf('.');
  if (dot < 1) return false;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = sign(payload);
  if (!safeEqual(sig, expected)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data && data.sub === OWNER_EMAIL && typeof data.exp === 'number' && data.exp > Date.now();
  } catch (e) {
    return false;
  }
}

function parseBody(req) {
  let body = req.body;
  if (Buffer.isBuffer(body)) body = body.toString('utf8');
  if (typeof body === 'string') {
    const out = {};
    for (const pair of body.split('&')) {
      const i = pair.indexOf('=');
      if (i === -1) continue;
      out[decodeURIComponent(pair.slice(0, i).replace(/\+/g, ' '))] = decodeURIComponent(pair.slice(i + 1).replace(/\+/g, ' '));
    }
    return out;
  }
  return body && typeof body === 'object' ? body : {};
}

function noStore(res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Vary', 'Cookie');
  res.setHeader('Referrer-Policy', 'no-referrer');
}

// ---- login screen -------------------------------------------------------

function loginPage(error) {
  const message = error
    ? '<p class="err" role="alert">الإيميل أو الباسورد غلط.</p>'
    : '<p class="note">الصفحة دي خاصة، ادخل ببياناتك.</p>';
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>تسجيل الدخول — GEMY</title>
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<style>
  @font-face{font-family:'PlexAr';font-style:normal;font-weight:400;font-display:swap;src:url('/assets/fonts/plex-arabic-400.woff2') format('woff2')}
  @font-face{font-family:'PlexAr';font-style:normal;font-weight:600;font-display:swap;src:url('/assets/fonts/plex-arabic-600.woff2') format('woff2')}
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;
    background:#f7f5f2;color:#17171a;font-family:'PlexAr','Segoe UI',system-ui,Arial,sans-serif;line-height:1.7}
  .card{width:100%;max-width:400px;background:#fff;border:1px solid #e6e1da;border-radius:18px;padding:28px 26px 26px}
  .brand{display:flex;align-items:center;gap:10px;margin-bottom:22px}
  .mark{width:40px;height:40px;border-radius:12px;background:#8d1f2d;color:#fff;display:grid;place-items:center;font-weight:700;font-size:1.15rem}
  .brand strong{display:block;font-size:1rem;letter-spacing:.06em;font-weight:600}
  .brand span.sub{display:block;font-size:.76rem;color:#6f6b67}
  h1{margin:0 0 6px;font-size:1.3rem;font-weight:600}
  .note{margin:0 0 18px;color:#6f6b67;font-size:.9rem}
  .err{margin:0 0 16px;padding:9px 12px;border-radius:10px;background:#f7eceb;color:#8d1f2d;font-size:.87rem;border:1px solid #eed9d6}
  label,.label{display:block;font-size:.85rem;color:#3a393d;margin-bottom:6px}
  .fixed-mail{height:46px;display:flex;align-items:center;border:1px solid #ece7e0;border-radius:11px;
    background:#f7f5f2;padding:0 14px;font-size:.95rem;color:#3a393d;font-family:ui-monospace,Menlo,monospace}
  .fixed-mail::after{content:"مش هيتغير";margin-inline-start:auto;font-family:'PlexAr',sans-serif;font-size:.72rem;color:#9a958f}
  input{width:100%;height:46px;border:1px solid #e6e1da;border-radius:11px;background:#fff;padding:0 14px;
    font:inherit;font-size:.95rem;color:#17171a;outline:none;transition:border-color .15s,box-shadow .15s}
  input:focus{border-color:#8d1f2d;box-shadow:0 0 0 3px rgba(141,31,45,.08)}
  .field{margin-bottom:14px}
  button{width:100%;height:46px;border:0;border-radius:11px;background:#8d1f2d;color:#fff;font:inherit;font-size:.95rem;
    font-weight:600;cursor:pointer;transition:background .15s;margin-top:6px}
  button:hover{background:#a52b3a}
  .foot{margin:16px 0 0;font-size:.78rem;color:#9a958f;text-align:center}
</style>
</head>
<body>
  <form class="card" method="post" action="/api/hub" autocomplete="on">
    <div class="brand">
      <span class="mark" aria-hidden="true">G</span>
      <span><strong>GEMY</strong><span class="sub">مركز المشاريع</span></span>
    </div>
    <h1>تسجيل الدخول</h1>
    ${message}
    <div class="field">
      <span class="label">الإيميل</span>
      <div class="fixed-mail" dir="ltr">${esc(OWNER_EMAIL)}</div>
      <input type="hidden" name="email" value="${esc(OWNER_EMAIL)}">
    </div>
    <div class="field">
      <label for="password">الباسورد</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required autofocus>
    </div>
    <button type="submit">دخول</button>
    <p class="foot">الجلسة بتفضل مفتوحة 30 يوم على الجهاز ده.</p>
  </form>
</body>
</html>`;
}

// ---- the hub itself -----------------------------------------------------

function renderApp() {
  const projectsTotal = SECTIONS.reduce((n, s) => n + s.projects.length, 0);
  const linksTotal = SECTIONS.reduce((n, s) => n + s.projects.reduce((m, p) => m + p.links.length, 0), 0);

  const sections = SECTIONS.map((section) => {
    const cards = section.projects.map((project) => {
      const paused = project.paused === true;
      const first = project.links.find((l) => l.primary) || project.links[0];
      const thumbInner = `<img src="/media/${esc(project.img)}" alt="صورة من ${esc(project.name)}" loading="lazy" width="1200" height="675">`;
      const thumb = paused || !first
        ? `          <div class="thumb is-paused">${thumbInner}</div>`
        : `          <a class="thumb" href="${esc(first.href)}" target="_blank" rel="noopener" aria-label="${esc(project.name)}">${thumbInner}</a>`;
      const links = paused || !project.links.length
        ? `              <span class="btn paused" aria-disabled="true">متوقف مؤقتًا</span>`
        : project.links.map((l) =>
            `              <a class="btn${l.primary ? ' primary' : ''}" href="${esc(l.href)}" target="_blank" rel="noopener" data-label="${esc(l.label)}" data-keywords="${esc(KEYWORDS[l.label] || '')}">${esc(l.label)}<span class="arrow" aria-hidden="true">\u2197</span></a>`
          ).join('\n');
      return `        <article class="card${paused ? ' is-paused' : ''}" data-name="${esc(project.name)}" data-alias="${esc(project.alias)}"${paused ? ' data-paused="1"' : ''}>
${thumb}
          <div class="card-body">
            <div class="title-row">
              <h3 class="card-title">${esc(project.name)}</h3>
              ${paused ? '<span class="pill">متوقف مؤقتًا</span>' : ''}
            </div>
            <p class="card-desc">${esc(project.desc)}</p>
            ${paused && project.pauseNote ? `<p class="pause-note">${esc(project.pauseNote)}</p>` : ''}
            <div class="card-links">
${links}
            </div>
          </div>
        </article>`;
    }).join('\n');

    return `      <section class="section" id="${section.id}" data-title="${esc(section.title)}" aria-labelledby="${section.id}-h">
        <div class="section-head">
          <h2 id="${section.id}-h">${esc(section.title)}</h2>
          <span class="count">${section.projects.length}</span>
          <span class="hint">${esc(section.hint)}</span>
        </div>
        <div class="grid">
${cards}
        </div>
      </section>`;
  }).join('\n\n');

  const chips = SECTIONS.map((s) => `        <a href="#${s.id}">${esc(s.title)}</a>`).join('\n');

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>GEMY — مركز المشاريع</title>
<meta name="theme-color" content="#8d1f2d">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/plex-arabic-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css">
</head>
<body>

<header class="topbar">
  <div class="wrap topbar-inner">
    <div class="brand">
      <span class="mark" aria-hidden="true">G</span>
      <span class="brand-text"><strong>GEMY</strong><span class="brand-sub">مركز المشاريع</span></span>
    </div>
    <div class="search" role="search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>
      <label class="sr" for="q">ابحث في المشاريع والروابط</label>
      <input id="q" type="text" inputmode="search" autocomplete="off" placeholder="ابحث باسم المشروع أو الرابط… جيمي فايل، داشبورد، تحميل">
      <button id="clearBtn" class="clear" type="button" aria-label="مسح البحث" hidden>&times;</button>
    </div>
    <a class="lock" href="/lock" title="اقفل الصفحة" aria-label="اقفل الصفحة">
      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><rect x="4" y="10.5" width="16" height="10" rx="2.5"></rect><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"></path></svg>
      <span>اقفل</span>
    </a>
  </div>
</header>

<main>
  <section class="hero wrap">
    <h1>كل مشاريعي في مكان واحد</h1>
    <p>${projectsTotal} مشاريع و${linksTotal} رابط — الموقع، صفحة التحميل، ولوحة التحكم لكل واحد. ابحث أو اختار القسم وادخل على طول.</p>
    <div class="stats">
      <span>${projectsTotal} مشاريع</span>
      <span>${linksTotal} رابط</span>
      <span>${SECTIONS.length} أقسام</span>
    </div>
  </section>

  <nav class="chips wrap" aria-label="أقسام المشاريع">
${chips}
  </nav>

  <section class="results wrap" id="results" hidden>
    <div class="results-box">
      <div class="results-head"><span id="resultsCount"></span><span>اضغط Enter لفتح أول نتيجة</span></div>
      <ul class="results-list" id="resultsList"></ul>
      <p class="no-results" id="noResults" hidden>مفيش حاجة بالاسم ده. جرّب كلمة تانية زي «تحميل» أو «داشبورد».</p>
    </div>
  </section>

  <div class="wrap">
${sections}
  </div>
</main>

<footer class="footer">
  <div class="wrap footer-inner">
    <span><strong>GEMY</strong> — مركز المشاريع · ${projectsTotal} مشاريع و${linksTotal} رابط</span>
    <span>كل الروابط بتفتح في تاب جديد</span>
  </div>
</footer>

<script src="/assets/app.js" defer></script>
</body>
</html>`;
}

// ---- handler ------------------------------------------------------------

module.exports = function handler(req, res) {
  noStore(res);

  if (!PASSWORD) {
    res.status(500).setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.end('<!doctype html><meta charset="utf-8"><p dir="rtl" style="font-family:sans-serif">الصفحة مش متظبطة: الباسورد مش متسجل في إعدادات المشروع.</p>');
  }

  if (req.method === 'POST') {
    const body = parseBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    const emailOk = safeEqual(email, OWNER_EMAIL);
    const passwordOk = safeEqual(password, PASSWORD);

    if (!emailOk || !passwordOk) {
      res.statusCode = 401;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.end(loginPage(true));
    }

    const token = makeToken();
    res.statusCode = 303;
    res.setHeader('Set-Cookie', `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${MAX_AGE}`);
    res.setHeader('Location', '/');
    return res.end();
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET, HEAD, POST');
    return res.end();
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.statusCode = 200;
  return res.end(validSession(req) ? renderApp() : loginPage(false));
};
