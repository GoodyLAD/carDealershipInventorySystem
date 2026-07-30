export interface ValidationResult {
  isValid: boolean;
  error: string | null;
}

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateLoginForm = (email: string, password: string): ValidationResult => {
  if (!email || !password || email.trim() === '' || password.trim() === '') {
    return { isValid: false, error: 'Email and password are required.' };
  }

  if (!isValidEmail(email)) {
    return { isValid: false, error: 'Please enter a valid email address.' };
  }

  return { isValid: true, error: null };
};

export const validateRegisterForm = (
  email: string,
  password: string,
  name: string
): ValidationResult => {
  if (!name || name.trim() === '') {
    return { isValid: false, error: 'Full name is required.' };
  }

  const loginCheck = validateLoginForm(email, password);
  if (!loginCheck.isValid) {
    return loginCheck;
  }

  if (password.length < 6) {
    return { isValid: false, error: 'Password must be at least 6 characters.' };
  }

  return { isValid: true, error: null };
};
