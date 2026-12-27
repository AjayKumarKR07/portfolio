import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env.js';
import type { ConnectInput } from '../utils/validation.js';

export interface SavedInquiry extends ConnectInput {
  id: string;
  receivedAt: string;
}

/** Records visitor inquiries to structured logs, optional local disk, and optional webhook. */
export async function recordInquiry(input: ConnectInput): Promise<SavedInquiry> {
  const inquiry: SavedInquiry = {
    id: crypto.randomUUID().slice(0, 8),
    name: input.name,
    email: input.email,
    message: input.message,
    receivedAt: new Date().toISOString(),
  };

  // Structured stdout JSON integrates directly with Google Cloud Logging on Cloud Run.
  console.log(
    JSON.stringify({
      severity: 'INFO',
      event: 'portfolio_inquiry_received',
      id: inquiry.id,
      receivedAt: inquiry.receivedAt,
      hasMessage: Boolean(inquiry.message),
    }),
  );

  // Persist locally when running in a writable directory (non-fatal on stateless containers).
  try {
    await fs.mkdir(env.dataDir, { recursive: true });
    const logPath = path.join(env.dataDir, 'inquiries.ndjson');
    await fs.appendFile(logPath, `${JSON.stringify(inquiry)}\n`, 'utf8');
  } catch {
    // Intentionally non-fatal when running in ephemeral/read-only Cloud Run file systems.
  }

  if (env.webhookUrl) {
    try {
      await fetch(env.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry),
        signal: AbortSignal.timeout(5000),
      });
    } catch (err) {
      console.error('Webhook delivery failed:', err instanceof Error ? err.message : err);
    }
  }

  return inquiry;
}
