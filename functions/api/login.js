import { json, badRequest } from '../_lib/http.js';
import { sessionCookieHeader } from '../_lib/auth.js';

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 hari

export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch {
    return badRequest('Body harus JSON.');
  }

  const password = body?.password;
  if (!password) return badRequest('Password wajib diisi.');

  if (!env.ADMIN_PASSWORD) {
    return json({ error: 'ADMIN_PASSWORD belum di-set di environment.' }, 500);
  }

  if (password !== env.ADMIN_PASSWORD) {
    return json({ error: 'Password salah.' }, 401);
  }

  const token = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000).toISOString();

  await env.DB.prepare('INSERT INTO sessions (token, expires_at) VALUES (?, ?)')
    .bind(token, expiresAt)
    .run();

  return json(
    { ok: true },
    200,
    { 'Set-Cookie': sessionCookieHeader(token, SESSION_MAX_AGE_SECONDS) }
  );
}
