export async function verifyTurnstile(
  token: string,
  secret: string,
  ip?: string | null
): Promise<boolean> {
  if (!token || !secret) return false;

  try {
    const params = new URLSearchParams({
      secret,
      response: token,
    });

    if (ip) {
      params.set('remoteip', ip);
    }

    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params,
      }
    );

    if (!res.ok) {
      console.error('Turnstile verification HTTP error:', res.status);
      return false;
    }

    const outcome = (await res.json()) as {
      success?: boolean;
      'error-codes'?: string[];
      hostname?: string;
      action?: string;
    };

    if (!outcome.success) {
      console.error('Turnstile verification failed:', outcome['error-codes']);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Turnstile verification request failed:', error);
    return false;
  }
}
