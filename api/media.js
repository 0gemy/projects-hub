'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const COOKIE = 'hub_session';
const OWNER_EMAIL = (process.env.HUB_EMAIL || 'gemy1gg@gmail.com').trim().toLowerCase();
const PASSWORD = process.env.HUB_PASSWORD || '';
const SECRET = crypto.createHash('sha256').update('gemy-hub|' + PASSWORD).digest();

const TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp'
};

function sign(payload) {
  return crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
}

function safeEqual(a, b) {
  const ab = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  if (ab.length !== bb.length) {
    crypto.timingSafeEqual(ab, ab);
    return false;
  }
  return crypto.timingSafeEqual(ab, bb);
}

function readCookie(header, name) {
  for (const part of String(header || '').split(';')) {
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
  if (!safeEqual(token.slice(dot + 1), sign(payload))) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data && data.sub === OWNER_EMAIL && typeof data.exp === 'number' && data.exp > Date.now();
  } catch (e) {
    return false;
  }
}

module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'private, max-age=300');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');

  if (!PASSWORD || !validSession(req)) {
    res.statusCode = 401;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.end('unauthorized');
  }

  const raw = String((req.query && req.query.p) || '');
  const name = raw.split('/').pop().replace(/[^A-Za-z0-9._-]/g, '');
  if (!name || name.startsWith('.')) {
    res.statusCode = 404;
    return res.end('not found');
  }

  const file = path.join(process.cwd(), 'media', name);
  let buf;
  try {
    buf = fs.readFileSync(file);
  } catch (e) {
    res.statusCode = 404;
    return res.end('not found');
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', TYPES[path.extname(name).toLowerCase()] || 'application/octet-stream');
  res.setHeader('Content-Length', buf.length);
  return res.end(buf);
};
