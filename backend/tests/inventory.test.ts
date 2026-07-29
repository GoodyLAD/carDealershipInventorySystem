import request from 'supertest';
import app from '../src/app';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_car_dealership_jwt_key_2026';

describe('POST /api/vehicles/:id/purchase (Inventory Purchase TDD)', () => {
  const adminToken = jwt.sign(
    { id: 'admin-1', email: 'admin@dealership.com', name: 'Admin', role: 'ADMIN' },
    JWT_SECRET
  );

  const userToken = jwt.sign(
    { id: 'user-1', email: 'buyer@dealership.com', name: 'Buyer', role: 'USER' },
    JWT_SECRET
  );

  let instockVehicleId: string;
  let outOfStockVehicleId: string;

  beforeAll(async () => {
    // Create an in-stock vehicle
    const inStockRes = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        make: 'Mazda',
        model: 'MX-5 Miata',
        category: 'Sports',
        price: 28000,
        quantity: 2,
      });
    instockVehicleId = inStockRes.body.id;

    // Create an out-of-stock vehicle
    const outOfStockRes = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        make: 'Chevrolet',
        model: 'Corvette Z06',
        category: 'Sports',
        price: 110000,
        quantity: 0,
      });
    outOfStockVehicleId = outOfStockRes.body.id;
  });

  it('RED TEST: reject purchase without auth token (401 Unauthorized)', async () => {
    const res = await request(app).post(`/api/vehicles/${instockVehicleId}/purchase`);
    expect(res.status).toBe(401);
  });

  it('RED TEST: purchasing an in-stock vehicle decrements quantity by 1 returning 200 OK', async () => {
    const res = await request(app)
      .post(`/api/vehicles/${instockVehicleId}/purchase`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('message', 'Vehicle purchased successfully');
    expect(res.body.vehicle).toHaveProperty('quantity', 1);
  });

  it('RED TEST: purchasing an out-of-stock vehicle (quantity = 0) returns 400 Bad Request', async () => {
    const res = await request(app)
      .post(`/api/vehicles/${outOfStockVehicleId}/purchase`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty(
      'error',
      'Vehicle is out of stock or requested quantity exceeds available stock'
    );
  });

  it('RED TEST: purchasing unknown vehicle ID returns 404 Not Found', async () => {
    const res = await request(app)
      .post('/api/vehicles/non-existent-uuid-777/purchase')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error', 'Vehicle not found');
  });
});
