import { verifyTurnstile } from 'functions/_lib/turnstile';

interface Env {
  RESEND_API_KEY: string;
  APPLICATION_EMAIL_TO: string;
  APPLICATION_EMAIL_FROM: string;
  TURNSTILE_SECRET_KEY: string;
}

function json(data: object, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };

  return value.replace(/[&<>"']/g, (char: string): string => {
    return entities[char] ?? char;
  });
}

export async function onRequestPost({
  request,
  env,
}: {
  request: Request;
  env: Env;
}) {
  if (
    !env.RESEND_API_KEY ||
    !env.APPLICATION_EMAIL_TO ||
    !env.APPLICATION_EMAIL_FROM ||
    !env.TURNSTILE_SECRET_KEY
  ) {
    return json({ error: 'Email service is not configured.' }, 500);
  }

  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const privacy = body.privacy;
  const token = typeof body.token === 'string' ? body.token : '';

  if (!name || !email || !subject || !message || privacy !== true) {
    return json({ error: 'Please complete all required fields.' }, 400);
  }

  if (name.length < 3 || name.length > 120) {
    return json({ error: 'Please enter a valid name.' }, 400);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }

  if (company.length > 150 || subject.length > 150) {
    return json({ error: 'One or more fields are too long.' }, 400);
  }

  // Turnstile verification
  const ok = await verifyTurnstile(
    token,
    env.TURNSTILE_SECRET_KEY,
    request.headers.get('CF-Connecting-IP')
  );

  if (!ok) {
    return json(
      { error: 'Captcha verification failed. Please try again.' },
      400
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company || 'Not provided');
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');

  try {
    const verify = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET_KEY,
          response: token,
          remoteip: request.headers.get('CF-Connecting-IP') ?? '',
        }),
      }
    );

    const outcome = (await verify.json()) as { success?: boolean };

    if (!outcome.success) {
      return json(
        { error: 'Captcha verification failed. Please try again.' },
        400
      );
    }
  } catch {
    return json(
      { error: 'Unable to verify the captcha right now. Please try again.' },
      503
    );
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.APPLICATION_EMAIL_FROM,
        to: [env.APPLICATION_EMAIL_TO],
        reply_to: email,
        subject: `Website Contact: ${subject}`,
        html: `
          <h2>New Contact Form Message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Company:</strong> ${safeCompany}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <p><strong>Message:</strong><br>${safeMessage}</p>
        `,
      }),
    });

    if (!response.ok) {
      return json(
        { error: 'Unable to send your message right now. Please try again.' },
        502
      );
    }

    return json({ success: true });
  } catch {
    return json({ error: 'Email service is temporarily unavailable.' }, 500);
  }
}
