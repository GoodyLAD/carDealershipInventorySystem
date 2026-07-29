import request from 'supertest';
import app from '../src/app';

describe('POST /api/auth/register (TDD Cycle)', () => {
  it('RED TEST: valid registration returns 201 and JWT token, and NEVER returns password/passwordHash', async () => {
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
    expect(res.body.user).toHaveProperty('name', 'Test Driver');
    expect(res.body.user).toHaveProperty('role', 'USER');

    // SECURITY ASSERTION: Password and passwordHash MUST NEVER be returned
    expect(res.body.user).not.toHaveProperty('password');
    expect(res.body.user).not.toHaveProperty('passwordHash');
    expect(res.body).not.toHaveProperty('password');
    expect(res.body).not.toHaveProperty('passwordHash');
  });

  it('RED TEST: duplicate email registration returns 409 Conflict', async () => {
    const duplicateEmail = `duplicate_${Date.now()}@dealership.com`;
    const payload = {
      email: duplicateEmail,
      password: 'SecurePassword123!',
      name: 'First User',
    };

    // First registration
    const firstRes = await request(app).post('/api/auth/register').send(payload);
    expect(firstRes.status).toBe(201);

    // Duplicate registration attempt
    const secondRes = await request(app).post('/api/auth/register').send(payload);
    expect(secondRes.status).toBe(409);
    expect(secondRes.body).toHaveProperty('error', 'Email is already registered');
  });

  it('RED TEST: missing or invalid fields return 400 Bad Request', async () => {
    const invalidRes1 = await request(app).post('/api/auth/register').send({
      email: 'no-password@test.com',
      name: 'No Password',
    });
    expect(invalidRes1.status).toBe(400);

    const invalidRes2 = await request(app).post('/api/auth/register').send({
      email: 'shortpass@test.com',
      password: '123',
      name: 'Short Password User',
    });
    expect(invalidRes2.status).toBe(400);
    expect(invalidRes2.body).toHaveProperty('error', 'Password must be at least 6 characters long');
  });
});
