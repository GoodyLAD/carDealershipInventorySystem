import request from 'supertest';
import express, { Response } from 'express';
import jwt from 'jsonwebtoken';
import { authenticateToken, AuthenticatedRequest } from '../src/middleware/auth';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_car_dealership_jwt_key_2026';

describe('Auth Middleware - JWT Verification (TDD Cycle)', () => {
  let app: express.Application;

  beforeAll(() => {
    app = express();
    app.use(express.json());

    // Test protected route
    app.get('/test-protected', authenticateToken, (req: AuthenticatedRequest, res: Response) => {
      res.status(200).json({
        message: 'Protected access granted',
        user: req.user,
      });
    });
  });

  it('RED TEST: no token provided returns 401 Unauthorized', async () => {
    const res = await request(app).get('/test-protected');

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error', 'Access token required');
  });

  it('RED TEST: malformed token returns 401 Unauthorized', async () => {
    const res = await request(app)
      .get('/test-protected')
      .set('Authorization', 'Bearer malformed.invalid.jwt.token');

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error', 'Invalid or expired token');
  });

  it('RED TEST: expired token returns 401 Unauthorized', async () => {
    const expiredToken = jwt.sign(
      { id: 'u1', email: 'expired@test.com', name: 'Expired', role: 'USER' },
      JWT_SECRET,
      { expiresIn: '-1s' } // Expired token
    );

    const res = await request(app)
      .get('/test-protected')
      .set('Authorization', `Bearer ${expiredToken}`);

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error', 'Invalid or expired token');
  });

  it('RED TEST: valid token calls next() and attaches req.user', async () => {
    const validUserPayload = {
      id: 'user-uuid-123',
      email: 'verified@dealership.com',
      name: 'Verified Driver',
      role: 'USER',
    };

    const validToken = jwt.sign(validUserPayload, JWT_SECRET, { expiresIn: '1h' });

    const res = await request(app)
      .get('/test-protected')
      .set('Authorization', `Bearer ${validToken}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('message', 'Protected access granted');
    expect(res.body.user).toHaveProperty('id', 'user-uuid-123');
    expect(res.body.user).toHaveProperty('email', 'verified@dealership.com');
    expect(res.body.user).toHaveProperty('name', 'Verified Driver');
    expect(res.body.user).toHaveProperty('role', 'USER');
  });
});
