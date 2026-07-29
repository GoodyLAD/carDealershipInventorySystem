import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email({ message: 'Invalid email format' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
  name: z.string().min(1, { message: 'Name is required' }),
  role: z.enum(['USER', 'ADMIN']).optional(),
});

export const loginSchema = z.object({
  email: z.string().email({ message: 'Invalid email format' }),
  password: z.string().min(1, { message: 'Password is required' }),
});

export const validateRegister = (req: Request, res: Response, next: NextFunction): Response | void => {
  if (!req.body.email || !req.body.password || !req.body.name) {
    return res.status(400).json({ error: 'Email, password, and name are required' });
  }

  const result = registerSchema.safeParse(req.body);
  if (!result.success) {
    const firstIssue = result.error.issues[0];
    return res.status(400).json({ error: firstIssue.message });
  }

  req.body = result.data;
  next();
};

export const validateLogin = (req: Request, res: Response, next: NextFunction): Response | void => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    const firstIssue = result.error.issues[0];
    return res.status(400).json({ error: firstIssue.message });
  }

  req.body = result.data;
  next();
};
