import * as fc from 'fast-check';
import { ContentService } from './contentService';

describe('ContentService', () => {
  describe('Property Tests', () => {
    /**
     * Feature: chiquito-api, Property 2: Random selection provides variety
     * Validates: Requirements 1.2, 2.2
     */
    it('should return different items across multiple random calls', () => {
      fc.assert(
        fc.property(
          fc.array(
            fc.record({
              id: fc.uuid(),
              type: fc.constantFrom('joke' as const, 'catchphrase' as const),
              text: fc.string({ minLength: 1 })
            }),
            { minLength: 5, maxLength: 20 }
          ),
          (items) => {
            // Filter to get at least 3 jokes and 3 catchphrases
            const jokes = items.filter(item => item.type === 'joke');
            const catchphrases = items.filter(item => item.type === 'catchphrase');
            
            fc.pre(jokes.length >= 3 && catchphrases.length >= 3);
            
            const service = new ContentService(items);
            
            // Test jokes
            const jokeResults = new Set<string>();
            for (let i = 0; i < 20; i++) {
              const joke = service.getRandomJoke();
              if (joke) jokeResults.add(joke.id);
            }
            
            // Test catchphrases
            const catchphraseResults = new Set<string>();
            for (let i = 0; i < 20; i++) {
              const catchphrase = service.getRandomCatchphrase();
              if (catchphrase) catchphraseResults.add(catchphrase.id);
            }
            
            // With 20 calls on 3+ items, we should see at least 2 different items
            return jokeResults.size >= 2 && catchphraseResults.size >= 2;
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * Feature: chiquito-api, Property 3: Get all content includes both types
     * Validates: Requirements 3.1, 3.2
     */
    it('should return both jokes and catchphrases when both exist', () => {
      fc.assert(
        fc.property(
          fc.array(
            fc.record({
              id: fc.uuid(),
              type: fc.constantFrom('joke' as const, 'catchphrase' as const),
              text: fc.string({ minLength: 1 })
            }),
            { minLength: 2, maxLength: 20 }
          ),
          (items) => {
            // Ensure we have at least one joke and one catchphrase
            const jokes = items.filter(item => item.type === 'joke');
            const catchphrases = items.filter(item => item.type === 'catchphrase');
            
            fc.pre(jokes.length >= 1 && catchphrases.length >= 1);
            
            const service = new ContentService(items);
            const allContent = service.getAllContent();
            
            // Check that the result includes both types
            const hasJoke = allContent.some(item => item.type === 'joke');
            const hasCatchphrase = allContent.some(item => item.type === 'catchphrase');
            
            return hasJoke && hasCatchphrase;
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * Feature: chiquito-api, Property 4: Get all content is idempotent
     * Validates: Requirements 3.4
     */
    it('should return same order and content on multiple getAllContent calls', () => {
      fc.assert(
        fc.property(
          fc.array(
            fc.record({
              id: fc.uuid(),
              type: fc.constantFrom('joke' as const, 'catchphrase' as const),
              text: fc.string({ minLength: 1 })
            }),
            { minLength: 0, maxLength: 20 }
          ),
          (items) => {
            const service = new ContentService(items);
            
            const firstCall = service.getAllContent();
            const secondCall = service.getAllContent();
            const thirdCall = service.getAllContent();
            
            // Check same length
            if (firstCall.length !== secondCall.length || firstCall.length !== thirdCall.length) {
              return false;
            }
            
            // Check same order and content
            for (let i = 0; i < firstCall.length; i++) {
              if (firstCall[i].id !== secondCall[i].id || 
                  firstCall[i].id !== thirdCall[i].id ||
                  firstCall[i].type !== secondCall[i].type ||
                  firstCall[i].type !== thirdCall[i].type ||
                  firstCall[i].text !== secondCall[i].text ||
                  firstCall[i].text !== thirdCall[i].text) {
                return false;
              }
            }
            
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * Feature: chiquito-api, Property 5: Search returns only matching items
     * Validates: Requirements 4.1, 4.2
     */
    it('should return only items containing the search term (case-insensitive)', () => {
      fc.assert(
        fc.property(
          fc.array(
            fc.record({
              id: fc.uuid(),
              type: fc.constantFrom('joke' as const, 'catchphrase' as const),
              text: fc.string({ minLength: 1, maxLength: 100 })
            }),
            { minLength: 0, maxLength: 20 }
          ),
          fc.string({ minLength: 1, maxLength: 20 }),
          (items, searchTerm) => {
            const service = new ContentService(items);
            const results = service.searchContent(searchTerm);
            
            const lowerSearchTerm = searchTerm.trim().toLowerCase();
            
            // All results should contain the search term
            for (const result of results) {
              if (!result.text.toLowerCase().includes(lowerSearchTerm)) {
                return false;
              }
            }
            
            // No items containing the term should be excluded
            for (const item of items) {
              if (item.text.toLowerCase().includes(lowerSearchTerm)) {
                if (!results.find(r => r.id === item.id)) {
                  return false;
                }
              }
            }
            
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * Feature: chiquito-api, Property 6: Case-insensitive search equivalence
     * Validates: Requirements 4.2
     */
    it('should return same results for different case variations of search term', () => {
      fc.assert(
        fc.property(
          fc.array(
            fc.record({
              id: fc.uuid(),
              type: fc.constantFrom('joke' as const, 'catchphrase' as const),
              text: fc.string({ minLength: 1, maxLength: 100 })
            }),
            { minLength: 0, maxLength: 20 }
          ),
          fc.string({ minLength: 1, maxLength: 20 }).filter(s => s.trim().length > 0),
          (items, searchTerm) => {
            const service = new ContentService(items);
            
            const lowerResults = service.searchContent(searchTerm.toLowerCase());
            const upperResults = service.searchContent(searchTerm.toUpperCase());
            const mixedResults = service.searchContent(searchTerm);
            
            // All three should return the same number of results
            if (lowerResults.length !== upperResults.length || 
                lowerResults.length !== mixedResults.length) {
              return false;
            }
            
            // All three should contain the same items (by ID)
            const lowerIds = new Set(lowerResults.map(r => r.id));
            const upperIds = new Set(upperResults.map(r => r.id));
            const mixedIds = new Set(mixedResults.map(r => r.id));
            
            for (const id of lowerIds) {
              if (!upperIds.has(id) || !mixedIds.has(id)) {
                return false;
              }
            }
            
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    /**
     * Feature: chiquito-api, Property 7: Get by ID round-trip
     * Validates: Requirements 5.1
     */
    it('should return same item when getting by ID from getAllContent', () => {
      fc.assert(
        fc.property(
          fc.array(
            fc.record({
              id: fc.uuid(),
              type: fc.constantFrom('joke' as const, 'catchphrase' as const),
              text: fc.string({ minLength: 1, maxLength: 100 })
            }),
            { minLength: 1, maxLength: 20 }
          ),
          (items) => {
            const service = new ContentService(items);
            const allContent = service.getAllContent();
            
            // Test each item in the collection
            for (const item of allContent) {
              const retrievedItem = service.getContentById(item.id);
              
              if (!retrievedItem) {
                return false;
              }
              
              if (retrievedItem.id !== item.id ||
                  retrievedItem.type !== item.type ||
                  retrievedItem.text !== item.text) {
                return false;
              }
            }
            
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe('Edge Cases', () => {
    it('should return null when getting random joke from empty collection', () => {
      const service = new ContentService([]);
      const joke = service.getRandomJoke();
      expect(joke).toBeNull();
    });

    it('should return null when getting random catchphrase from empty collection', () => {
      const service = new ContentService([]);
      const catchphrase = service.getRandomCatchphrase();
      expect(catchphrase).toBeNull();
    });

    it('should return null when getting random joke when only catchphrases exist', () => {
      const service = new ContentService([
        { id: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', type: 'catchphrase', text: 'Test' }
      ]);
      const joke = service.getRandomJoke();
      expect(joke).toBeNull();
    });

    it('should return null when getting random catchphrase when only jokes exist', () => {
      const service = new ContentService([
        { id: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', type: 'joke', text: 'Test' }
      ]);
      const catchphrase = service.getRandomCatchphrase();
      expect(catchphrase).toBeNull();
    });

    it('should return all content when search query is empty string', () => {
      const items = [
        { id: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', type: 'joke' as const, text: 'Test joke' },
        { id: 'b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e', type: 'catchphrase' as const, text: 'Test phrase' }
      ];
      const service = new ContentService(items);
      const results = service.searchContent('');
      expect(results).toHaveLength(2);
    });

    it('should return all content when search query is only whitespace', () => {
      const items = [
        { id: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', type: 'joke' as const, text: 'Test joke' },
        { id: 'b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e', type: 'catchphrase' as const, text: 'Test phrase' }
      ];
      const service = new ContentService(items);
      const results = service.searchContent('   ');
      expect(results).toHaveLength(2);
    });

    it('should return empty array when search finds no matches', () => {
      const items = [
        { id: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', type: 'joke' as const, text: 'Test joke' }
      ];
      const service = new ContentService(items);
      const results = service.searchContent('nonexistent');
      expect(results).toHaveLength(0);
    });

    it('should return null when getting content by non-existent ID', () => {
      const items = [
        { id: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', type: 'joke' as const, text: 'Test joke' }
      ];
      const service = new ContentService(items);
      const result = service.getContentById('b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e');
      expect(result).toBeNull();
    });
  });
});
