export const appState = {
  user: null,
  token: null,
  tasks: []
};

export function hydrateSession() {
  const token = localStorage.getItem("token");
  const userRaw = localStorage.getItem("user");

  appState.token = token;
  appState.user = userRaw ? JSON.parse(userRaw) : null;

  return Boolean(token && appState.user);
}

export function setSession(user, token) {
  appState.user = user;
  appState.token = token;
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

export function clearSession() {
  appState.user = null;
  appState.token = null;
  appState.tasks = [];
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function requireAuth() {
  if (!hydrateSession()) {
    window.location.href = "/pages/login/index.html";
    return false;
  }
  return true;
}
