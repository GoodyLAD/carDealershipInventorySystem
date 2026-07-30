import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database with Indian Dealership Inventory...');

  // Clean existing data
  await prisma.vehicle.deleteMany({});
  await prisma.user.deleteMany({});

  const adminPasswordHash = await bcrypt.hash('AdminSecret123!', 10);
  const buyerPasswordHash = await bcrypt.hash('UserSecret123!', 10);

  const admin = await prisma.user.create({
    data: {
      email: 'admin@dealership.com',
      passwordHash: adminPasswordHash,
      name: 'Executive Admin',
      role: 'ADMIN',
    },
  });

  const user = await prisma.user.create({
    data: {
      email: 'buyer@dealership.com',
      passwordHash: buyerPasswordHash,
      name: 'Rajesh Sharma',
      role: 'USER',
    },
  });

  console.log('👤 Users created:', { admin: admin.email, user: user.email });

  const vehicles = [
    {
      make: 'Tata',
      model: 'Nexon EV Max',
      category: 'Electric',
      year: 2024,
      price: 1849000,
      quantity: 5,
      imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800',
      description: 'Long-range electric SUV with 453km range, 3-phase permanent magnet synchronous motor, and ventilated front seats.',
    },
    {
      make: 'Mahindra',
      model: 'Thar Roxx 4x4',
      category: 'SUV',
      year: 2024,
      price: 2249000,
      quantity: 3,
      imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
      description: '2.0L mStallion Turbo Petrol, Intelliprompt 4X4 system, panoramic sunroof, and Level 2 ADAS suite.',
    },
    {
      make: 'Hyundai',
      model: 'Creta N Line',
      category: 'SUV',
      year: 2024,
      price: 1999000,
      quantity: 4,
      imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
      description: '1.5L Turbo GDi Petrol engine delivering 160 PS with twin tip exhaust, N Line sporty acoustics and red interior accents.',
    },
    {
      make: 'Mahindra',
      model: 'XUV700 AX7 Luxury',
      category: 'SUV',
      year: 2024,
      price: 2699000,
      quantity: 2,
      imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800',
      description: '2.2L mHawk Diesel engine producing 185 bhp, 3D Sony 12-speaker audio system, and blind-view monitor.',
    },
    {
      make: 'Maruti Suzuki',
      model: 'Swift ZXi+ Automatic',
      category: 'Hatchback',
      year: 2024,
      price: 964000,
      quantity: 8,
      imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
      description: '1.2L Z-Series 3-cylinder petrol engine with 25.75 km/l fuel efficiency, 9-inch SmartPlay Pro+ touchscreen.',
    },
    {
      make: 'BMW',
      model: 'M5 Competition',
      category: 'Sports',
      year: 2024,
      price: 19800000,
      quantity: 1,
      imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
      description: '4.4L TwinPower Turbo V8 engine generating 625 hp, 0-100 km/h in 3.3s, M Carbon ceramic brakes.',
    },
  ];

  for (const v of vehicles) {
    await prisma.vehicle.create({ data: v });
  }

  console.log(`🚗 Seeded ${vehicles.length} Indian vehicles successfully.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
