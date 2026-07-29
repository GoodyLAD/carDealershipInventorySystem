import request from 'supertest';
import app from '../src/app';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_car_dealership_jwt_key_2026';

describe('POST /api/vehicles (Vehicle Creation TDD)', () => {
  const adminToken = jwt.sign(
    { id: 'admin-1', email: 'admin@dealership.com', name: 'Admin', role: 'ADMIN' },
    JWT_SECRET
  );

  const userToken = jwt.sign(
    { id: 'user-1', email: 'buyer@dealership.com', name: 'Buyer', role: 'USER' },
    JWT_SECRET
  );

  it('RED TEST: valid payload creates a vehicle and returns 201 Created', async () => {
    const payload = {
      make: 'Porsche',
      model: 'Taycan Turbo S',
      category: 'Electric',
      year: 2024,
      price: 185000,
      quantity: 3,
      imageUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e',
      description: 'Electric supercar',
    };

    const res = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(payload);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body).toHaveProperty('make', 'Porsche');
    expect(res.body).toHaveProperty('model', 'Taycan Turbo S');
    expect(res.body).toHaveProperty('category', 'Electric');
    expect(res.body).toHaveProperty('price', 185000);
    expect(res.body).toHaveProperty('quantity', 3);
  });

  it('RED TEST: missing required fields returns 400 Bad Request', async () => {
    const res = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        make: 'Porsche',
        // missing model, category, price, quantity
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('RED TEST: negative price or quantity returns 400 Bad Request', async () => {
    const res = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        make: 'Tesla',
        model: 'Model X',
        category: 'SUV',
        price: -50000,
        quantity: 2,
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error', 'Price and quantity cannot be negative');
  });

  it('RED TEST: unauthenticated request returns 401 Unauthorized', async () => {
    const res = await request(app).post('/api/vehicles').send({
      make: 'BMW',
      model: 'M3',
      category: 'Sedan',
      price: 75000,
      quantity: 2,
    });

    expect(res.status).toBe(401);
  });

  it('RED TEST: non-admin request returns 403 Forbidden', async () => {
    const res = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        make: 'BMW',
        model: 'M3',
        category: 'Sedan',
        price: 75000,
        quantity: 2,
      });

    expect(res.status).toBe(403);
  });
});
