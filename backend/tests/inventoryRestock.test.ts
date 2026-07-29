import request from 'supertest';
import app from '../src/app';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_car_dealership_jwt_key_2026';

describe('POST /api/vehicles/:id/restock (Inventory Restock TDD)', () => {
  const adminToken = jwt.sign(
    { id: 'admin-1', email: 'admin@dealership.com', name: 'Admin', role: 'ADMIN' },
    JWT_SECRET
  );

  const userToken = jwt.sign(
    { id: 'user-1', email: 'buyer@dealership.com', name: 'Buyer', role: 'USER' },
    JWT_SECRET
  );

  let vehicleIdToRestock: string;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        make: 'Honda',
        model: 'Civic Type R',
        category: 'Sports',
        price: 45000,
        quantity: 1,
      });

    vehicleIdToRestock = res.body.id;
  });

  it('RED TEST: non-admin request returns 403 Forbidden', async () => {
    const res = await request(app)
      .post(`/api/vehicles/${vehicleIdToRestock}/restock`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ amount: 10 });

    expect(res.status).toBe(403);
    expect(res.body).toHaveProperty('error', 'Admin permissions required for this action');
  });

  it('RED TEST: admin user successfully restocks vehicle incrementing quantity', async () => {
    const res = await request(app)
      .post(`/api/vehicles/${vehicleIdToRestock}/restock`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ amount: 5 });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('message', 'Vehicle restocked successfully');
    expect(res.body.vehicle).toHaveProperty('quantity', 6);
  });

  it('RED TEST: restock with negative or zero amount returns 400 Bad Request', async () => {
    const res = await request(app)
      .post(`/api/vehicles/${vehicleIdToRestock}/restock`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ amount: -5 });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error', 'Restock amount must be greater than zero');
  });

  it('RED TEST: restocking unknown vehicle ID returns 404 Not Found', async () => {
    const res = await request(app)
      .post('/api/vehicles/non-existent-uuid-888/restock')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ amount: 5 });

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error', 'Vehicle not found');
  });
});
