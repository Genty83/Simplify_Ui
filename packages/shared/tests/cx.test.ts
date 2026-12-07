// Copyright (c) 2026 Craig Gent. All rights reserved.

import { describe, expect, it } from "vitest";
import { cx } from "../src/cx";

// [1]: CX --------------------------------------------------------------------

describe("cx", () => {
  it("returns a single class name unchanged", () => {
    expect(cx("button")).toBe("button");
  });

  it("combines multiple class names with spaces", () => {
    expect(cx("button", "button-primary")).toBe("button button-primary");
  });

  it("includes conditional class names when truthy", () => {
    const isActive = true;

    expect(cx("button", isActive && "button-active")).toBe("button button-active");
  });

  it("ignores false values", () => {
    expect(cx("button", false)).toBe("button");
  });

  it("ignores null and undefined values", () => {
    expect(cx("button", null, undefined)).toBe("button");
  });

  it("ignores empty strings", () => {
    expect(cx("button", "")).toBe("button");
  });

  it("preserves the original class name order", () => {
    expect(cx("button", "button-primary", "button-active")).toBe(
      "button button-primary button-active",
    );
  });

  it("returns an empty string when no class names are provided", () => {
    expect(cx()).toBe("");
  });
});
