import { describe, expect, it } from 'vitest';
import { ELEMENTS, ELEMENT_BY_NUMBER, buildQuizQuestion, findElement, matchesSearch } from '../src/data/elements';
import { FAMILY_MAP } from '../src/data/families';
import { getElectronShells } from '../src/utils/shells';

describe('Intro2Elements dataset integrity', () => {
  it('contains all 118 elements numbered 1..118 without gaps', () => {
    expect(ELEMENTS).toHaveLength(118);
    ELEMENTS.forEach((el, idx) => {
      expect(el.number).toBe(idx + 1);
    });
  });

  it('has unique symbols, names, and periodic-table grid slots', () => {
    const symbols = new Set<string>();
    const names = new Set<string>();
    const positions = new Set<string>();

    for (const el of ELEMENTS) {
      expect(symbols.has(el.symbol)).toBe(false);
      expect(names.has(el.name)).toBe(false);
      symbols.add(el.symbol);
      names.add(el.name);

      expect([1, 2, 3, 4, 5, 6, 7, 9, 10]).toContain(el.row);
      expect(el.col).toBeGreaterThanOrEqual(1);
      expect(el.col).toBeLessThanOrEqual(18);
      const pos = `${el.row}:${el.col}`;
      expect(positions.has(pos)).toBe(false);
      positions.add(pos);

      if (el.number >= 57 && el.number <= 71) {
        expect(el.row).toBe(9);
        expect(el.col).toBe(el.number - 53);
      } else if (el.number >= 89 && el.number <= 103) {
        expect(el.row).toBe(10);
        expect(el.col).toBe(el.number - 85);
      }
    }
  });

  it('has exact electron shell totals matching every atomic number', () => {
    for (const el of ELEMENTS) {
      const shells = getElectronShells(el.number);
      expect(shells.length).toBeGreaterThanOrEqual(1);
      expect(shells.length).toBeLessThanOrEqual(7);
      const total = shells.reduce((sum, n) => sum + n, 0);
      expect(total).toBe(el.number);
    }
  });

  it('has complete kid-friendly stories, uses, fun facts, riddles, and valid buddies', () => {
    for (const el of ELEMENTS) {
      expect(FAMILY_MAP[el.family]).toBeDefined();
      expect(el.pronunciation.trim().length).toBeGreaterThan(1);
      expect(el.nickname.trim().length).toBeGreaterThan(3);
      expect(el.story.trim().length).toBeGreaterThan(40);
      expect(el.funFact.trim().length).toBeGreaterThan(20);
      expect(el.nameOrigin.trim().length).toBeGreaterThan(15);
      expect(el.riddle.trim().length).toBeGreaterThan(20);
      expect(el.uses).toHaveLength(3);
      for (const use of el.uses) {
        expect(use.icon.trim().length).toBeGreaterThan(0);
        expect(use.label.trim().length).toBeGreaterThan(3);
      }
      expect(el.buddies.length).toBeGreaterThanOrEqual(2);
      for (const buddyNum of el.buddies) {
        expect(buddyNum).not.toBe(el.number);
        expect(ELEMENT_BY_NUMBER.has(buddyNum)).toBe(true);
      }
    }
  });

  it('has exactly 2 liquid elements at room temperature (Bromine and Mercury)', () => {
    const liquids = ELEMENTS.filter((e) => e.state === 'liquid').map((e) => e.symbol);
    expect(liquids).toEqual(['Br', 'Hg']);
  });
});

describe('Search, lookup, and quiz helpers', () => {
  it('finds elements by number or symbol case-insensitively', () => {
    expect(findElement('79')?.name).toBe('Gold');
    expect(findElement('au')?.name).toBe('Gold');
    expect(findElement('He')?.number).toBe(2);
    expect(findElement('nope')).toBeUndefined();
  });

  it('matches kid-friendly everyday clue words', () => {
    expect(matchesSearch(ELEMENT_BY_NUMBER.get(19)!, 'banana')).toBe(true);
    expect(matchesSearch(ELEMENT_BY_NUMBER.get(2)!, 'balloon')).toBe(true);
    expect(matchesSearch(ELEMENT_BY_NUMBER.get(77)!, 'dinosaur')).toBe(true);
    expect(matchesSearch(ELEMENT_BY_NUMBER.get(6)!, 'diamond')).toBe(true);
    expect(matchesSearch(ELEMENT_BY_NUMBER.get(79)!, '79')).toBe(true);
  });

  it('builds valid 3-choice quiz questions containing the target', () => {
    const starters = ELEMENTS.filter((e) => e.kidFavorite);
    expect(starters.length).toBeGreaterThanOrEqual(15);
    const q = buildQuizQuestion(starters);
    expect(q.choices).toHaveLength(3);
    expect(q.choices.some((c) => c.number === q.target.number)).toBe(true);
    const uniqueIds = new Set(q.choices.map((c) => c.number));
    expect(uniqueIds.size).toBe(3);
  });
});
