import { ELEMENTS_1 } from './elements-1';
import { ELEMENTS_2 } from './elements-2';
import { ELEMENTS_3 } from './elements-3';
import { ELEMENTS_4 } from './elements-4';
import { FAMILY_MAP } from './families';
import type { ElementData } from './types';

export const ELEMENTS: readonly ElementData[] = [
  ...ELEMENTS_1,
  ...ELEMENTS_2,
  ...ELEMENTS_3,
  ...ELEMENTS_4,
].sort((a, b) => a.number - b.number);

export const ELEMENT_BY_NUMBER: ReadonlyMap<number, ElementData> = new Map(
  ELEMENTS.map((el) => [el.number, el]),
);

export const ELEMENT_BY_SYMBOL: ReadonlyMap<string, ElementData> = new Map(
  ELEMENTS.map((el) => [el.symbol.toLowerCase(), el]),
);

export function findElement(query: string): ElementData | undefined {
  const trimmed = query.trim();
  if (!trimmed) return undefined;
  const num = Number(trimmed);
  if (Number.isInteger(num) && ELEMENT_BY_NUMBER.has(num)) {
    return ELEMENT_BY_NUMBER.get(num);
  }
  return ELEMENT_BY_SYMBOL.get(trimmed.toLowerCase());
}

export function matchesSearch(el: ElementData, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  if (String(el.number) === q) return true;
  if (el.symbol.toLowerCase() === q) return true;
  const family = FAMILY_MAP[el.family];
  const haystack = [
    el.name,
    el.symbol,
    String(el.number),
    el.nickname,
    el.appearance,
    el.story,
    el.funFact,
    el.nameOrigin,
    el.state,
    family.kidName,
    family.scienceName,
    ...el.uses.map((u) => u.label),
  ]
    .join(' ')
    .toLowerCase();
  return q.split(/\s+/).every((token) => haystack.includes(token));
}

export interface QuizQuestion {
  target: ElementData;
  choices: ElementData[];
}

export function buildQuizQuestion(
  pool: readonly ElementData[],
  excludeNumbers: ReadonlySet<number> = new Set(),
  rng: () => number = Math.random,
): QuizQuestion {
  const candidates = pool.filter((el) => !excludeNumbers.has(el.number));
  const activePool = candidates.length > 0 ? candidates : pool;
  const target = activePool[Math.floor(rng() * activePool.length)];

  // Pick 2 fun distractors from the pool (prefer same state or family if possible, else any)
  const others = pool.filter((el) => el.number !== target.number);
  const picked: ElementData[] = [target];
  const used = new Set<number>([target.number]);

  while (picked.length < 3 && used.size < pool.length) {
    const pick = others[Math.floor(rng() * others.length)];
    if (!used.has(pick.number)) {
      used.add(pick.number);
      picked.push(pick);
    }
  }

  // Fisher-Yates shuffle
  for (let i = picked.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [picked[i], picked[j]] = [picked[j], picked[i]];
  }

  return { target, choices: picked };
}
