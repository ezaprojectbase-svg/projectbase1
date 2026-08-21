import { json, badRequest, unauthorized, notFound } from '../../_lib/http.js';
import { isAuthed } from '../../_lib/auth.js';

export async function onRequestGet(context) {
  const { env, params } = context;
  const row = await env.DB
    .prepare('SELECT id, title, excerpt, body, date FROM articles WHERE id = ?')
    .bind(params.id)
    .first();
  if (!row) return notFound('Tulisan tidak ditemukan.');
  return json(row);
}

export async function onRequestPut(context) {
  const { request, env, params } = context;
  if (!(await isAuthed(request, env))) return unauthorized();

  let body;
  try {
    body = await request.json();
  } catch {
    return badRequest('Body harus JSON.');
  }

  const { title, excerpt, body: content } = body || {};
  if (!title?.trim() || !excerpt?.trim() || !content?.trim()) {
    return badRequest('Judul, ringkasan, dan isi tulisan wajib diisi.');
  }

  const existing = await env.DB.prepare('SELECT id FROM articles WHERE id = ?').bind(params.id).first();
  if (!existing) return notFound('Tulisan tidak ditemukan.');

  const now = new Date().toISOString();
  await env.DB
    .prepare('UPDATE articles SET title = ?, excerpt = ?, body = ?, updated_at = ? WHERE id = ?')
    .bind(title.trim(), excerpt.trim(), content.trim(), now, params.id)
    .run();

  return json({ ok: true });
}

export async function onRequestDelete(context) {
  const { request, env, params } = context;
  if (!(await isAuthed(request, env))) return unauthorized();

  const existing = await env.DB.prepare('SELECT id FROM articles WHERE id = ?').bind(params.id).first();
  if (!existing) return notFound('Tulisan tidak ditemukan.');

  await env.DB.prepare('DELETE FROM articles WHERE id = ?').bind(params.id).run();
  return json({ ok: true });
}
