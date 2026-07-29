import request from 'supertest';
import app from '../src/app';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_car_dealership_jwt_key_2026';

describe('PUT /api/vehicles/:id (Vehicle Update TDD)', () => {
  const adminToken = jwt.sign(
    { id: 'admin-1', email: 'admin@dealership.com', name: 'Admin', role: 'ADMIN' },
    JWT_SECRET
  );

  const userToken = jwt.sign(
    { id: 'user-1', email: 'buyer@dealership.com', name: 'Buyer', role: 'USER' },
    JWT_SECRET
  );

  let testVehicleId: string;

  beforeAll(async () => {
    // Create a vehicle to perform updates on
    const createRes = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        make: 'Audi',
        model: 'R8 V10',
        category: 'Sports',
        year: 2023,
        price: 160000,
        quantity: 2,
      });

    testVehicleId = createRes.body.id;
  });

  it('RED TEST: updates vehicle details with full or partial payload returning 200 OK', async () => {
    const res = await request(app)
      .put(`/api/vehicles/${testVehicleId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        price: 165000,
        quantity: 5,
      });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('id', testVehicleId);
    expect(res.body).toHaveProperty('price', 165000);
    expect(res.body).toHaveProperty('quantity', 5);
    expect(res.body).toHaveProperty('make', 'Audi'); // Preserved original make
  });

  it('RED TEST: unknown vehicle ID returns 404 Not Found', async () => {
    const res = await request(app)
      .put('/api/vehicles/non-existent-uuid-999')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ price: 170000 });

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error', 'Vehicle not found');
  });

  it('RED TEST: negative price or quantity returns 400 Bad Request', async () => {
    const res = await request(app)
      .put(`/api/vehicles/${testVehicleId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ price: -1000 });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error', 'Price and quantity cannot be negative');
  });

  it('RED TEST: non-admin request returns 403 Forbidden', async () => {
    const res = await request(app)
      .put(`/api/vehicles/${testVehicleId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ price: 170000 });

    expect(res.status).toBe(403);
  });
});
