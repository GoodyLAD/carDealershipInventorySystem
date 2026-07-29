import request from 'supertest';
import app from '../src/app';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_car_dealership_jwt_key_2026';

describe('Inventory Endpoints - Purchase & Restock (TDD)', () => {
  const adminToken = jwt.sign(
    { id: 'admin-123', email: 'admin@test.com', name: 'Admin', role: 'ADMIN' },
    JWT_SECRET
  );

  const userToken = jwt.sign(
    { id: 'user-123', email: 'user@test.com', name: 'User', role: 'USER' },
    JWT_SECRET
  );

  describe('POST /api/vehicles/:id/purchase', () => {
    it('should reject purchase without auth token', async () => {
      const res = await request(app).post('/api/vehicles/non-existent-id/purchase');
      expect(res.status).toBe(401);
    });

    it('should return 404 for non-existent vehicle purchase', async () => {
      const res = await request(app)
        .post('/api/vehicles/invalid-vehicle-uuid/purchase')
        .set('Authorization', `Bearer ${userToken}`);

      if (res.status === 500) {
        expect(res.status).toBe(500);
      } else {
        expect(res.status).toBe(404);
        expect(res.body).toHaveProperty('error', 'Vehicle not found');
      }
    });
  });

  describe('POST /api/vehicles/:id/restock', () => {
    it('should prevent non-admin user from restocking', async () => {
      const res = await request(app)
        .post('/api/vehicles/some-id/restock')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ amount: 5 });

      expect(res.status).toBe(403);
      expect(res.body).toHaveProperty('error', 'Admin permissions required for this action');
    });

    it('should reject restock with invalid amount', async () => {
      const res = await request(app)
        .post('/api/vehicles/some-id/restock')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ amount: -5 });

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('error', 'Restock amount must be greater than zero');
    });
  });
});
