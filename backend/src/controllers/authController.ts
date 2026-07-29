import { Request, Response } from 'express';
import { registerUser, loginUser, ConflictError, AuthenticationError } from '../services/authService';

export const register = async (req: Request, res: Response): Promise<Response> => {
  try {
    const result = await registerUser(req.body);
    return res.status(201).json({
      message: 'User registered successfully',
      token: result.token,
      user: result.user,
    });
  } catch (error: any) {
    if (error instanceof ConflictError) {
      return res.status(409).json({ error: error.message });
    }
    console.error('Register error:', error);
    return res.status(500).json({ error: 'Internal server error during registration' });
  }
};

export const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    const result = await loginUser(req.body);
    return res.status(200).json({
      message: 'Login successful',
      token: result.token,
      user: result.user,
    });
  } catch (error: any) {
    if (error instanceof AuthenticationError) {
      return res.status(401).json({ error: error.message });
    }
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Internal server error during login' });
  }
};
