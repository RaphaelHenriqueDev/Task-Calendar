import { authApi } from "../services/api.js";
import { setSession } from "./app-state.js";
import { bindThemeToggle } from "./theme.js";
import { showToast } from "./ui.js";

const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");
const loginPanel = document.querySelector("#login-panel");
const registerPanel = document.querySelector("#register-panel");
const showRegisterButton = document.querySelector("#show-register");
const showLoginButton = document.querySelector("#show-login");
const loginAlert = document.querySelector("#login-alert");
const registerAlert = document.querySelector("#register-alert");

bindThemeToggle(document.querySelector("#theme-toggle-login"));

function showPanel(panel) {
  loginPanel.hidden = panel !== "login";
  registerPanel.hidden = panel !== "register";
  loginAlert.hidden = true;
  registerAlert.hidden = true;
  loginAlert.textContent = "";
  registerAlert.textContent = "";
}

function setFieldError(fieldName, message, formType) {
  const field = document.querySelector(`#${formType}-${fieldName}`);
  const error = document.querySelector(`#${formType}-${fieldName}-error`);
  if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
  if (error) error.textContent = message || "";
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateLoginForm(formData) {
  let valid = true;
  const email = formData.get("email").trim();
  const password = formData.get("password");

  if (!validateEmail(email)) {
    setFieldError("email", "Informe um email válido", "login");
    valid = false;
  } else {
    setFieldError("email", "", "login");
  }

  if (!password || password.length < 8) {
    setFieldError("password", "Senha deve ter ao menos 8 caracteres", "login");
    valid = false;
  } else {
    setFieldError("password", "", "login");
  }

  return valid ? { email, password } : null;
}

function validateRegisterForm(formData) {
  let valid = true;
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const password = formData.get("password");

  if (!name || name.length < 2) {
    setFieldError("name", "Nome deve ter ao menos 2 caracteres", "register");
    valid = false;
  } else {
    setFieldError("name", "", "register");
  }

  if (!validateEmail(email)) {
    setFieldError("email", "Informe um email válido", "register");
    valid = false;
  } else {
    setFieldError("email", "", "register");
  }

  if (!password || password.length < 8) {
    setFieldError("password", "Senha deve ter ao menos 8 caracteres", "register");
    valid = false;
  } else {
    setFieldError("password", "", "register");
  }

  return valid ? { name, email, password } : null;
}

async function handleLogin(event) {
  event.preventDefault();
  const submitButton = loginForm.querySelector('button[type="submit"]');
  const formData = new FormData(loginForm);
  const payload = validateLoginForm(formData);

  if (!payload) return;

  submitButton.disabled = true;
  loginAlert.hidden = true;

  try {
    const response = await authApi.login(payload);
    setSession(response.data.user, response.data.token);
    showToast("Login realizado com sucesso", "success");
    window.location.href = "/pages/home/index.html";
  } catch (error) {
    loginAlert.hidden = false;
    loginAlert.textContent = error.message;
  } finally {
    submitButton.disabled = false;
  }
}

async function handleRegister(event) {
  event.preventDefault();
  const submitButton = registerForm.querySelector('button[type="submit"]');
  const formData = new FormData(registerForm);
  const payload = validateRegisterForm(formData);

  if (!payload) return;

  submitButton.disabled = true;
  registerAlert.hidden = true;

  try {
    const response = await authApi.register(payload);
    setSession(response.data.user, response.data.token);
    showToast("Conta criada com sucesso", "success");
    window.location.href = "/pages/home/index.html";
  } catch (error) {
    registerAlert.hidden = false;
    registerAlert.textContent = error.message;
  } finally {
    submitButton.disabled = false;
  }
}

showRegisterButton?.addEventListener("click", () => showPanel("register"));
showLoginButton?.addEventListener("click", () => showPanel("login"));
loginForm?.addEventListener("submit", handleLogin);
registerForm?.addEventListener("submit", handleRegister);

if (localStorage.getItem("token")) {
  window.location.href = "/pages/home/index.html";
}
