const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  getMenu: ({ category, dietary, search } = {}) => {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.set('category', category);
    if (dietary && dietary !== 'all') params.set('dietary', dietary);
    if (search) params.set('search', search);
    const qs = params.toString();
    return request(`/menu${qs ? `?${qs}` : ''}`);
  },
  getFavorites: () => request('/favorites'),
  toggleFavorite: (itemId) =>
    request('/favorites/toggle', { method: 'POST', body: JSON.stringify({ itemId }) }),
  getOrders: () => request('/orders'),
  createOrder: (payload) =>
    request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
  getReservationAvailability: (date) =>
    request(`/reservations/availability?date=${encodeURIComponent(date)}`),
  createReservation: (payload) =>
    request('/reservations', { method: 'POST', body: JSON.stringify(payload) }),
  sendContact: (payload) =>
    request('/contact', { method: 'POST', body: JSON.stringify(payload) }),
  subscribeNewsletter: (email) =>
    request('/newsletter', { method: 'POST', body: JSON.stringify({ email }) }),
};
