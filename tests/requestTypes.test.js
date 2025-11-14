const request = require('supertest');
const app = require('../src/config/server');
const RequestType = require('../src/models/RequestType');

describe('RequestType API', () => {
  beforeAll(async () => {
    await RequestType.deleteMany({});
  });

  it('GET /api/request-types should return an array', async () => {
    const response = await request(app).get('/api/request-types');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('POST /api/request-types should create a new request type', async () => {
    const response = await request(app)
      .post('/api/request-types')
      .send({
        code: 'NEW_TYPE',
        name: 'Nouveau type',
        description: 'Description du nouveau type',
        priority: 'medium',
        category: 'test',
      });
    expect(response.status).toBe(201);
    expect(response.body.name).toBe('Nouveau type');
  });

  it('GET /api/request-types/:id should return a single request type', async () => {
    const type = new RequestType({
      code: 'TEST_ID',
      name: 'Test ID',
      description: 'Test',
      priority: 'low',
      category: 'test',
    });
    await type.save();

    const response = await request(app).get(`/api/request-types/${type._id}`);
    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Test ID');
  });

  it('GET /health should return status 200', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
  });
});
