// User authentication storage
const USER_STORAGE_KEY = "user_auth";

export interface UserData {
  id: string;
  name: string;
  email: string;
  isAuthenticated: boolean;
}

export function registerUser(name: string, email: string, password: string): boolean {
  try {
    const existingUser = getUserData();
    if (existingUser?.isAuthenticated) {
      return false; // User already exists
    }

    const userId = "user_" + Date.now();
    const userData: UserData = {
      id: userId,
      name,
      email,
      isAuthenticated: true,
    };

    // Store user data and password (in a real app, password would be hashed on backend)
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
    localStorage.setItem(`${USER_STORAGE_KEY}_password`, btoa(password)); // Simple encoding
    return true;
  } catch {
    return false;
  }
}

export function loginUser(email: string, password: string): boolean {
  try {
    const userData = getUserData();
    if (!userData) return false;

    const storedPassword = localStorage.getItem(`${USER_STORAGE_KEY}_password`);
    if (!storedPassword) return false;

    const decodedPassword = atob(storedPassword);
    if (userData.email === email && decodedPassword === password) {
      // Set isAuthenticated to true
      userData.isAuthenticated = true;
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function getUserData(): UserData | null {
  try {
    const stored = localStorage.getItem(USER_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    localStorage.removeItem(USER_STORAGE_KEY);
  }
  return null;
}

export function updateUserProfile(name: string, email: string): boolean {
  try {
    const userData = getUserData();
    if (!userData) return false;

    userData.name = name;
    userData.email = email;
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
    return true;
  } catch {
    return false;
  }
}

export function updateUserPassword(currentPassword: string, newPassword: string): boolean {
  try {
    const storedPassword = localStorage.getItem(`${USER_STORAGE_KEY}_password`);
    if (!storedPassword) return false;

    const decodedPassword = atob(storedPassword);
    if (decodedPassword !== currentPassword) return false;

    localStorage.setItem(`${USER_STORAGE_KEY}_password`, btoa(newPassword));
    return true;
  } catch {
    return false;
  }
}

export function logoutUser(): void {
  const userData = getUserData();
  if (userData) {
    userData.isAuthenticated = false;
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
  }
}

export function clearUserData(): void {
  localStorage.removeItem(USER_STORAGE_KEY);
  localStorage.removeItem(`${USER_STORAGE_KEY}_password`);
}
