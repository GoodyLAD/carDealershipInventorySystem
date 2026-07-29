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

export interface VehicleSearchParams {
  make?: string;
  model?: string;
  category?: string;
  minPrice?: string | number;
  maxPrice?: string | number;
  query?: string;
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

export class OutOfStockError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OutOfStockError';
  }
}

export class InvalidAmountError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidAmountError';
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

export const searchVehiclesQuery = async (params: VehicleSearchParams) => {
  const { make, model, category, minPrice, maxPrice, query } = params;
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

  return await prisma.vehicle.findMany({
    where: whereClause,
    orderBy: { createdAt: 'desc' },
  });
};

export const updateVehicleDetails = async (id: string, data: Partial<CreateVehicleDTO>) => {
  const existing = await prisma.vehicle.findUnique({ where: { id } });
  if (!existing) {
    throw new NotFoundError('Vehicle not found');
  }

  return await prisma.vehicle.update({
    where: { id },
    data: {
      ...(data.make !== undefined && { make: data.make }),
      ...(data.model !== undefined && { model: data.model }),
      ...(data.category !== undefined && { category: data.category }),
      ...(data.year !== undefined && { year: Number(data.year) }),
      ...(data.price !== undefined && { price: Number(data.price) }),
      ...(data.quantity !== undefined && { quantity: Number(data.quantity) }),
      ...(data.imageUrl !== undefined && { imageUrl: data.imageUrl }),
      ...(data.description !== undefined && { description: data.description }),
    },
  });
};

export const removeVehicle = async (id: string) => {
  const existing = await prisma.vehicle.findUnique({ where: { id } });
  if (!existing) {
    throw new NotFoundError('Vehicle not found');
  }

  await prisma.vehicle.delete({ where: { id } });
  return id;
};

export const processVehiclePurchase = async (id: string, amount: number = 1) => {
  const vehicle = await prisma.vehicle.findUnique({ where: { id } });
  if (!vehicle) {
    throw new NotFoundError('Vehicle not found');
  }

  if (vehicle.quantity < amount) {
    throw new OutOfStockError(
      'Vehicle is out of stock or requested quantity exceeds available stock'
    );
  }

  return await prisma.vehicle.update({
    where: { id },
    data: { quantity: vehicle.quantity - amount },
  });
};

export const processVehicleRestock = async (id: string, amount: number = 5) => {
  if (amount <= 0) {
    throw new InvalidAmountError('Restock amount must be greater than zero');
  }

  const vehicle = await prisma.vehicle.findUnique({ where: { id } });
  if (!vehicle) {
    throw new NotFoundError('Vehicle not found');
  }

  return await prisma.vehicle.update({
    where: { id },
    data: { quantity: vehicle.quantity + amount },
  });
};
