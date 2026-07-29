import { Request, Response } from 'express';
import prisma from '../prisma';
import { createVehicle, getAllVehicles, searchVehiclesQuery } from '../services/vehicleService';

export const getVehicles = async (req: Request, res: Response): Promise<Response> => {
  try {
    const vehicles = await getAllVehicles();
    return res.status(200).json(vehicles);
  } catch (error) {
    console.error('Get vehicles error:', error);
    return res.status(500).json({ error: 'Failed to retrieve vehicles' });
  }
};

export const searchVehicles = async (req: Request, res: Response): Promise<Response> => {
  try {
    const vehicles = await searchVehiclesQuery(req.query as any);
    return res.status(200).json(vehicles);
  } catch (error) {
    console.error('Search vehicles error:', error);
    return res.status(500).json({ error: 'Failed to search vehicles' });
  }
};

export const addVehicle = async (req: Request, res: Response): Promise<Response> => {
  try {
    const vehicle = await createVehicle(req.body);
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
