async function api(path, options = {}) {
  const token = localStorage.getItem('folio_token');
  const r = await fetch(path, {
    ...options,
    headers: {
      ...(options.body
        ? {
            'Content-Type': 'application/json',
          }
        : {}),
      ...(token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {}),
      ...options.headers,
    },
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(data.message || 'Something went wrong');
    e.status = r.status;
    throw e;
  }
  return data;
}

export default api;
