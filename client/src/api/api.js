// All calls to the Express backend go through here.

const SESSION_KEY = 'portfolio.session';

// The signed-in session ({ token, user }) is kept in localStorage so a page
// refresh doesn't sign you out.
export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
  } catch {
    return null;
  }
}

export function saveSession(session) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Storage blocked (private window): the session just won't survive a refresh.
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}

// fetch() wrapper: sends JSON, attaches the JWT, and throws the server's
// error message when the response isn't OK.
async function request(path, { method = 'GET', body } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const session = getSession();
  if (session?.token) headers.Authorization = `Bearer ${session.token}`;

  const response = await fetch(path, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    credentials: 'include',
  });

  const data = await response.json().catch(() => ({}));
  if (response.status === 401 && session?.token && !path.startsWith('/auth')) {
    // Token expired or invalid: sign out everywhere in the app.
    clearSession();
    window.dispatchEvent(new Event('portfolio:signedout'));
    throw new Error('Your session expired. Please sign in again.');
  }
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

// Auth
export const signin = (email, password) =>
  request('/auth/signin', { method: 'POST', body: { email, password } });
export const signup = (name, email, password) =>
  request('/api/users', { method: 'POST', body: { name, email, password } });
export const signout = () => request('/auth/signout');

// CRUD for any collection: 'projects', 'qualifications', 'contacts'
export const listItems = (resource) => request(`/api/${resource}`);
export const createItem = (resource, item) =>
  request(`/api/${resource}`, { method: 'POST', body: item });
export const updateItem = (resource, id, item) =>
  request(`/api/${resource}/${id}`, { method: 'PUT', body: item });
export const deleteItem = (resource, id) =>
  request(`/api/${resource}/${id}`, { method: 'DELETE' });
