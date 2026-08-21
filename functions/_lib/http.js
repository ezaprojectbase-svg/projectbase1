export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...extraHeaders },
  });
}

export function unauthorized(message = 'Tidak diizinkan. Silakan login sebagai admin.') {
  return json({ error: message }, 401);
}

export function badRequest(message = 'Permintaan tidak valid.') {
  return json({ error: message }, 400);
}

export function notFound(message = 'Data tidak ditemukan.') {
  return json({ error: message }, 404);
}
