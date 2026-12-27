export interface ConnectInput {
  name: string;
  email: string;
  message: string;
}

export type ValidationResult =
  | { ok: true; data: ConnectInput }
  | { ok: false; error: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validates and normalizes incoming connect-form submissions. */
export function validateConnectInput(rawBody: unknown): ValidationResult {
  if (!rawBody || typeof rawBody !== 'object') {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }

  const record = rawBody as Record<string, unknown>;
  const name = typeof record.name === 'string' ? record.name.trim() : '';
  const email = typeof record.email === 'string' ? record.email.trim().toLowerCase() : '';
  const message = typeof record.message === 'string' ? record.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: 'Please enter a valid name (2–100 characters).' };
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  if (message.length > 2000) {
    return { ok: false, error: 'Message must be 2000 characters or fewer.' };
  }

  return { ok: true, data: { name, email, message } };
}
