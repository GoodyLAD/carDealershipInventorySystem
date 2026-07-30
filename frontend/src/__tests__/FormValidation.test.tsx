import { describe, it, expect } from 'vitest';
import { validateLoginForm, validateRegisterForm } from '../utils/validation';

describe('Form Validation Helper (Frontend TDD)', () => {
  describe('Login Form Validation', () => {
    it('RED TEST: returns error when email or password is empty', () => {
      const result = validateLoginForm('', '');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Email and password are required.');
    });

    it('RED TEST: returns error when email format is invalid', () => {
      const result = validateLoginForm('invalid-email-format', 'password123');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Please enter a valid email address.');
    });

    it('RED TEST: returns isValid true for valid credentials', () => {
      const result = validateLoginForm('driver@dealership.com', 'password123');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });
  });

  describe('Register Form Validation', () => {
    it('RED TEST: returns error when name is empty', () => {
      const result = validateRegisterForm('test@test.com', 'password123', '');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Full name is required.');
    });

    it('RED TEST: returns error when password is under 6 characters', () => {
      const result = validateRegisterForm('test@test.com', '12345', 'John Doe');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Password must be at least 6 characters.');
    });
  });
});
