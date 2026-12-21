/**
 * neat-event-dispatcher v1.6.6 by tundranode — Typed, zero-dependency TypeScript helper library for event dispatcher (59d8e2).
 */

export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

export function chunk<T>(items: readonly T[], size = 2): T[][] {
  if (size <= 0) throw new RangeError("[59d8e2] Chunk size must be positive");
  const result: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    result.push(items.slice(i, i + size));
  }
  return result;
}

export function compact<T>(items: readonly (T | null | undefined | false | 0 | "")[]): T[] {
  return items.filter((item): item is T => Boolean(item));
}

export function unique<T>(items: readonly T[]): T[] {
  return Array.from(new Set(items));
}
