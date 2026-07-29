import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

export const createVehicleSchema = z.object({
  make: z.string().min(1, { message: 'Make is required' }),
  model: z.string().min(1, { message: 'Model is required' }),
  category: z.string().min(1, { message: 'Category is required' }),
  year: z.number().int().optional(),
  price: z.number().min(0, { message: 'Price cannot be negative' }),
  quantity: z.number().int().min(0, { message: 'Quantity cannot be negative' }),
  imageUrl: z.string().optional(),
  description: z.string().optional(),
});

export const updateVehicleSchema = z.object({
  make: z.string().min(1).optional(),
  model: z.string().min(1).optional(),
  category: z.string().min(1).optional(),
  year: z.number().int().optional(),
  price: z.number().min(0, { message: 'Price and quantity cannot be negative' }).optional(),
  quantity: z.number().int().min(0, { message: 'Price and quantity cannot be negative' }).optional(),
  imageUrl: z.string().optional(),
  description: z.string().optional(),
});

export const validateCreateVehicle = (
  req: Request,
  res: Response,
  next: NextFunction
): Response | void => {
  const { make, model, category, price, quantity } = req.body;

  if (!make || !model || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({
      error: 'Make, model, category, price, and quantity are required',
    });
  }

  if (price < 0 || quantity < 0) {
    return res.status(400).json({ error: 'Price and quantity cannot be negative' });
  }

  const result = createVehicleSchema.safeParse(req.body);
  if (!result.success) {
    const firstIssue = result.error.issues[0];
    return res.status(400).json({ error: firstIssue.message });
  }

  req.body = result.data;
  next();
};

export const validateUpdateVehicle = (
  req: Request,
  res: Response,
  next: NextFunction
): Response | void => {
  const { price, quantity } = req.body;

  if (price !== undefined && Number(price) < 0) {
    return res.status(400).json({ error: 'Price and quantity cannot be negative' });
  }

  if (quantity !== undefined && Number(quantity) < 0) {
    return res.status(400).json({ error: 'Price and quantity cannot be negative' });
  }

  const result = updateVehicleSchema.safeParse(req.body);
  if (!result.success) {
    const firstIssue = result.error.issues[0];
    return res.status(400).json({ error: firstIssue.message });
  }

  next();
};
