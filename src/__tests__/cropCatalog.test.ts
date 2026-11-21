import { describe, it, expect } from 'vitest';
import { CROPS_CATALOG } from '../lib/cropCatalog';

describe('Crops Catalog Integrity', () => {
  it('should contain at least 15 major Indian crops', () => {
    expect(CROPS_CATALOG.length).toBeGreaterThanOrEqual(15);
  });

  it('should have localized names in all 4 supported languages for every crop', () => {
    for (const crop of CROPS_CATALOG) {
      expect(crop.slug).toBeTruthy();
      expect(crop.names.en).toBeTruthy();
      expect(crop.names.hi).toBeTruthy();
      expect(crop.names.gu).toBeTruthy();
      expect(crop.names.mr).toBeTruthy();
      expect(crop.category).toBeTruthy();
    }
  });

  it('should contain staple crops: Cotton, Wheat, Rice, Groundnut, Soybean', () => {
    const slugs = CROPS_CATALOG.map((c) => c.slug);
    expect(slugs).toContain('cotton');
    expect(slugs).toContain('wheat');
    expect(slugs).toContain('rice');
    expect(slugs).toContain('groundnut');
    expect(slugs).toContain('soybean');
  });
});
