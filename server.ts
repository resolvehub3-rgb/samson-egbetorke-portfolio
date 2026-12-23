import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { validateContactSubmission } from './src/lib/contactValidation';
import { sendContactEmail } from './src/lib/sendContactEmail';
import { SlidingWindowRateLimiter } from './src/utils/rateLimit';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = fs.existsSync(path.resolve(__dirname, 'dist'))
  ? __dirname
  : path.resolve(__dirname, '..');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

app.use(express.json({ limit: '32kb' }));

const contactLimiter = new SlidingWindowRateLimiter(5, 10 * 60 * 1000);

app.post('/api/contact', async (req: Request, res: Response) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  const rate = contactLimiter.check(clientIp);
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
        'Your enquiry passed validation, but Gmail SMTP is not configured on this server yet. Set GMAIL_USER and GMAIL_APP_PASSWORD (and optionally CONTACT_TO_EMAIL) in environment variables to enable live delivery.',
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
});

app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(projectRoot, 'dist');
    app.use(express.static(distPath, { maxAge: '1d' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
