function getCookie(request, name) {
  const cookie = request.headers.get('Cookie') || '';
  const match = cookie.match(new RegExp('(?:^|; )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[1]) : null;
}

export async function isAuthed(request, env) {
  const token = getCookie(request, 'session');
  if (!token) return false;
  const row = await env.DB
    .prepare('SELECT expires_at FROM sessions WHERE token = ?')
    .bind(token)
    .first();
  if (!row) return false;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    // sesi kedaluwarsa, bersihkan
    await env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run();
    return false;
  }
  return true;
}

export function sessionCookieHeader(token, maxAgeSeconds) {
  return `session=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${maxAgeSeconds}`;
}

export function clearSessionCookieHeader() {
  return `session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`;
}
