import { describe, it, expect } from 'vitest';
import { itemSchema, UNITS_OPTIONS } from './item.schema';


describe('itemSchema', () => {
  describe('valid data', () => {
    it('accepts valid item data', () => {
      const validData = {
        name: 'Test Item',
        unit: 'EACH' as const,
        laborUnitRate: 10
      };

      const result = itemSchema.safeParse(validData);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).toEqual(validData);
      }
    });

    it('accepts valid data with SQ-M unit', () => {
      const validData = {
        name: 'Floor Tile',
        unit: 'SQ-M' as const,
        laborUnitRate: 25.5
      };

      const result = itemSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('accepts labor unit rate as 0', () => {
      const validData = {
        name: 'Free Item',
        unit: 'EACH' as const,
        laborUnitRate: 0
      };

      const result = itemSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });
  });

  describe('invalid data', () => {
    it('rejects empty name', () => {
      const invalidData = {
        name: '',
        unit: 'EACH' as const,
        laborUnitRate: 10
      };

      const result = itemSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].path).toContain('name');
      }
    });

    it('rejects invalid unit', () => {
      const invalidData = {
        name: 'Test Item',
        unit: 'INVALID_UNIT' as string,
        laborUnitRate: 10
      };

      const result = itemSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].path).toContain('unit');
      }
    });

    it('rejects negative labor unit rate', () => {
      const invalidData = {
        name: 'Test Item',
        unit: 'EACH' as const,
        laborUnitRate: -5
      };

      const result = itemSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].path).toContain('laborUnitRate');
      }
    });

    it('rejects non-numeric labor unit rate', () => {
      const invalidData = {
        name: 'Test Item',
        unit: 'EACH' as const,
        laborUnitRate: 'invalid' as unknown as number
      };

      const result = itemSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe('UNITS_OPTIONS', () => {
    it('contains valid units', () => {
      expect(UNITS_OPTIONS).toContain('EACH');
      expect(UNITS_OPTIONS).toContain('SQ-M');
      expect(UNITS_OPTIONS).toHaveLength(2);
    });

    it('is readonly', () => {
      expect(() => {
        (UNITS_OPTIONS as unknown as string[]).push('INVALID');
      }).toThrow('Cannot add property'); 
      expect(UNITS_OPTIONS).not.toContain('INVALID'); 
    });
  });
});