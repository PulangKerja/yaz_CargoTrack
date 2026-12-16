const API_BASE = '/api/v1';

export function getStoredToken() {
  return localStorage.getItem('cargotrack_token');
}

export function setStoredToken(token) {
  if (token) localStorage.setItem('cargotrack_token', token);
  else localStorage.removeItem('cargotrack_token');
}

export async function apiFetch(path, options = {}) {
  const token = getStoredToken();
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: 'include',
    body: isFormData
      ? options.body
      : options.body && typeof options.body !== 'string'
      ? JSON.stringify(options.body)
      : options.body,
  });

  if (res.status === 204) return null;

  const contentType = res.headers.get('content-type') || '';
  if (!res.ok) {
    let errMsg = `Permintaan gagal (${res.status})`;
    let errCode = 'HTTP_ERROR';
    if (contentType.includes('application/json')) {
      const errBody = await res.json().catch(() => null);
      if (errBody?.error?.message) errMsg = errBody.error.message;
      if (errBody?.error?.code) errCode = errBody.error.code;
    }
    const err = new Error(errMsg);
    err.status = res.status;
    err.code = errCode;
    throw err;
  }

  if (contentType.includes('application/json')) {
    return res.json();
  }
  return res.text();
}

export async function downloadFile(path, filename) {
  const token = getStoredToken();
  const res = await fetch(`${API_BASE}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Gagal mengunduh berkas.');
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function formatIDR(amount) {
  const num = Number(amount || 0);
  return 'Rp ' + new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(num);
}

export function formatCurrency(amount, currency = 'USD') {
  const num = Number(amount || 0);
  if (currency === 'IDR') return formatIDR(num);
  return `${currency} ${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(num)}`;
}

export function formatDateID(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatDateTimeID(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getInitials(name = 'CT') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0].toUpperCase())
    .join('');
}
