// Simple password-based auth storage
const DEFAULT_USERNAME = "admin";
const DEFAULT_PASSWORD = "123";
const ADMIN_STORAGE_KEY = "admin_auth";
const ADMIN_USERNAME_KEY = "admin_username";
const ADMIN_PASSWORD_KEY = "admin_password";

export interface AdminAuth {
  isAuthenticated: boolean;
  username: string | null;
}

export function getStoredAdminUsername(): string {
  return localStorage.getItem(ADMIN_USERNAME_KEY) || DEFAULT_USERNAME;
}

export function getStoredAdminPassword(): string {
  return localStorage.getItem(ADMIN_PASSWORD_KEY) || DEFAULT_PASSWORD;
}

export function validateAdminLogin(username: string, password: string): boolean {
  const storedUsername = getStoredAdminUsername();
  const storedPassword = getStoredAdminPassword();
  return username === storedUsername && password === storedPassword;
}

export function setAdminAuth(username: string) {
  localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify({ username, authenticated: true }));
}

export function getAdminAuth(): AdminAuth {
  try {
    const stored = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { isAuthenticated: !!parsed.authenticated, username: parsed.username || null };
    }
  } catch {
    localStorage.removeItem(ADMIN_STORAGE_KEY);
  }
  return { isAuthenticated: false, username: null };
}

export function clearAdminAuth() {
  localStorage.removeItem(ADMIN_STORAGE_KEY);
}

export function changeAdminPassword(oldPassword: string, newPassword: string): boolean {
  const current = getStoredAdminPassword();
  if (oldPassword !== current) {
    return false;
  }
  localStorage.setItem(ADMIN_PASSWORD_KEY, newPassword);
  return true;
}

export function changeAdminUsername(oldPassword: string, newUsername: string): boolean {
  const current = getStoredAdminPassword();
  if (oldPassword !== current) {
    return false;
  }
  localStorage.setItem(ADMIN_USERNAME_KEY, newUsername);
  // Update the stored auth with new username
  const auth = getAdminAuth();
  if (auth.isAuthenticated) {
    setAdminAuth(newUsername);
  }
  return true;
}

export function getCurrentAdminPassword(): string {
  return getStoredAdminPassword();
}
