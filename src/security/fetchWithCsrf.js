// Minimal fetch wrapper that includes CSRF token from cookie and secure defaults
// Use this for client-side API requests that require CSRF protection.

function getCookie(name) {
  const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : null;
}

export async function fetchWithCsrf(url, options = {}) {
  const csrfToken = getCookie('XSRF-TOKEN') || getCookie('csrfToken') || '';
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  };

  const headers = Object.assign({}, defaultHeaders, options.headers || {});
  if (csrfToken) headers['X-CSRF-Token'] = csrfToken;

  const opts = Object.assign(
    {
      method: 'GET',
      credentials: 'include', // send cookies for SameSite support
      headers,
    },
    options
  );

  const res = await fetch(url, opts);
  // Basic response handling
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    const error = new Error(`Request failed: ${res.status} ${res.statusText}`);
    error.status = res.status;
    error.body = errText;
    throw error;
  }
  return res.json().catch(() => null);
}
