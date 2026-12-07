// Copyright (c) 2026 Craig Gent. All rights reserved.

/**
 * A value accepted by {@link cx}. Falsy values are ignored.
 */
export type ClassValue = string | false | null | undefined;

// [1]: CX --------------------------------------------------------------------

/**
 * Combines class names into a single space-separated string, ignoring falsy values.
 *
 * @param classNames - The class names to combine.
 * @returns A space-separated string of class names.
 *
 * @example
 * ```ts
 * cx('btn', isActive && 'btn-active', undefined); // 'btn btn-active'
 * ```
 */
export function cx(...classNames: ClassValue[]): string {
  return classNames.filter(Boolean).join(" ");
}
