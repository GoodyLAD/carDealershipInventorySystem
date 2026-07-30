import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

// Real Prisma Client instance targeting PostgreSQL (Supabase)
const realPrisma = new PrismaClient();

// In-Memory Database Fallback for Test, Offline, or Unconfigured DB environments
class InMemoryDatabase {
  users: any[] = [];
  vehicles: any[] = [];

  constructor() {
    this.seedInitialData();
  }

  private seedInitialData() {
    const adminPasswordHash = bcrypt.hashSync('AdminSecret123!', 10);
    const buyerPasswordHash = bcrypt.hashSync('UserSecret123!', 10);

    this.users = [
      {
        id: 'user-admin-1',
        email: 'admin@dealership.com',
        passwordHash: adminPasswordHash,
        name: 'Executive Admin',
        role: 'ADMIN',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'user-buyer-1',
        email: 'buyer@dealership.com',
        passwordHash: buyerPasswordHash,
        name: 'Alex Buyer',
        role: 'USER',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    this.vehicles = [
      {
        id: 'v-1',
        make: 'Tesla',
        model: 'Model S Plaid',
        category: 'Electric',
        year: 2024,
        price: 89990,
        quantity: 5,
        imageUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
        description: 'Tri-Motor All-Wheel Drive, 1,020 hp, 0-60 mph in 1.99s, futuristic luxury electric sedan.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'v-2',
        make: 'Porsche',
        model: '911 GT3 RS',
        category: 'Sports',
        year: 2023,
        price: 241300,
        quantity: 2,
        imageUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800',
        description: 'Naturally aspirated 4.0L flat-6 engine, active aerodynamics, track-focused supercar.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'v-3',
        make: 'BMW',
        model: 'M5 Competition',
        category: 'Sedan',
        year: 2024,
        price: 109900,
        quantity: 4,
        imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
        description: 'TwinPower Turbo V8 delivering 617 horsepower with M xDrive precision.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'v-4',
        make: 'Rivian',
        model: 'R1T Adventure',
        category: 'Truck',
        year: 2024,
        price: 79000,
        quantity: 3,
        imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
        description: 'Quad-Motor AWD electric adventure truck built for extreme off-road capability.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'v-5',
        make: 'Mercedes-Benz',
        model: 'G 63 AMG',
        category: 'SUV',
        year: 2024,
        price: 179000,
        quantity: 1,
        imageUrl: 'https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?auto=format&fit=crop&q=80&w=800',
        description: 'Handcrafted AMG 4.0L V8 biturbo engine with unmistakable off-road presence.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'v-6',
        make: 'Audi',
        model: 'RS e-tron GT',
        category: 'Electric',
        year: 2024,
        price: 147100,
        quantity: 0,
        imageUrl: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800',
        description: 'Pure electric grand tourer with boost mode generating 637 hp.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
  }

  user = {
    findUnique: async ({ where }: { where: { email?: string; id?: string } }) => {
      if (where.email) {
        return this.users.find((u) => u.email.toLowerCase() === where.email?.toLowerCase()) || null;
      }
      if (where.id) {
        return this.users.find((u) => u.id === where.id) || null;
      }
      return null;
    },
    create: async ({ data }: { data: any }) => {
      const newUser = {
        id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.users.push(newUser);
      return newUser;
    },
    deleteMany: async () => {
      this.users = [];
      return { count: 0 };
    },
  };

  vehicle = {
    findMany: async (args?: any) => {
      let result = [...this.vehicles];
      if (args?.where) {
        const { make, model, category, price, OR } = args.where;
        if (make?.contains) {
          result = result.filter((v) =>
            v.make.toLowerCase().includes(make.contains.toLowerCase())
          );
        }
        if (model?.contains) {
          result = result.filter((v) =>
            v.model.toLowerCase().includes(model.contains.toLowerCase())
          );
        }
        if (category?.equals) {
          result = result.filter(
            (v) => v.category.toLowerCase() === category.equals.toLowerCase()
          );
        }
        if (price?.gte) {
          result = result.filter((v) => v.price >= price.gte);
        }
        if (price?.lte) {
          result = result.filter((v) => v.price <= price.lte);
        }
        if (OR && Array.isArray(OR)) {
          result = result.filter((v) =>
            OR.some((cond: any) => {
              if (cond.make?.contains)
                return v.make.toLowerCase().includes(cond.make.contains.toLowerCase());
              if (cond.model?.contains)
                return v.model.toLowerCase().includes(cond.model.contains.toLowerCase());
              if (cond.category?.contains)
                return v.category.toLowerCase().includes(cond.category.contains.toLowerCase());
              if (cond.description?.contains)
                return (v.description || '').toLowerCase().includes(cond.description.contains.toLowerCase());
              return false;
            })
          );
        }
      }
      return result;
    },
    findUnique: async ({ where }: { where: { id: string } }) => {
      return this.vehicles.find((v) => v.id === where.id) || null;
    },
    create: async ({ data }: { data: any }) => {
      const newVeh = {
        id: `v-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.vehicles.push(newVeh);
      return newVeh;
    },
    update: async ({ where, data }: { where: { id: string }; data: any }) => {
      const index = this.vehicles.findIndex((v) => v.id === where.id);
      if (index === -1) throw new Error('Vehicle not found');
      this.vehicles[index] = {
        ...this.vehicles[index],
        ...data,
        updatedAt: new Date(),
      };
      return this.vehicles[index];
    },
    delete: async ({ where }: { where: { id: string } }) => {
      const index = this.vehicles.findIndex((v) => v.id === where.id);
      if (index === -1) throw new Error('Vehicle not found');
      const deleted = this.vehicles[index];
      this.vehicles.splice(index, 1);
      return deleted;
    },
  };

  $disconnect = async () => {};
}

const memoryDb = new InMemoryDatabase();

let isFallbackLogged = false;

// Create proxy for model calls wrapping async methods with DB connection fallback
function wrapModelWithFallback(modelName: 'user' | 'vehicle') {
  const realModel = (realPrisma as any)[modelName];
  const memoryModel = (memoryDb as any)[modelName];

  return new Proxy(realModel, {
    get(target, prop, receiver) {
      const origMethod = target[prop];
      if (typeof origMethod === 'function') {
        return async (...args: any[]) => {
          // Force in-memory mode if NODE_ENV is test or process.env.FORCE_MEMORY_DB is set
          if (process.env.NODE_ENV === 'test' || process.env.FORCE_MEMORY_DB === 'true') {
            return memoryModel[prop](...args);
          }

          try {
            return await origMethod.apply(target, args);
          } catch (err: any) {
            // Check for Prisma connection initialization failure or unreachable DB
            if (
              err.name === 'PrismaClientInitializationError' ||
              err.code === 'P1001' ||
              err.message?.includes("Can't reach database server")
            ) {
              if (!isFallbackLogged) {
                console.warn(
                  `⚠️ [Database Connection Notice]: Hosted PostgreSQL database is not connected at DATABASE_URL.`
                );
                console.warn(
                  `💡 Automatically operating in hybrid In-Memory database mode. To connect to your Supabase PostgreSQL instance, set a valid DATABASE_URL in backend/.env.`
                );
                isFallbackLogged = true;
              }
              return memoryModel[prop](...args);
            }
            throw err;
          }
        };
      }
      return Reflect.get(target, prop, receiver);
    },
  });
}

export const prisma: any = new Proxy(realPrisma, {
  get(target, prop, receiver) {
    if (prop === 'user' || prop === 'vehicle') {
      return wrapModelWithFallback(prop);
    }
    if (prop === '$disconnect') {
      return async () => {
        try {
          await realPrisma.$disconnect();
        } catch (e) {
          // Ignore disconnect error if not connected
        }
      };
    }
    return Reflect.get(target, prop, receiver);
  },
});

export default prisma;
