export interface RateLimitEntry {
  timestamps: number[];
}

export class SlidingWindowRateLimiter {
  private readonly store = new Map<string, RateLimitEntry>();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(maxRequests = 5, windowMs = 10 * 60 * 1000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  public check(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
    const safeKey = key || 'unknown';
    const entry = this.store.get(safeKey) ?? { timestamps: [] };
    const cutoff = now - this.windowMs;
    const recent = entry.timestamps.filter((ts) => ts > cutoff);

    if (recent.length >= this.maxRequests) {
      const oldest = recent[0];
      const retryAfterSec = Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1000));
      this.store.set(safeKey, { timestamps: recent });
      return { allowed: false, retryAfterSec };
    }

    recent.push(now);
    this.store.set(safeKey, { timestamps: recent });

    // Light cleanup if map grows large
    if (this.store.size > 500) {
      for (const [k, v] of this.store.entries()) {
        if (v.timestamps.every((ts) => ts <= cutoff)) {
          this.store.delete(k);
        }
      }
    }

    return { allowed: true, retryAfterSec: 0 };
  }
}
