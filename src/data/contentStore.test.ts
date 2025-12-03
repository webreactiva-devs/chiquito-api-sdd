import { contentStore } from './contentStore';
import { ContentItemSchema } from '../models/schemas';

describe('Content Store Initialization', () => {
  test('should contain both jokes and catchphrases', () => {
    const jokes = contentStore.filter(item => item.type === 'joke');
    const catchphrases = contentStore.filter(item => item.type === 'catchphrase');
    
    expect(jokes.length).toBeGreaterThan(0);
    expect(catchphrases.length).toBeGreaterThan(0);
  });

  test('should have at least 10 jokes', () => {
    const jokes = contentStore.filter(item => item.type === 'joke');
    expect(jokes.length).toBeGreaterThanOrEqual(10);
  });

  test('should have at least 10 catchphrases', () => {
    const catchphrases = contentStore.filter(item => item.type === 'catchphrase');
    expect(catchphrases.length).toBeGreaterThanOrEqual(10);
  });

  test('all items should have valid UUIDs', () => {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    
    contentStore.forEach(item => {
      expect(item.id).toMatch(uuidRegex);
    });
  });

  test('all items should have required fields', () => {
    contentStore.forEach(item => {
      expect(item).toHaveProperty('id');
      expect(item).toHaveProperty('type');
      expect(item).toHaveProperty('text');
      expect(typeof item.id).toBe('string');
      expect(['joke', 'catchphrase']).toContain(item.type);
      expect(typeof item.text).toBe('string');
      expect(item.text.length).toBeGreaterThan(0);
    });
  });

  test('all items should pass ContentItemSchema validation', () => {
    contentStore.forEach((item, index) => {
      const result = ContentItemSchema.safeParse(item);
      if (!result.success) {
        console.log(`Item ${index} failed validation:`, item);
        console.log('Errors:', result.error);
      }
      expect(result.success).toBe(true);
    });
  });

  test('all IDs should be unique', () => {
    const ids = contentStore.map(item => item.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });
});
