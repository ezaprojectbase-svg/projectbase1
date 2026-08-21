import { json, badRequest, unauthorized } from '../../_lib/http.js';
import { isAuthed } from '../../_lib/auth.js';

export async function onRequestGet(context) {
  const { env } = context;
  const { results } = await env.DB
    .prepare('SELECT id, title, excerpt, body, date FROM articles ORDER BY date DESC, created_at DESC')
    .all();
  return json(results);
}

export async function onRequestPost(context) {
  const { request, env } = context;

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

  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const date = now.slice(0, 10);

  await env.DB
    .prepare(
      'INSERT INTO articles (id, title, excerpt, body, date, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    )
    .bind(id, title.trim(), excerpt.trim(), content.trim(), date, now, now)
    .run();

  return json({ id, title, excerpt, body: content, date }, 201);
}
