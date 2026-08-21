import { json } from '../_lib/http.js';
import { clearSessionCookieHeader } from '../_lib/auth.js';

export async function onRequestPost(context) {
  const { request, env } = context;
  const cookie = request.headers.get('Cookie') || '';
  const match = cookie.match(/session=([^;]+)/);

  if (match) {
    await env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(match[1]).run();
  }

  return json({ ok: true }, 200, { 'Set-Cookie': clearSessionCookieHeader() });
}
