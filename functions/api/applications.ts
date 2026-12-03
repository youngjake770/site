import { verifyTurnstile } from '../_lib/turnstile';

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
      'Cache-Control': 'no-store',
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

  return value.replace(/[&<>"']/g, (char) => entities[char] ?? char);
}

function toBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;

  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }

  return btoa(binary);
}

export async function onRequestPost({
  request,
  env,
}: {
  request: Request;
  env: Env;
}) {
  try {
    if (
      !env.RESEND_API_KEY ||
      !env.APPLICATION_EMAIL_TO ||
      !env.APPLICATION_EMAIL_FROM ||
      !env.TURNSTILE_SECRET_KEY
    ) {
      console.error('Application service configuration is incomplete.');

      return json({ error: 'Application service is not configured.' }, 500);
    }

    const form = await request.formData();
    const token = String(form.get('token') ?? '');

    const fullName = String(form.get('fullName') || '').trim();
    const email = String(form.get('email') || '').trim();
    const phone = String(form.get('phone') || '').trim();
    const linkedin = String(form.get('linkedin') || '').trim();
    const position = String(form.get('position') || '').trim();
    const location = String(form.get('location') || '').trim();

    // Honeypot spam protection
    const website = String(form.get('website') || '').trim();

    if (website) {
      return json({ success: true });
    }

    // Required fields
    if (!fullName || !email || !phone || !position || !location) {
      return json({ error: 'Please complete all required fields.' }, 400);
    }

    // Privacy Policy acknowledgment
    const privacyConsent = form.get('privacyConsent');

    if (privacyConsent !== 'accepted') {
      return json(
        { error: 'Please accept the Privacy Policy before submitting.' },
        400
      );
    }

    // Email validation
    const phoneDigits = phone.replace(/\D/g, '');

    if (
      !/^[+()\d\s.-]+$/.test(phone) ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      return json({ error: 'Please enter a valid phone number.' }, 400);
    }

    if (fullName.length < 2 || location.length < 2) {
      return json({ error: 'Please check your name and location.' }, 400);
    }

    // Field length validation
    if (
      fullName.length > 150 ||
      email.length > 254 ||
      phone.length > 50 ||
      position.length > 150 ||
      location.length > 150 ||
      linkedin.length > 500
    ) {
      return json({ error: 'One or more fields are too long.' }, 400);
    }

    // LinkedIn validation
    // LinkedIn validation
    if (linkedin) {
      try {
        const url = new URL(linkedin);

        if (
          url.protocol !== 'https:' ||
          !['linkedin.com', 'www.linkedin.com'].includes(url.hostname) ||
          !/^\/(in|pub)\/[^/]+\/?$/.test(url.pathname)
        ) {
          return json(
            { error: 'Please enter a valid LinkedIn profile URL.' },
            400
          );
        }
      } catch {
        return json(
          { error: 'Please enter a valid LinkedIn profile URL.' },
          400
        );
      }
    }

    // Location format validation
    const locationParts = location.split(',').map((part) => part.trim());

    if (locationParts.length < 2 || locationParts.some((part) => !part)) {
      return json(
        { error: 'Please enter your location in City, Country format.' },
        400
      );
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

    const resume = form.get('resume');

    const attachments: Array<{
      filename: string;
      content: string;
      content_type: string;
    }> = [];

    if (resume instanceof File && resume.size > 0) {
      const allowedTypes: Record<string, string> = {
        pdf: 'application/pdf',
        doc: 'application/msword',
        docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      };

      const extension = resume.name.split('.').pop()?.toLowerCase() || '';
      const expectedType = allowedTypes[extension];

      if (!expectedType || (resume.type && resume.type !== expectedType)) {
        return json(
          { error: 'Please upload a PDF, DOC, or DOCX resume.' },
          400
        );
      }

      if (resume.size > 5 * 1024 * 1024) {
        return json({ error: 'Your resume must be 5 MB or smaller.' }, 400);
      }

      attachments.push({
        filename: resume.name.replace(/[^\w.-]/g, '_'),
        content: toBase64(new Uint8Array(await resume.arrayBuffer())),
        content_type: expectedType,
      });
    } else if (resume && !(resume instanceof File)) {
      return json({ error: 'Invalid resume attachment.' }, 400);
    }

    const details: [string, string][] = [
      ['Full name', fullName],
      ['Email address', email],
      ['Phone number', phone],
      ['Location', location],
      ['LinkedIn', linkedin || 'Not provided'],
      ['Position applied for', position],
      ['Privacy Policy acknowledgment', 'Accepted'],
    ];

    const html = `
      <h2>New Job Application</h2>

      <table cellpadding="8" cellspacing="0" border="1"
        style="border-collapse:collapse;border-color:#ddd;">
        ${details
          .map(
            ([label, value]) => `
          <tr>
            <td><strong>${escapeHtml(label)}</strong></td>
            <td>${escapeHtml(value)}</td>
          </tr>
        `
          )
          .join('')}
      </table>

      <p>Resume: ${attachments.length ? 'Attached' : 'Not provided'}</p>
    `;

    const safeName = fullName.replace(/[\r\n]+/g, ' ');
    const safePosition = position.replace(/[\r\n]+/g, ' ');

    const emailPayload: Record<string, unknown> = {
      from: env.APPLICATION_EMAIL_FROM,
      to: [env.APPLICATION_EMAIL_TO],
      reply_to: [email],
      subject: `New Application: ${safePosition} - ${safeName}`,
      html,
    };

    if (attachments.length > 0) {
      emailPayload.attachments = attachments;
    }

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailPayload),
    });

    if (!resendResponse.ok) {
      const error = await resendResponse.text();
      console.error('Resend error:', error);

      return json(
        { error: 'Unable to send your application. Please try again.' },
        502
      );
    }

    return json({ success: true });
  } catch (error) {
    console.error('Application submission error:', error);

    return json({ error: 'Something went wrong. Please try again.' }, 500);
  }
}
