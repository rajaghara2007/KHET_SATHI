import { describe, it, expect } from 'vitest';
import en from '../i18n/en.json';
import hi from '../i18n/hi.json';
import gu from '../i18n/gu.json';
import mr from '../i18n/mr.json';

describe('Multilingual i18n Translation Skeletons', () => {
  it('should have matching top-level sections in all 4 languages', () => {
    const requiredSections = [
      'app_name',
      'common',
      'nav',
      'auth',
      'lang_screen',
      'dashboard',
      'crops',
      'ask',
      'follow_up',
      'guidance',
      'damage',
      'expert',
      'settings',
    ];

    for (const section of requiredSections) {
      expect(en).toHaveProperty(section);
      expect(hi).toHaveProperty(section);
      expect(gu).toHaveProperty(section);
      expect(mr).toHaveProperty(section);
    }
  });

  it('should correctly render native Indian language scripts', () => {
    expect(hi.app_name).toBe('खेतसाथी');
    expect(gu.app_name).toBe('ખેતસાથી');
    expect(mr.app_name).toBe('खेतसाथी');
    expect(en.app_name).toBe('KhetSathi');
  });
});
