export type FixedWindowOptions = {
  limit: number;
  windowMs: number;
};

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  resetAt: number;
};

type Bucket = {
  count: number;
  resetAt: number;
};

export function createFixedWindowLimiter(options: FixedWindowOptions) {
  const buckets = new Map<string, Bucket>();

  return {
    check(key: string, nowMs = Date.now()): RateLimitResult {
      const existing = buckets.get(key);
      const bucket =
        !existing || nowMs >= existing.resetAt
          ? { count: 0, resetAt: nowMs + options.windowMs }
          : existing;

      if (bucket.count >= options.limit) {
        buckets.set(key, bucket);
        return {
          allowed: false,
          remaining: 0,
          resetAt: bucket.resetAt
        };
      }

      bucket.count += 1;
      buckets.set(key, bucket);

      return {
        allowed: true,
        remaining: Math.max(0, options.limit - bucket.count),
        resetAt: bucket.resetAt
      };
    },
    reset(key?: string) {
      if (key) {
        buckets.delete(key);
        return;
      }

      buckets.clear();
    }
  };
}
