import request from 'supertest';
import app from '../src/app';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_car_dealership_jwt_key_2026';

describe('POST /api/auth/register (TDD Cycle)', () => {
  it('valid registration returns 201 and JWT token', async () => {
    const uniqueEmail = `testuser_${Date.now()}@dealership.com`;
    const payload = {
      email: uniqueEmail,
      password: 'SecurePassword123!',
      name: 'Test Driver',
      role: 'USER',
    };

    const res = await request(app).post('/api/auth/register').send(payload);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user).toHaveProperty('email', uniqueEmail.toLowerCase());
    expect(res.body.user).not.toHaveProperty('password');
    expect(res.body.user).not.toHaveProperty('passwordHash');
  });
});

describe('POST /api/auth/login (TDD Cycle)', () => {
  const loginUserEmail = `login_user_${Date.now()}@dealership.com`;
  const loginPassword = 'CorrectPassword123!';

  beforeAll(async () => {
    // Register a user to test login credentials against
    await request(app).post('/api/auth/register').send({
      email: loginUserEmail,
      password: loginPassword,
      name: 'Login Test User',
      role: 'USER',
    });
  });

  it('RED TEST: correct credentials return 200 with JWT and claims decode properly', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: loginUserEmail,
      password: loginPassword,
    });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body).toHaveProperty('message', 'Login successful');
    expect(res.body.user).toHaveProperty('email', loginUserEmail.toLowerCase());
    expect(res.body.user).toHaveProperty('name', 'Login Test User');
    expect(res.body.user).toHaveProperty('role', 'USER');

    // Security assertion
    expect(res.body.user).not.toHaveProperty('password');
    expect(res.body.user).not.toHaveProperty('passwordHash');

    // JWT Claims Decoding Verification
    const decoded: any = jwt.verify(res.body.token, JWT_SECRET);
    expect(decoded).toHaveProperty('email', loginUserEmail.toLowerCase());
    expect(decoded).toHaveProperty('name', 'Login Test User');
    expect(decoded).toHaveProperty('role', 'USER');
    expect(decoded).toHaveProperty('id');
  });

  it('RED TEST: wrong password returns 401 Unauthorized', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: loginUserEmail,
      password: 'WrongPassword999!',
    });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error', 'Invalid email or password');
  });

  it('RED TEST: unknown email returns 401 Unauthorized', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'nonexistent_user_xyz@dealership.com',
      password: 'SomePassword123!',
    });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty('error', 'Invalid email or password');
  });

  it('RED TEST: missing email or password returns 400 Bad Request', async () => {
    const res1 = await request(app).post('/api/auth/login').send({
      email: loginUserEmail,
    });
    expect(res1.status).toBe(400);

    const res2 = await request(app).post('/api/auth/login').send({
      password: loginPassword,
    });
    expect(res2.status).toBe(400);
  });
});
