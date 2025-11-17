import request from 'supertest';
import App from '../src/app';

describe('Health Endpoints', () => {
  let app: App;
  let server: any;

  beforeAll(() => {
    app = new App();
    server = app.app;
  });

  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(server)
        .get('/health')
        .expect(200);

      expect(response.body).toMatchObject({
        success: true,
        message: 'Health check completed',
        data: {
          status: 'healthy',
          timestamp: expect.any(String),
          uptime: expect.any(Number),
        },
      });
    });
  });

  describe('GET /health/ready', () => {
    it('should return readiness status', async () => {
      const response = await request(server)
        .get('/health/ready')
        .expect(200)
        .expect('Content-Type', /json/);

      expect(response.body).toMatchObject({
        success: true,
        message: 'Service is ready',
        data: {
          ready: true,
          timestamp: expect.any(String),
        },
      });
    });
  });

  describe('GET /', () => {
    it('should return welcome message', async () => {
      const response = await request(server)
        .get('/')
        .expect(200)
        .expect('Content-Type', /json/);

      expect(response.body).toMatchObject({
        success: true,
        message: 'Welcome to Node.js Backend Boilerplate',
        version: expect.any(String),
        environment: expect.any(String),
        endpoints: {
          api: '/api/v1',
          health: '/health',
          test: '/api/v1/test',
        },
      });
    });
  });

  describe('GET /api/v1', () => {
    it('should return API status', async () => {
      const response = await request(server)
        .get('/api/v1')
        .expect(200)
        .expect('Content-Type', /json/);

      expect(response.body).toMatchObject({
        success: true,
        message: 'API is running successfully',
        version: expect.any(String),
        timestamp: expect.any(String),
        endpoints: {
          health: '/health',
          test: '/api/v1/test',
        },
      });
    });
  });

  describe('GET /api/v1/test', () => {
    it('should return test endpoint response', async () => {
      const response = await request(server)
        .get('/api/v1/test')
        .expect(200)
        .expect('Content-Type', /json/);

      expect(response.body).toMatchObject({
        success: true,
        message: 'Test successful',
        data: {
          message: 'GET test endpoint working',
          timestamp: expect.any(String),
          query: {},
        },
      });
    });
  });

  describe('POST /api/v1/test', () => {
    it('should return POST test endpoint response', async () => {
      const testBody = { name: 'test', value: 123 };
      
      const response = await request(server)
        .post('/api/v1/test')
        .send(testBody)
        .expect(200)
        .expect('Content-Type', /json/);

      expect(response.body).toMatchObject({
        success: true,
        message: 'POST test successful',
        data: {
          message: 'POST test endpoint working',
          timestamp: expect.any(String),
          body: testBody,
        },
      });
    });
  });

  describe('404 Handler', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(server)
        .get('/non-existent-route')
        .expect(404)
        .expect('Content-Type', /json/);

      expect(response.body).toMatchObject({
        success: false,
        message: expect.stringContaining('Route /non-existent-route not found'),
      });
    });
  });
});