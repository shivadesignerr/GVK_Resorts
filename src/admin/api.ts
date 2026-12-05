let csrfTokenMemory = '';
let onUnauthorizedCallback: (() => void) | null = null;

export function setAdminCsrfToken(token: string) {
  csrfTokenMemory = token || '';
}

export function setOnUnauthorizedHandler(handler: () => void) {
  onUnauthorizedCallback = handler;
}

export async function adminFetch<T = any>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const method = (options.method || 'GET').toUpperCase();
  const headers: Record<string, string> = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers as Record<string, string>),
  };

  if (method !== 'GET' && method !== 'HEAD' && csrfTokenMemory) {
    headers['X-CSRF-Token'] = csrfTokenMemory;
  }

  const res = await fetch(path, {
    ...options,
    credentials: 'include',
    headers,
  });

  const data = await res.json().catch(() => ({ ok: false, error: 'Unexpected server response.' }));

  if (res.status === 401) {
    csrfTokenMemory = '';
    if (onUnauthorizedCallback && !path.includes('/auth/login')) {
      onUnauthorizedCallback();
    }
  }

  if (!res.ok || data.ok === false) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }

  return data as T;
}

export function formatINR(amount: number): string {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

export function formatDateTimeIST(iso: string): string {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function formatShortDate(dateKey: string): string {
  if (!dateKey || !/^\d{4}-\d{2}-\d{2}/.test(dateKey)) return dateKey || '—';
  const [y, m, d] = dateKey.slice(0, 10).split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${String(d).padStart(2, '0')} ${months[m - 1]} ${y}`;
}
