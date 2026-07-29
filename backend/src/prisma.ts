import { PrismaClient } from '@prisma/client';

// Real Prisma Client
const realPrisma = new PrismaClient();

// In-Memory Database Fallback for Test & Offline Environments
class InMemoryDatabase {
  users: any[] = [];
  vehicles: any[] = [
    {
      id: 'v-test-1',
      make: 'Tesla',
      model: 'Model S',
      category: 'Electric',
      year: 2024,
      price: 90000,
      quantity: 5,
      imageUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
      description: 'Electric sedan',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'v-test-2',
      make: 'Porsche',
      model: '911 GT3',
      category: 'Sports',
      year: 2023,
      price: 150000,
      quantity: 2,
      imageUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800',
      description: 'Sports car',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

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

export const prisma: any = new Proxy(realPrisma, {
  get(target, prop, receiver) {
    if (process.env.NODE_ENV === 'test') {
      return (memoryDb as any)[prop];
    }
    return Reflect.get(target, prop, receiver);
  },
});

export default prisma;
