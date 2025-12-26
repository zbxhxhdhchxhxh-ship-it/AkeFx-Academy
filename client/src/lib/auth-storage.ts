// Simple password-based auth storage
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "123";
const ADMIN_STORAGE_KEY = "admin_auth";

export interface AdminAuth {
  isAuthenticated: boolean;
  username: string | null;
}

export function validateAdminLogin(username: string, password: string): boolean {
  return username === ADMIN_USERNAME && password === ADMIN_PASSWORD;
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
    // Invalid JSON, clear it
    localStorage.removeItem(ADMIN_STORAGE_KEY);
  }
  return { isAuthenticated: false, username: null };
}

export function clearAdminAuth() {
  localStorage.removeItem(ADMIN_STORAGE_KEY);
}

export function changeAdminPassword(oldPassword: string, newPassword: string): boolean {
  if (oldPassword !== ADMIN_PASSWORD) {
    return false;
  }
  // In a real app, you'd update this on the backend
  // For now, we'll store it locally (not recommended for production)
  localStorage.setItem("admin_password", newPassword);
  return true;
}

export function getCurrentAdminPassword(): string {
  return localStorage.getItem("admin_password") || ADMIN_PASSWORD;
}
