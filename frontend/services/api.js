const API_BASE_URL = "http://localhost:3333/api";
const REQUEST_TIMEOUT_MS = 15000;

function buildUrl(path) {
  return `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function clearSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

function redirectToLogin() {
  clearSession();
  const loginPath = "/pages/login/index.html";
  if (!window.location.pathname.endsWith(loginPath)) {
    window.location.href = loginPath;
  }
}

async function parseResponse(response) {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return response.json();
  }
  return null;
}

export async function api(path, options = {}) {
  const token = localStorage.getItem("token");
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(buildUrl(path), {
      ...options,
      headers,
      signal: controller.signal
    });

    const payload = await parseResponse(response);

    if (response.status === 401) {
      redirectToLogin();
      const error = new Error(payload?.error?.message || "Sessao expirada");
      error.code = payload?.error?.code || "UNAUTHORIZED";
      throw error;
    }

    if (!response.ok) {
      const error = new Error(payload?.error?.message || "Erro ao processar requisicao");
      error.code = payload?.error?.code || "INTERNAL_ERROR";
      error.status = response.status;
      throw error;
    }

    return payload;
  } catch (error) {
    if (error.name === "AbortError") {
      const timeoutError = new Error("Tempo limite da requisicao excedido");
      timeoutError.code = "TIMEOUT";
      throw timeoutError;
    }

    if (error instanceof TypeError) {
      const networkError = new Error("Falha de conexao com o servidor");
      networkError.code = "NETWORK_ERROR";
      throw networkError;
    }

    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export const authApi = {
  register(body) {
    return api("/auth/register", { method: "POST", body: JSON.stringify(body) });
  },
  login(body) {
    return api("/auth/login", { method: "POST", body: JSON.stringify(body) });
  },
  me() {
    return api("/auth/me");
  }
};

export const tasksApi = {
  list(status) {
    const query = status ? `?status=${encodeURIComponent(status)}` : "";
    return api(`/tasks${query}`);
  },
  getById(id) {
    return api(`/tasks/${id}`);
  },
  create(body) {
    return api("/tasks", { method: "POST", body: JSON.stringify(body) });
  },
  update(id, body) {
    return api(`/tasks/${id}`, { method: "PUT", body: JSON.stringify(body) });
  },
  updateStatus(id, status) {
    return api(`/tasks/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
  },
  delete(id) {
    return api(`/tasks/${id}`, { method: "DELETE" });
  }
};
