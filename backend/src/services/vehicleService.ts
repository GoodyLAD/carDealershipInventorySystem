import prisma from '../prisma';

export interface CreateVehicleDTO {
  make: string;
  model: string;
  category: string;
  year?: number;
  price: number;
  quantity: number;
  imageUrl?: string;
  description?: string;
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

export const createVehicle = async (data: CreateVehicleDTO) => {
  return await prisma.vehicle.create({
    data: {
      make: data.make,
      model: data.model,
      category: data.category,
      year: data.year ? Number(data.year) : new Date().getFullYear(),
      price: Number(data.price),
      quantity: Number(data.quantity),
      imageUrl:
        data.imageUrl ||
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
      description: data.description || '',
    },
  });
};

export const getAllVehicles = async () => {
  return await prisma.vehicle.findMany({
    orderBy: { createdAt: 'desc' },
  });
};
