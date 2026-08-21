import { json } from '../_lib/http.js';
import { isAuthed } from '../_lib/auth.js';

export async function onRequestGet(context) {
  const { request, env } = context;
  const admin = await isAuthed(request, env);
  return json({ isAdmin: admin });
}
