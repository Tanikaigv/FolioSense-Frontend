import api from '../api/client';

export async function getCurrentSession() {
  const token = localStorage.getItem('folio_token');
  if (!token) return null;

  try {
    const result = await api('/api/auth/me');
    // Ignore a response for a session that was changed or logged out meanwhile.
    if (localStorage.getItem('folio_token') !== token) return null;
    return result.user;
  } catch (error) {
    if (error.status === 401) {
      if (localStorage.getItem('folio_token') === token) localStorage.removeItem('folio_token');
      return null;
    }
    throw error;
  }
}

export function dashboardPath(user) {
  return user.role === 'admin' ? '/admin-dashboard' : '/dashboard';
}
