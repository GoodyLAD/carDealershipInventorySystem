import request from 'supertest';
import express, { Response } from 'express';
import jwt from 'jsonwebtoken';
import { authenticateToken, requireAdmin, AuthenticatedRequest } from '../src/middleware/auth';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_car_dealership_jwt_key_2026';

describe('Admin Middleware - Role-Based Authorization (TDD Cycle)', () => {
  let app: express.Application;

  beforeAll(() => {
    app = express();
    app.use(express.json());

    // Admin-only test endpoint
    app.delete(
      '/test-admin-only',
      authenticateToken,
      requireAdmin,
      (req: AuthenticatedRequest, res: Response) => {
        res.status(200).json({
          message: 'Admin access granted',
          user: req.user,
        });
      }
    );
  });

  it('RED TEST: non-admin user hitting admin route returns 403 Forbidden', async () => {
    const userToken = jwt.sign(
      { id: 'u-customer-123', email: 'customer@test.com', name: 'Standard Customer', role: 'USER' },
      JWT_SECRET
    );

    const res = await request(app)
      .delete('/test-admin-only')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(403);
    expect(res.body).toHaveProperty('error', 'Admin permissions required for this action');
  });

  it('RED TEST: admin user hitting admin route passes through with 200 OK', async () => {
    const adminToken = jwt.sign(
      { id: 'u-admin-999', email: 'boss@dealership.com', name: 'Executive Admin', role: 'ADMIN' },
      JWT_SECRET
    );

    const res = await request(app)
      .delete('/test-admin-only')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('message', 'Admin access granted');
    expect(res.body.user).toHaveProperty('role', 'ADMIN');
  });

  it('RED TEST: case-insensitive admin role verification passes through with 200 OK', async () => {
    const lowerAdminToken = jwt.sign(
      { id: 'u-admin-888', email: 'lowercaseadmin@dealership.com', name: 'Lower Admin', role: 'admin' },
      JWT_SECRET
    );

    const res = await request(app)
      .delete('/test-admin-only')
      .set('Authorization', `Bearer ${lowerAdminToken}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('message', 'Admin access granted');
  });

  it('RED TEST: unauthenticated request to requireAdmin middleware returns 401 Unauthorized', async () => {
    // Testing requireAdmin directly without authenticateToken
    const directApp = express();
    directApp.delete('/direct-admin', requireAdmin, (req, res) => res.status(200).send('OK'));

    const res = await request(directApp).delete('/direct-admin');

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error', 'Authentication required');
  });
});
