import { describe, expect, it } from 'vitest';
import { lede, normalize, shortName } from '../lib/text';

describe('lede', () => {
  it('keeps the first sentence', () => {
    expect(lede('Quinoa was domesticated in the Andes around Lake Titicaca long ago. It spread later.')).toBe('Quinoa was domesticated in the Andes around Lake Titicaca long ago.');
  });
  it('does not end a sentence at an abbreviation followed by a number', () => {
    expect(lede('Maize was domesticated in c. 7000 BCE in the Balsas valley of Mexico. Then it spread.')).toBe('Maize was domesticated in c. 7000 BCE in the Balsas valley of Mexico.');
  });
  it('cuts a very long first sentence at its semicolon', () => {
    const t = `Allspice is the dried berry of a Caribbean evergreen; ${'and more words '.repeat(12)}end. Next.`;
    expect(lede(t)).toBe('Allspice is the dried berry of a Caribbean evergreen.');
  });
});

describe('names', () => {
  it('drops a trailing parenthesis', () => expect(shortName('Huacatay (Peruvian black mint)')).toBe('Huacatay'));
  it('matches without accents or case', () => expect(normalize('Jícama Ñ')).toBe('jicama n'));
});
