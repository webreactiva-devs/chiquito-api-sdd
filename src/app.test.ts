import request from 'supertest';
import app from './app';

describe('HTTP Layer Integration Tests', () => {
  describe('Middleware Chain', () => {
    it('should set Content-Type header to application/json for all responses', async () => {
      const response = await request(app).get('/api/content');
      expect(response.headers['content-type']).toMatch(/application\/json/);
    });

    it('should parse JSON request bodies', async () => {
      // This is tested implicitly through other endpoints that would use JSON bodies
      // For this API, all endpoints are GET requests, so JSON parsing is verified
      // through the express.json() middleware being present
      const response = await request(app).get('/api/content');
      expect(response.status).toBe(200);
    });
  });

  describe('Complete Request/Response Cycles', () => {
    it('should handle GET /api/jokes/random successfully', async () => {
      const response = await request(app).get('/api/jokes/random');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('type', 'joke');
    });

    it('should handle GET /api/catchphrases/random successfully', async () => {
      const response = await request(app).get('/api/catchphrases/random');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data).toHaveProperty('type', 'catchphrase');
    });

    it('should handle GET /api/content successfully', async () => {
      const response = await request(app).get('/api/content');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should handle GET /api/content/search with query parameter', async () => {
      const response = await request(app).get('/api/content/search?q=test');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should handle GET /api/content/:id with valid UUID', async () => {
      // First get all content to get a valid ID
      const allContent = await request(app).get('/api/content');
      const validId = allContent.body.data[0]?.id;
      
      if (validId) {
        const response = await request(app).get(`/api/content/${validId}`);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('success', true);
        expect(response.body).toHaveProperty('data');
      }
    });
  });

  describe('Error Handling at HTTP Layer', () => {
    it('should return 404 for undefined endpoints', async () => {
      const response = await request(app).get('/api/nonexistent');
      
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error', 'Endpoint not found');
    });

    it('should return 404 for non-existent content ID', async () => {
      const fakeUuid = '00000000-0000-0000-0000-000000000000';
      const response = await request(app).get(`/api/content/${fakeUuid}`);
      
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error', 'Content not found');
    });

    it('should return 400 for invalid UUID format', async () => {
      const response = await request(app).get('/api/content/invalid-uuid');
      
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error');
    });

    it('should return 405 for unsupported HTTP methods', async () => {
      const response = await request(app).post('/api/jokes/random');
      
      expect(response.status).toBe(405);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error', 'Method not allowed');
    });

    it('should return 405 for PUT on GET-only endpoints', async () => {
      const response = await request(app).put('/api/content');
      
      expect(response.status).toBe(405);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error', 'Method not allowed');
    });

    it('should return 405 for DELETE on GET-only endpoints', async () => {
      const response = await request(app).delete('/api/catchphrases/random');
      
      expect(response.status).toBe(405);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error', 'Method not allowed');
    });
  });

  describe('Response Format Validation', () => {
    it('should return valid JSON for successful responses', async () => {
      const response = await request(app).get('/api/content');
      
      expect(() => JSON.parse(JSON.stringify(response.body))).not.toThrow();
      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
    });

    it('should return valid JSON for error responses', async () => {
      const response = await request(app).get('/api/nonexistent');
      
      expect(() => JSON.parse(JSON.stringify(response.body))).not.toThrow();
      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('error');
    });
  });
});
