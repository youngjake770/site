export async function verifyTurnstile(
  token: string,
  secret: string,
  ip?: string | null
): Promise<boolean> {
  if (!token) return false;

  const res = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret,
        response: token,
        remoteip: ip ?? '',
      }),
    }
  );

  const outcome = (await res.json()) as { success?: boolean };
  return outcome.success === true;
}
