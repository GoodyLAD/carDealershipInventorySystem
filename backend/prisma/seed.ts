import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create Admin User
  const adminPassword = await bcrypt.hash('AdminSecret123!', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@dealership.com' },
    update: {},
    create: {
      email: 'admin@dealership.com',
      name: 'Executive Admin',
      passwordHash: adminPassword,
      role: 'ADMIN',
    },
  });

  // Create Standard User
  const userPassword = await bcrypt.hash('UserSecret123!', 10);
  const user = await prisma.user.upsert({
    where: { email: 'buyer@dealership.com' },
    update: {},
    create: {
      email: 'buyer@dealership.com',
      name: 'Alex Buyer',
      passwordHash: userPassword,
      role: 'USER',
    },
  });

  console.log('👤 Users created:', { admin: admin.email, user: user.email });

  // Sample Vehicles
  const vehiclesData = [
    {
      make: 'Tesla',
      model: 'Model S Plaid',
      category: 'Electric',
      year: 2024,
      price: 89990,
      quantity: 5,
      imageUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
      description: 'Tri-Motor All-Wheel Drive, 1,020 hp, 0-60 mph in 1.99s, futuristic luxury sedan.',
    },
    {
      make: 'Porsche',
      model: '911 GT3 RS',
      category: 'Sports',
      year: 2023,
      price: 241300,
      quantity: 2,
      imageUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800',
      description: 'Naturally aspirated 4.0L flat-6 engine, active aerodynamics, track legend.',
    },
    {
      make: 'BMW',
      model: 'M5 Competition',
      category: 'Sedan',
      year: 2024,
      price: 109900,
      quantity: 4,
      imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
      description: 'TwinPower Turbo V8 delivering 617 horsepower with M xDrive precision.',
    },
    {
      make: 'Rivian',
      model: 'R1T Adventure',
      category: 'Truck',
      year: 2024,
      price: 79000,
      quantity: 3,
      imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
      description: 'Quad-Motor AWD electric adventure truck designed for any terrain.',
    },
    {
      make: 'Mercedes-Benz',
      model: 'G 63 AMG',
      category: 'SUV',
      year: 2024,
      price: 179000,
      quantity: 1,
      imageUrl: 'https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?auto=format&fit=crop&q=80&w=800',
      description: 'Iconic luxury off-roader with handcrafted AMG 4.0L V8 biturbo engine.',
    },
    {
      make: 'Audi',
      model: 'RS e-tron GT',
      category: 'Electric',
      year: 2024,
      price: 147100,
      quantity: 0,
      imageUrl: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800',
      description: 'Pure electric grand tourer with launch control boosting output up to 637 hp.',
    },
  ];

  for (const item of vehiclesData) {
    await prisma.vehicle.create({ data: item });
  }

  console.log(`🚗 Seeded ${vehiclesData.length} sample vehicles.`);
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
