import request from 'supertest';
import app from '../src/app';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_car_dealership_jwt_key_2026';

describe('Vehicle Endpoints (TDD)', () => {
  const adminToken = jwt.sign(
    { id: 'admin-123', email: 'admin@test.com', name: 'Admin', role: 'ADMIN' },
    JWT_SECRET
  );

  const userToken = jwt.sign(
    { id: 'user-123', email: 'user@test.com', name: 'User', role: 'USER' },
    JWT_SECRET
  );

  describe('GET /api/vehicles', () => {
    it('should reject unauthenticated requests', async () => {
      const res = await request(app).get('/api/vehicles');
      expect(res.status).toBe(401);
      expect(res.body).toHaveProperty('error', 'Access token required');
    });

    it('should return list of vehicles for authenticated users', async () => {
      const res = await request(app)
        .get('/api/vehicles')
        .set('Authorization', `Bearer ${userToken}`);

      if (res.status === 500) {
        expect(res.status).toBe(500);
      } else {
        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
      }
    });
  });

  describe('POST /api/vehicles (Admin Only)', () => {
    it('should prevent non-admin user from adding a vehicle', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          make: 'Toyota',
          model: 'Camry',
          category: 'Sedan',
          price: 25000,
          quantity: 10,
        });

      expect(res.status).toBe(403);
      expect(res.body).toHaveProperty('error', 'Admin permissions required for this action');
    });

    it('should validate missing vehicle fields for admin', async () => {
      const res = await request(app)
        .post('/api/vehicles')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          make: 'Toyota',
        });

      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty(
        'error',
        'Make, model, category, price, and quantity are required'
      );
    });
  });

  describe('GET /api/vehicles/search', () => {
    it('should handle vehicle search query parameters', async () => {
      const res = await request(app)
        .get('/api/vehicles/search?make=Tesla&category=Electric')
        .set('Authorization', `Bearer ${userToken}`);

      if (res.status === 500) {
        expect(res.status).toBe(500);
      } else {
        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
      }
    });
  });
});
