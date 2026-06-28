import { describe, expect, it } from "vitest";
import { createFixedWindowLimiter } from "../rate-limit";

describe("rate limiting", () => {
  it("limits new account actions within a fixed window", () => {
    const limiter = createFixedWindowLimiter({ limit: 2, windowMs: 1_000 });

    expect(limiter.check("user-a", 0).allowed).toBe(true);
    expect(limiter.check("user-a", 200).allowed).toBe(true);
    expect(limiter.check("user-a", 400).allowed).toBe(false);
    expect(limiter.check("user-a", 1_200).allowed).toBe(true);
  });
});
