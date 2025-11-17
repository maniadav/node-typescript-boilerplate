import {
  generateRandomString,
  sleep,
  isEmpty,
} from '../src/utils/helpers';

describe('Helper Functions', () => {
  describe('generateRandomString', () => {
    it('should generate a random string of default length 32', () => {
      const result = generateRandomString();
      expect(result).toHaveLength(64); // hex string is 2x the byte length
      expect(typeof result).toBe('string');
    });

    it('should generate a random string of specified length', () => {
      const result = generateRandomString(16);
      expect(result).toHaveLength(32); // hex string is 2x the byte length
    });
  });

  describe('sleep', () => {
    it('should pause execution for specified time', async () => {
      const start = Date.now();
      await sleep(100);
      const end = Date.now();
      expect(end - start).toBeGreaterThanOrEqual(95); // Allow some timing variance
    });
  });

  describe('isEmpty', () => {
    it('should return true for empty values', () => {
      expect(isEmpty(null)).toBe(true);
      expect(isEmpty(undefined)).toBe(true);
      expect(isEmpty('')).toBe(true);
      expect(isEmpty('   ')).toBe(true);
      expect(isEmpty([])).toBe(true);
      expect(isEmpty({})).toBe(true);
    });

    it('should return false for non-empty values', () => {
      expect(isEmpty('hello')).toBe(false);
      expect(isEmpty([1])).toBe(false);
      expect(isEmpty({ key: 'value' })).toBe(false);
      expect(isEmpty(0)).toBe(false);
      expect(isEmpty(false)).toBe(false);
    });
  });
});
