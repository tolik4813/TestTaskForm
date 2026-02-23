import { describe, it, expect } from 'vitest';
import { generateItemId } from './generateId';


describe('generateItemId', () => {
  it('returns a string', () => {
    const id = generateItemId();
    expect(typeof id).toBe('string');
  });

  it('returns unique IDs', () => {
    const id1 = generateItemId();
    const id2 = generateItemId();
    expect(id1).not.toBe(id2);
  });

  it('has reasonable length', () => {
    const id = generateItemId();
    expect(id.length).toBeGreaterThan(10);
  });

  it('generates valid IDs consistently', () => {
    for (let i = 0; i < 10; i++) {
      const id = generateItemId();
      expect(typeof id).toBe('string');
      expect(id.length).toBeGreaterThan(0);
    }
  });
});