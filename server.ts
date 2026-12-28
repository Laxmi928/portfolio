import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const CONTACT_TO_EMAIL = (
  process.env.CONTACT_TO_EMAIL || 'laxmisingh13651@gmail.com'
).trim();
const CONTACT_FROM_EMAIL = (
  process.env.CONTACT_FROM_EMAIL || 'Laxmi Portfolio <onboarding@resend.dev>'
).trim();

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (rateBuckets.get(ip) || []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }

  recent.push(now);
  rateBuckets.set(ip, recent);

  // Prevent unbounded growth of tracked IPs
  if (rateBuckets.size > 500) {
    for (const [key, timestamps] of rateBuckets.entries()) {
      const alive = timestamps.filter((ts) => ts > windowStart);
      if (alive.length === 0) {
        rateBuckets.delete(key);
      } else {
        rateBuckets.set(key, alive);
      }
    }
  }

  return false;
}

function sanitizeHeaderLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getVerifiedFormspreeEndpoint(): string | null {
  const raw = process.env.FORMSPREE_ENDPOINT?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'formspree.io' &&
      parsed.pathname.startsWith('/f/')
    ) {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

async function sendViaResend(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { ok: false, error: 'Resend API key is not configured.' };
  }

  const textBody = [
    `New portfolio message from ${payload.name} <${payload.email}>`,
    '',
    `Subject: ${payload.subject}`,
    '',
    payload.message,
  ].join('\n');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      reply_to: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      text: textBody,
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    console.error('Resend API error:', response.status, errText);
    return { ok: false, error: 'Email service rejected the request.' };
  }

  return { ok: true };
}

async function sendViaFormspree(
  endpoint: string,
  payload: { name: string; email: string; subject: string; message: string }
): Promise<{ ok: boolean; error?: string }> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    console.error('Formspree error:', response.status);
    return { ok: false, error: 'Email relay rejected the request.' };
  }

  return { ok: true };
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/contact/status', (_req: Request, res: Response) => {
    if (process.env.RESEND_API_KEY?.trim()) {
      res.json({ configured: true, mode: 'server', provider: 'resend' });
      return;
    }
    if (getVerifiedFormspreeEndpoint()) {
      res.json({ configured: true, mode: 'server', provider: 'formspree' });
      return;
    }
    res.json({
      configured: true,
      mode: 'browser',
      provider: 'formsubmit',
      recipient: CONTACT_TO_EMAIL,
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Silent honeypot for automated bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({
        ok: true,
        status: 'sent',
        message: 'Your message has been sent.',
      });
      return;
    }

    const rawName = typeof body.name === 'string' ? body.name : '';
    const rawEmail = typeof body.email === 'string' ? body.email : '';
    const rawSubject = typeof body.subject === 'string' ? body.subject : '';
    const rawMessage = typeof body.message === 'string' ? body.message : '';

    const name = sanitizeHeaderLine(rawName);
    const email = sanitizeHeaderLine(rawEmail);
    const subject = sanitizeHeaderLine(rawSubject);
    const message = rawMessage.trim();

    if (!name || name.length > 100) {
      res.status(400).json({ ok: false, error: 'Please provide a valid name (max 100 characters).' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (!subject || subject.length > 150) {
      res.status(400).json({ ok: false, error: 'Please add a subject (max 150 characters).' });
      return;
    }
    if (message.length < 10 || message.length > 4000) {
      res.status(400).json({
        ok: false,
        error: 'Please write a message between 10 and 4000 characters.',
      });
      return;
    }

    const payload = { name, email, subject, message };

    try {
      // 1. Direct Resend API if secret is configured
      if (process.env.RESEND_API_KEY?.trim()) {
        const result = await sendViaResend(payload);
        if (result.ok) {
          res.status(200).json({
            ok: true,
            status: 'sent',
            message: 'Your message has been sent directly to Laxmi.',
          });
          return;
        }
        res.status(502).json({
          ok: false,
          fallbackMailto: true,
          error: result.error || 'Email delivery failed. Please try again or use your email app.',
        });
        return;
      }

      // 2. Verified Formspree endpoint if configured
      const formspreeEndpoint = getVerifiedFormspreeEndpoint();
      if (formspreeEndpoint) {
        const result = await sendViaFormspree(formspreeEndpoint, payload);
        if (result.ok) {
          res.status(200).json({
            ok: true,
            status: 'sent',
            message: 'Your message has been sent directly to Laxmi.',
          });
          return;
        }
        res.status(502).json({
          ok: false,
          fallbackMailto: true,
          error: result.error || 'Email delivery failed. Please try again or use your email app.',
        });
        return;
      }

      // 3. No server email secret configured — let the browser submit directly without blocking the server
      res.status(200).json({
        ok: false,
        mode: 'browser',
        recipient: CONTACT_TO_EMAIL,
        fallbackMailto: true,
        error: 'Direct browser delivery should be used when no server email secret is configured.',
      });
    } catch (err) {
      const isTimeout =
        err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
      res.status(502).json({
        ok: false,
        fallbackMailto: true,
        error: isTimeout
          ? 'The email service took too long to respond. You can send via your email app below.'
          : 'Unable to reach the email delivery service right now. You can send via your email app below.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexPath = path.resolve(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server listening on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
