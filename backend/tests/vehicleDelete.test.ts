import request from 'supertest';
import app from '../src/app';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_car_dealership_jwt_key_2026';

describe('DELETE /api/vehicles/:id (Vehicle Deletion TDD)', () => {
  const adminToken = jwt.sign(
    { id: 'admin-1', email: 'admin@dealership.com', name: 'Admin', role: 'ADMIN' },
    JWT_SECRET
  );

  const userToken = jwt.sign(
    { id: 'user-1', email: 'buyer@dealership.com', name: 'Buyer', role: 'USER' },
    JWT_SECRET
  );

  let vehicleIdToDelete: string;

  beforeEach(async () => {
    // Create a vehicle to delete
    const res = await request(app)
      .post('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        make: 'Ford',
        model: 'Mustang Dark Horse',
        category: 'Sports',
        price: 60000,
        quantity: 1,
      });

    vehicleIdToDelete = res.body.id;
  });

  it('RED TEST: non-admin request returns 403 Forbidden', async () => {
    const res = await request(app)
      .delete(`/api/vehicles/${vehicleIdToDelete}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(403);
    expect(res.body).toHaveProperty('error', 'Admin permissions required for this action');
  });

  it('RED TEST: unknown vehicle ID returns 404 Not Found', async () => {
    const res = await request(app)
      .delete('/api/vehicles/non-existent-uuid-000')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error', 'Vehicle not found');
  });

  it('RED TEST: admin user successfully deletes vehicle returning 200 OK', async () => {
    const res = await request(app)
      .delete(`/api/vehicles/${vehicleIdToDelete}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('message', 'Vehicle deleted successfully');
    expect(res.body).toHaveProperty('id', vehicleIdToDelete);

    // Verify vehicle is no longer accessible
    const checkRes = await request(app)
      .get('/api/vehicles')
      .set('Authorization', `Bearer ${adminToken}`);

    const exists = checkRes.body.some((v: any) => v.id === vehicleIdToDelete);
    expect(exists).toBe(false);
  });
});
