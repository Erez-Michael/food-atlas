import type { CategoryId, Food } from '@/lib/foods';

export function startAtlas(options: {
  foods: Food[];
  categories: ReadonlyArray<readonly [CategoryId, string]>;
}): void;
