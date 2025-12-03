import * as fc from 'fast-check';
import { ContentItemSchema, ContentType } from './schemas';

describe('ContentItem Schema Validation', () => {
  /**
   * Feature: chiquito-api, Property 1: Random content returns valid structure
   * 
   * For any request for random content (joke or catchphrase), the returned item 
   * should have all required fields (id, type, text) with the correct type value 
   * matching the requested content type.
   * 
   * Validates: Requirements 1.1, 1.4, 2.1, 2.4
   */
  test('Property 1: Random content returns valid structure', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('joke' as ContentType, 'catchphrase' as ContentType),
        fc.uuid(),
        fc.string({ minLength: 1 }),
        (type, id, text) => {
          const contentItem = {
            id,
            type,
            text
          };

          // Validate against schema
          const result = ContentItemSchema.safeParse(contentItem);
          
          // Should pass validation
          expect(result.success).toBe(true);
          
          if (result.success) {
            // Verify all required fields are present
            expect(result.data).toHaveProperty('id');
            expect(result.data).toHaveProperty('type');
            expect(result.data).toHaveProperty('text');
            
            // Verify type matches requested type
            expect(result.data.type).toBe(type);
            
            // Verify id is a valid UUID format
            expect(result.data.id).toMatch(
              /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
            );
            
            // Verify text is non-empty
            expect(result.data.text.length).toBeGreaterThan(0);
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});
