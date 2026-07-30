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
        name: 'Rajesh Sharma',
        role: 'USER',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    this.vehicles = [
      {
        id: 'v-1',
        make: 'Tata',
        model: 'Nexon EV Max',
        category: 'Electric',
        year: 2024,
        price: 1849000,
        quantity: 5,
        imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800',
        description: 'Long-range electric SUV with 453km range, 3-phase permanent magnet synchronous motor, and ventilated front seats.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'v-2',
        make: 'Mahindra',
        model: 'Thar Roxx 4x4',
        category: 'SUV',
        year: 2024,
        price: 2249000,
        quantity: 3,
        imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
        description: '2.0L mStallion Turbo Petrol, Intelliprompt 4X4 system, panoramic sunroof, and Level 2 ADAS suite.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'v-3',
        make: 'Hyundai',
        model: 'Creta N Line',
        category: 'SUV',
        year: 2024,
        price: 1999000,
        quantity: 4,
        imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
        description: '1.5L Turbo GDi Petrol engine delivering 160 PS with twin tip exhaust, N Line sporty acoustics and red interior accents.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'v-4',
        make: 'Mahindra',
        model: 'XUV700 AX7 Luxury',
        category: 'SUV',
        year: 2024,
        price: 2699000,
        quantity: 2,
        imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800',
        description: '2.2L mHawk Diesel engine producing 185 bhp, 3D Sony 12-speaker audio system, and blind-view monitor.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'v-5',
        make: 'Maruti Suzuki',
        model: 'Swift ZXi+ Automatic',
        category: 'Hatchback',
        year: 2024,
        price: 964000,
        quantity: 8,
        imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
        description: '1.2L Z-Series 3-cylinder petrol engine with 25.75 km/l fuel efficiency, 9-inch SmartPlay Pro+ touchscreen.',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'v-6',
        make: 'BMW',
        model: 'M5 Competition',
        category: 'Sports',
        year: 2024,
        price: 19800000,
        quantity: 0,
        imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
        description: '4.4L TwinPower Turbo V8 engine generating 625 hp, 0-100 km/h in 3.3s, M Carbon ceramic brakes.',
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
            // Check for any Prisma connection / network failure and fall back to in-memory DB:
            //  P1001 - Can't reach database server
            //  P1017 - Server has closed the connection (Supabase pooler idle timeout)
            //  P1002 - Database server reached but connection timed out
            //  PrismaClientInitializationError - failed on startup
            const isConnectionError =
              err.name === 'PrismaClientInitializationError' ||
              err.code === 'P1001' ||
              err.code === 'P1002' ||
              err.code === 'P1017' ||
              err.message?.includes("Can't reach database server") ||
              err.message?.includes('Server has closed the connection') ||
              err.message?.includes('Connection closed') ||
              err.message?.includes('ECONNRESET') ||
              err.message?.includes('ECONNREFUSED') ||
              err.message?.includes('Connection refused');

            if (isConnectionError) {
              if (!isFallbackLogged) {
                console.warn(
                  `⚠️ [Database Connection Notice]: Hosted PostgreSQL database is not reachable (code: ${err.code || 'NETWORK'}).`
                );
                console.warn(
                  `💡 Automatically operating in In-Memory database mode. To reconnect, ensure DATABASE_URL in backend/.env is correct and the Supabase instance is running.`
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
