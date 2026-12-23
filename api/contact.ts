import { validateContactSubmission } from '../src/lib/contactValidation';
import { sendContactEmail } from '../src/lib/sendContactEmail';
import { SlidingWindowRateLimiter } from '../src/utils/rateLimit';

interface VercelRequest {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: Record<string, unknown>) => void;
  setHeader: (name: string, value: string) => void;
}

const limiter = new SlidingWindowRateLimiter(5, 10 * 60 * 1000);

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp = Array.isArray(forwarded)
    ? forwarded[0]
    : (forwarded?.split(',')[0]?.trim() || 'unknown');

  const rate = limiter.check(clientIp);
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSec));
    res.status(429).json({
      error: `Too many enquiries submitted recently. Please wait ${rate.retryAfterSec} seconds and try again.`,
    });
    return;
  }

  const validation = validateContactSubmission(req.body);
  if (validation.isSpam) {
    res.status(400).json({ error: 'Unable to process submission.' });
    return;
  }

  if (!validation.valid || !validation.data) {
    res.status(400).json({
      error: 'Please check your form entries and try again.',
      errors: validation.errors,
    });
    return;
  }

  const result = await sendContactEmail(validation.data);

  if (result.status === 'not_configured') {
    res.status(503).json({
      code: 'EMAIL_PROVIDER_NOT_CONFIGURED',
      error:
        'Your enquiry passed validation, but Gmail SMTP is not configured yet. Set GMAIL_USER and GMAIL_APP_PASSWORD (and optionally CONTACT_TO_EMAIL) in Vercel Environment Variables.',
    });
    return;
  }

  if (result.status === 'failed') {
    res.status(502).json({
      error: 'Unable to deliver your message through Gmail SMTP. Please verify your account credentials and try again later.',
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: 'Your message has been delivered successfully. Thank you for reaching out.',
  });
}
