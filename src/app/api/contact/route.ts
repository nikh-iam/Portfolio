import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';
import { getRecipientEmail, getRequiredServerEnv } from '@/lib/env';

const MAX_NAME_LENGTH = 80;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 3000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SEND_TIMEOUT_MS = 10000;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
};

type ContactResponse = {
  success: boolean;
  message: string;
};

function jsonResponse(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status });
}

function sanitizeText(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function escapeHtml(text: string) {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };

  return text.replace(/[&<>"']/g, (match) => map[match]);
}

function validatePayload(payload: ContactPayload) {
  const name = sanitizeText(payload.name);
  const email = sanitizeText(payload.email).toLowerCase();
  const message = sanitizeText(payload.message);
  const website = sanitizeText(payload.website);

  if (website) {
    return { ok: true as const, spam: true as const, name, email, message };
  }

  if (!name || !email || !message) {
    return { ok: false as const, error: 'Please complete every required field.' };
  }

  if (name.length > MAX_NAME_LENGTH) {
    return { ok: false as const, error: 'Name is too long.' };
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return { ok: false as const, error: 'Please enter a valid email address.' };
  }

  if (message.length < MIN_MESSAGE_LENGTH) {
    return { ok: false as const, error: 'Message is too short.' };
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return { ok: false as const, error: 'Message is too long.' };
  }

  return { ok: true as const, spam: false as const, name, email, message };
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number) {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => {
      windowlessSetTimeout(() => reject(new Error('Request timed out')), timeoutMs);
    }),
  ]);
}

function windowlessSetTimeout(callback: () => void, timeoutMs: number) {
  return setTimeout(callback, timeoutMs);
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get('content-type') || '';

  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse({ success: false, message: 'Unsupported request format.' }, 415);
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return jsonResponse({ success: false, message: 'Malformed request body.' }, 400);
  }

  const validation = validatePayload(payload);
  if (!validation.ok) {
    return jsonResponse({ success: false, message: validation.error }, 400);
  }

  if (validation.spam) {
    return jsonResponse({ success: true, message: 'Message sent.' }, 200);
  }

  const recipientEmail = getRecipientEmail();
  if (!recipientEmail) {
    return jsonResponse({ success: false, message: 'Contact service is not configured.' }, 503);
  }

  let resend: Resend;
  try {
    resend = new Resend(getRequiredServerEnv('RESEND_API_KEY'));
  } catch {
    return jsonResponse({ success: false, message: 'Contact service is not configured.' }, 503);
  }

  const safeName = escapeHtml(validation.name);
  const safeEmail = escapeHtml(validation.email);
  const safeMessage = escapeHtml(validation.message);

  try {
    const result = await withTimeout(
      resend.emails.send({
        from: 'Nikhil Portfolio <onboarding@resend.dev>',
        to: recipientEmail,
        replyTo: validation.email,
        subject: `Portfolio message from ${validation.name}`,
        html: `
          <div style="font-family:Arial,sans-serif;color:#111;line-height:1.6">
            <p style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#ff3b1f">Portfolio contact</p>
            <h1 style="font-size:24px;margin:0 0 16px">New message from ${safeName}</h1>
            <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
            <p><strong>Message:</strong></p>
            <div style="white-space:pre-wrap;border-top:1px solid #ddd;padding-top:16px">${safeMessage}</div>
          </div>
        `,
      }),
      SEND_TIMEOUT_MS
    );

    if (result.error) {
      console.error('Resend contact send failed');
      return jsonResponse({ success: false, message: 'Could not send message.' }, 502);
    }

    return jsonResponse({ success: true, message: 'Message sent.' }, 200);
  } catch {
    console.error('Contact request failed');
    return jsonResponse({ success: false, message: 'Could not send message.' }, 502);
  }
}
