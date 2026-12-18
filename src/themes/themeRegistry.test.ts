import { describe, expect, it } from 'vitest';
import { DESIGN_IDS, isDesignId, themeRegistry } from './themeRegistry';

describe('themeRegistry', () => {
  it('registers the three designs with a name and description', () => {
    expect(DESIGN_IDS).toEqual(['aurora', 'bosque', 'neon']);
    for (const id of DESIGN_IDS) {
      expect(themeRegistry[id].id).toBe(id);
      expect(themeRegistry[id].name).not.toBe('');
      expect(themeRegistry[id].description).not.toBe('');
    }
  });

  it('recognises only registered design ids', () => {
    expect(isDesignId('aurora')).toBe(true);
    expect(isDesignId('neon')).toBe(true);
    expect(isDesignId('Aurora')).toBe(false);
    expect(isDesignId('toString')).toBe(false);
    expect(isDesignId('__proto__')).toBe(false);
    expect(isDesignId(1)).toBe(false);
    expect(isDesignId(undefined)).toBe(false);
  });
});
