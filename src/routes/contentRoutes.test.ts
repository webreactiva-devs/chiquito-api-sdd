import request from 'supertest';
import * as fc from 'fast-check';
import app from '../app';
import { contentStore } from '../data/contentStore';

describe('Content Routes Property Tests', () => {
  /**
   * Feature: chiquito-api, Property 8: Successful responses have status 200
   * Validates: Requirements 6.1
   * 
   * For any successful API operation (random content, get all, valid search, valid ID lookup),
   * the HTTP response status should be 200.
   */
  describe('Property 8: Successful responses have status 200', () => {
    it('should return 200 for GET /api/jokes/random when jokes exist', async () => {
      // Verify jokes exist in the store first
      const jokes = contentStore.filter(item => item.type === 'joke');
      expect(jokes.length).toBeGreaterThan(0);
      
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          const response = await request(app).get('/api/jokes/random');
          expect(response.status).toBe(200);
          expect(response.body.success).toBe(true);
          expect(response.body.data).toBeDefined();
          expect(response.body.data.type).toBe('joke');
        }),
        { numRuns: 20 }
      );
    }, 10000);

    it('should return 200 for GET /api/catchphrases/random when catchphrases exist', async () => {
      // Verify catchphrases exist in the store first
      const catchphrases = contentStore.filter(item => item.type === 'catchphrase');
      expect(catchphrases.length).toBeGreaterThan(0);
      
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          const response = await request(app).get('/api/catchphrases/random');
          expect(response.status).toBe(200);
          expect(response.body.success).toBe(true);
          expect(response.body.data).toBeDefined();
          expect(response.body.data.type).toBe('catchphrase');
        }),
        { numRuns: 20 }
      );
    }, 10000);

    it('should return 200 for GET /api/content', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          const response = await request(app).get('/api/content');
          expect(response.status).toBe(200);
        }),
        { numRuns: 20 }
      );
    });

    it('should return 200 for GET /api/content/search with valid simple queries', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string().filter(s => /^[a-zA-Z0-9\s]*$/.test(s) && s.length < 50), // Only alphanumeric and spaces
          async (query) => {
            const response = await request(app).get('/api/content/search').query({ q: query });
            expect(response.status).toBe(200);
          }
        ),
        { numRuns: 20 }
      );
    });

    it('should return 200 for GET /api/content/:id with valid existing ID', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          // Pick a random valid ID from the content store
          if (contentStore.length > 0) {
            const randomIndex = Math.floor(Math.random() * contentStore.length);
            const validId = contentStore[randomIndex].id;
            
            const response = await request(app).get(`/api/content/${validId}`);
            expect(response.status).toBe(200);
          }
        }),
        { numRuns: 20 }
      );
    });
  });

  /**
   * Feature: chiquito-api, Property 9: Response format is valid JSON
   * Validates: Requirements 7.1, 7.2
   * 
   * For any API response (success or error), the response body should be parseable as valid JSON
   * and conform to the ApiResponse structure.
   */
  describe('Property 9: Response format is valid JSON', () => {
    it('should return valid JSON for all successful endpoints', async () => {
      // Test each endpoint individually to avoid timeout
      const response1 = await request(app).get('/api/jokes/random');
      expect(response1.body).toBeDefined();
      expect(response1.body).toHaveProperty('success');
      expect(typeof response1.body.success).toBe('boolean');
      
      const response2 = await request(app).get('/api/catchphrases/random');
      expect(response2.body).toBeDefined();
      expect(response2.body).toHaveProperty('success');
      
      const response3 = await request(app).get('/api/content');
      expect(response3.body).toBeDefined();
      expect(response3.body).toHaveProperty('success');
      
      const response4 = await request(app).get('/api/content/search?q=test');
      expect(response4.body).toBeDefined();
      expect(response4.body).toHaveProperty('success');
    });

    it('should return valid JSON for error responses', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          // Test 404 error
          const response404 = await request(app).get('/api/content/00000000-0000-0000-0000-000000000000');
          expect(response404.body).toBeDefined();
          expect(response404.body.success).toBe(false);
          expect(response404.body.error).toBeDefined();
          expect(typeof response404.body.error).toBe('string');
          
          // Test 400 error (invalid UUID)
          const response400 = await request(app).get('/api/content/invalid-uuid');
          expect(response400.body).toBeDefined();
          expect(response400.body.success).toBe(false);
          expect(response400.body.error).toBeDefined();
          expect(typeof response400.body.error).toBe('string');
        }),
        { numRuns: 20 }
      );
    });

    it('should return valid JSON structure for search with random queries', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string().filter(s => s.length < 50), // Limit string length to avoid issues
          async (query) => {
            const response = await request(app).get('/api/content/search').query({ q: query });
            
            // Response should always be valid JSON with proper structure
            expect(response.body).toBeDefined();
            expect(typeof response.body).toBe('object');
            expect(response.body).toHaveProperty('success');
            expect(typeof response.body.success).toBe('boolean');
            
            // If successful, should have data array
            if (response.body.success) {
              expect(response.body.data).toBeDefined();
              expect(Array.isArray(response.body.data)).toBe(true);
            } else {
              // If not successful, should have error message
              expect(response.body.error).toBeDefined();
              expect(typeof response.body.error).toBe('string');
            }
          }
        ),
        { numRuns: 20 }
      );
    });
  });

  /**
   * Feature: chiquito-api, Property 10: Content-Type header is always set
   * Validates: Requirements 7.3
   * 
   * For any API response, the Content-Type header should be present and set to "application/json".
   */
  describe('Property 10: Content-Type header is always set', () => {
    it('should set Content-Type header for all successful endpoints', async () => {
      // Test each endpoint individually
      const response1 = await request(app).get('/api/jokes/random');
      expect(response1.headers['content-type']).toBeDefined();
      expect(response1.headers['content-type']).toContain('application/json');
      
      const response2 = await request(app).get('/api/catchphrases/random');
      expect(response2.headers['content-type']).toBeDefined();
      expect(response2.headers['content-type']).toContain('application/json');
      
      const response3 = await request(app).get('/api/content');
      expect(response3.headers['content-type']).toBeDefined();
      expect(response3.headers['content-type']).toContain('application/json');
      
      const response4 = await request(app).get('/api/content/search?q=test');
      expect(response4.headers['content-type']).toBeDefined();
      expect(response4.headers['content-type']).toContain('application/json');
    });

    it('should set Content-Type header for error responses', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          // Test 404 error
          const response404 = await request(app).get('/api/content/00000000-0000-0000-0000-000000000000');
          expect(response404.headers['content-type']).toBeDefined();
          expect(response404.headers['content-type']).toContain('application/json');
          
          // Test 400 error (invalid UUID)
          const response400 = await request(app).get('/api/content/invalid-uuid');
          expect(response400.headers['content-type']).toBeDefined();
          expect(response400.headers['content-type']).toContain('application/json');
          
          // Test 404 for undefined endpoint
          const response404Endpoint = await request(app).get('/api/nonexistent');
          expect(response404Endpoint.headers['content-type']).toBeDefined();
          expect(response404Endpoint.headers['content-type']).toContain('application/json');
        }),
        { numRuns: 20 }
      );
    });

    it('should set Content-Type header for search with random queries', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.string().filter(s => s.length < 50), // Limit string length
          async (query) => {
            const response = await request(app).get('/api/content/search').query({ q: query });
            
            expect(response.headers['content-type']).toBeDefined();
            expect(response.headers['content-type']).toContain('application/json');
          }
        ),
        { numRuns: 20 }
      );
    });

    it('should set Content-Type header for valid ID lookups', async () => {
      await fc.assert(
        fc.asyncProperty(fc.constant(null), async () => {
          if (contentStore.length > 0) {
            const randomIndex = Math.floor(Math.random() * contentStore.length);
            const validId = contentStore[randomIndex].id;
            
            const response = await request(app).get(`/api/content/${validId}`);
            expect(response.headers['content-type']).toBeDefined();
            expect(response.headers['content-type']).toContain('application/json');
          }
        }),
        { numRuns: 20 }
      );
    });
  });
});
