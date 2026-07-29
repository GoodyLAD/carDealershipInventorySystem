import { Request, Response } from 'express';
import prisma from '../prisma';

export const getVehicles = async (req: Request, res: Response): Promise<Response> => {
  try {
    const vehicles = await prisma.vehicle.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return res.status(200).json(vehicles);
  } catch (error) {
    console.error('Get vehicles error:', error);
    return res.status(500).json({ error: 'Failed to retrieve vehicles' });
  }
};

export const searchVehicles = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { make, model, category, minPrice, maxPrice, query } = req.query;

    const whereClause: any = {};

    if (make && typeof make === 'string') {
      whereClause.make = { contains: make, mode: 'insensitive' };
    }

    if (model && typeof model === 'string') {
      whereClause.model = { contains: model, mode: 'insensitive' };
    }

    if (category && typeof category === 'string' && category !== 'All') {
      whereClause.category = { equals: category, mode: 'insensitive' };
    }

    if (minPrice || maxPrice) {
      whereClause.price = {};
      if (minPrice) whereClause.price.gte = parseFloat(minPrice as string);
      if (maxPrice) whereClause.price.lte = parseFloat(maxPrice as string);
    }

    if (query && typeof query === 'string' && query.trim() !== '') {
      const q = query.trim();
      whereClause.OR = [
        { make: { contains: q, mode: 'insensitive' } },
        { model: { contains: q, mode: 'insensitive' } },
        { category: { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } },
      ];
    }

    const vehicles = await prisma.vehicle.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
    });

    return res.status(200).json(vehicles);
  } catch (error) {
    console.error('Search vehicles error:', error);
    return res.status(500).json({ error: 'Failed to search vehicles' });
  }
};

export const addVehicle = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { make, model, category, year, price, quantity, imageUrl, description } = req.body;

    if (!make || !model || !category || price === undefined || quantity === undefined) {
      return res.status(400).json({
        error: 'Make, model, category, price, and quantity are required',
      });
    }

    if (price < 0 || quantity < 0) {
      return res.status(400).json({ error: 'Price and quantity cannot be negative' });
    }

    const vehicle = await prisma.vehicle.create({
      data: {
        make,
        model,
        category,
        year: year ? parseInt(year, 10) : new Date().getFullYear(),
        price: parseFloat(price),
        quantity: parseInt(quantity, 10),
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
        description: description || '',
      },
    });

    return res.status(201).json(vehicle);
  } catch (error) {
    console.error('Add vehicle error:', error);
    return res.status(500).json({ error: 'Failed to add vehicle' });
  }
};

export const updateVehicle = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const { make, model, category, year, price, quantity, imageUrl, description } = req.body;

    const existing = await prisma.vehicle.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    const updated = await prisma.vehicle.update({
      where: { id },
      data: {
        ...(make !== undefined && { make }),
        ...(model !== undefined && { model }),
        ...(category !== undefined && { category }),
        ...(year !== undefined && { year: parseInt(year, 10) }),
        ...(price !== undefined && { price: parseFloat(price) }),
        ...(quantity !== undefined && { quantity: parseInt(quantity, 10) }),
        ...(imageUrl !== undefined && { imageUrl }),
        ...(description !== undefined && { description }),
      },
    });

    return res.status(200).json(updated);
  } catch (error) {
    console.error('Update vehicle error:', error);
    return res.status(500).json({ error: 'Failed to update vehicle' });
  }
};

export const deleteVehicle = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;

    const existing = await prisma.vehicle.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    await prisma.vehicle.delete({ where: { id } });
    return res.status(200).json({ message: 'Vehicle deleted successfully', id });
  } catch (error) {
    console.error('Delete vehicle error:', error);
    return res.status(500).json({ error: 'Failed to delete vehicle' });
  }
};

export const purchaseVehicle = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const amount = req.body.amount ? parseInt(req.body.amount, 10) : 1;

    const vehicle = await prisma.vehicle.findUnique({ where: { id } });
    if (!vehicle) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    if (vehicle.quantity < amount) {
      return res.status(400).json({
        error: 'Vehicle is out of stock or requested quantity exceeds available stock',
        availableQuantity: vehicle.quantity,
      });
    }

    const updated = await prisma.vehicle.update({
      where: { id },
      data: { quantity: vehicle.quantity - amount },
    });

    return res.status(200).json({
      message: 'Vehicle purchased successfully',
      vehicle: updated,
    });
  } catch (error) {
    console.error('Purchase vehicle error:', error);
    return res.status(500).json({ error: 'Failed to purchase vehicle' });
  }
};

export const restockVehicle = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const amount = req.body.amount ? parseInt(req.body.amount, 10) : 5;

    if (amount <= 0) {
      return res.status(400).json({ error: 'Restock amount must be greater than zero' });
    }

    const vehicle = await prisma.vehicle.findUnique({ where: { id } });
    if (!vehicle) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    const updated = await prisma.vehicle.update({
      where: { id },
      data: { quantity: vehicle.quantity + amount },
    });

    return res.status(200).json({
      message: 'Vehicle restocked successfully',
      vehicle: updated,
    });
  } catch (error) {
    console.error('Restock vehicle error:', error);
    return res.status(500).json({ error: 'Failed to restock vehicle' });
  }
};
