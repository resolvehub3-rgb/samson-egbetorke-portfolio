import assert from 'node:assert/strict';
import test from 'node:test';
import { SlidingWindowRateLimiter } from './rateLimit';

test('allows requests up to limit and blocks subsequent ones within window', () => {
  const limiter = new SlidingWindowRateLimiter(3, 60_000);
  const t0 = 1_000_000;

  assert.equal(limiter.check('1.2.3.4', t0).allowed, true);
  assert.equal(limiter.check('1.2.3.4', t0 + 1000).allowed, true);
  assert.equal(limiter.check('1.2.3.4', t0 + 2000).allowed, true);

  const blocked = limiter.check('1.2.3.4', t0 + 3000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec > 0);

  // Different IP remains allowed
  assert.equal(limiter.check('5.6.7.8', t0 + 3000).allowed, true);

  // Allowed again after window expires
  assert.equal(limiter.check('1.2.3.4', t0 + 61_000).allowed, true);
});
