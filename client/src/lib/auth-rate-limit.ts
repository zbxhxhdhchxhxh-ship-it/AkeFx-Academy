// Rate limiting for admin login attempts
const FAILED_ATTEMPTS_KEY = "admin_failed_attempts";
const LAST_FAILED_TIME_KEY = "admin_last_failed_time";
const LOCKOUT_TIMES = [1, 5, 20]; // minutes for each attempt

export interface LockoutInfo {
  isLocked: boolean;
  remainingTime: number; // in seconds
  attemptCount: number;
}

export function getFailedAttempts(): number {
  const stored = localStorage.getItem(FAILED_ATTEMPTS_KEY);
  return stored ? parseInt(stored, 10) : 0;
}

export function getLastFailedTime(): number {
  const stored = localStorage.getItem(LAST_FAILED_TIME_KEY);
  return stored ? parseInt(stored, 10) : 0;
}

export function incrementFailedAttempts(): void {
  const current = getFailedAttempts();
  localStorage.setItem(FAILED_ATTEMPTS_KEY, String(current + 1));
  localStorage.setItem(LAST_FAILED_TIME_KEY, String(Date.now()));
}

export function resetFailedAttempts(): void {
  localStorage.removeItem(FAILED_ATTEMPTS_KEY);
  localStorage.removeItem(LAST_FAILED_TIME_KEY);
}

export function getLockoutInfo(): LockoutInfo {
  const attempts = getFailedAttempts();
  const lastFailedTime = getLastFailedTime();
  
  if (attempts === 0) {
    return { isLocked: false, remainingTime: 0, attemptCount: 0 };
  }

  // Only lock after 3 failed attempts
  if (attempts < 3) {
    return { isLocked: false, remainingTime: 0, attemptCount: attempts };
  }

  // Lock period starts after 3rd failed attempt
  const lockoutIndex = Math.min(attempts - 3, LOCKOUT_TIMES.length - 1);
  const lockoutMinutes = LOCKOUT_TIMES[lockoutIndex];
  const lockoutMs = lockoutMinutes * 60 * 1000;
  const lockoutEndTime = lastFailedTime + lockoutMs;
  const now = Date.now();

  if (now < lockoutEndTime) {
    return {
      isLocked: true,
      remainingTime: Math.ceil((lockoutEndTime - now) / 1000),
      attemptCount: attempts,
    };
  }

  // Lockout expired, reset attempts
  resetFailedAttempts();
  return { isLocked: false, remainingTime: 0, attemptCount: attempts };
}

export function getLockoutDuration(attemptCount: number): number {
  if (attemptCount === 0) return 0;
  const lockoutIndex = Math.min(attemptCount - 1, LOCKOUT_TIMES.length - 1);
  return LOCKOUT_TIMES[lockoutIndex];
}
