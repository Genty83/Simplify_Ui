// Copyright (c) 2026 Craig Gent. All rights reserved.

// [1]: CLAMP -----------------------------------------------------------------

/**
 * @description Constrains a numeric value within an inclusive range.
 *
 * @param value - The numeric value to constrain.
 * @param min - The minimum permitted value.
 * @param max - The maximum permitted value.
 * @returns The value constrained within the specified range.
 * @throws {RangeError} If the minimum is greater than the maximum.
 */
export function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    throw new RangeError("Minimum cannot be greater than maximum.");
  }

  return Math.min(Math.max(value, min), max);
}
