// Copyright (c) 2026 Craig Gent. All rights reserved.

import { describe, expect, it } from "vitest";
import { clamp } from "../src/math";

// [1]: CLAMP -----------------------------------------------------------------

describe("clamp", () => {
  it("returns the minimum when the value is below the range", () => {
    expect(clamp(2, 5, 10)).toBe(5);
  });

  it("returns the maximum when the value is above the range", () => {
    expect(clamp(15, 5, 10)).toBe(10);
  });

  it("returns the original value when within the range", () => {
    expect(clamp(7, 5, 10)).toBe(7);
  });

  it("allows values equal to either boundary", () => {
    expect(clamp(5, 5, 10)).toBe(5);
    expect(clamp(10, 5, 10)).toBe(10);
  });

  it("returns the boundary when minimum and maximum are equal", () => {
    expect(clamp(7, 5, 5)).toBe(5);
  });

  it("throws a RangeError when minimum exceeds maximum", () => {
    expect(() => clamp(7, 10, 5)).toThrow(RangeError);
  });

  it("propagates NaN values", () => {
    expect(clamp(Number.NaN, 5, 10)).toBeNaN();
  });

  it("clamps infinite values correctly", () => {
    expect(clamp(Number.POSITIVE_INFINITY, 5, 10)).toBe(10);
    expect(clamp(Number.NEGATIVE_INFINITY, 5, 10)).toBe(5);
  });
});
