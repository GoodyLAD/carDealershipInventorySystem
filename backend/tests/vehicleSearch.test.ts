import request from 'supertest';
import app from '../src/app';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_car_dealership_jwt_key_2026';

describe('GET /api/vehicles/search (Vehicle Search TDD)', () => {
  const userToken = jwt.sign(
    { id: 'u1', email: 'searcher@dealership.com', name: 'Searcher', role: 'USER' },
    JWT_SECRET
  );

  it('RED TEST: search requires authentication (401 without token)', async () => {
    const res = await request(app).get('/api/vehicles/search?make=Tesla');
    expect(res.status).toBe(401);
  });

  it('RED TEST: filter independently by make', async () => {
    const res = await request(app)
      .get('/api/vehicles/search?make=Tesla')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.every((v: any) => v.make.toLowerCase().includes('tesla'))).toBe(true);
  });

  it('RED TEST: filter independently by model', async () => {
    const res = await request(app)
      .get('/api/vehicles/search?model=911')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.every((v: any) => v.model.toLowerCase().includes('911'))).toBe(true);
  });

  it('RED TEST: filter independently by category', async () => {
    const res = await request(app)
      .get('/api/vehicles/search?category=Electric')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.every((v: any) => v.category.toLowerCase() === 'electric')).toBe(true);
  });

  it('RED TEST: filter independently by price range (minPrice & maxPrice)', async () => {
    const res = await request(app)
      .get('/api/vehicles/search?minPrice=80000&maxPrice=120000')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.every((v: any) => v.price >= 80000 && v.price <= 120000)).toBe(true);
  });

  it('RED TEST: filter by combination of make, category, and price range', async () => {
    const res = await request(app)
      .get('/api/vehicles/search?make=Porsche&category=Sports&minPrice=100000')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(
      res.body.every(
        (v: any) =>
          v.make.toLowerCase().includes('porsche') &&
          v.category.toLowerCase() === 'sports' &&
          v.price >= 100000
      )
    ).toBe(true);
  });
});
