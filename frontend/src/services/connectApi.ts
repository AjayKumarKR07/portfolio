export interface ConnectPayload {
  name: string;
  email: string;
  message?: string;
}

export interface ConnectResponse {
  ok: boolean;
  id: string;
  receivedAt: string;
}

const API_BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

/** Sends a visitor inquiry to the backend /api/connect endpoint. */
export async function submitConnectForm(payload: ConnectPayload): Promise<ConnectResponse> {
  const response = await fetch(`${API_BASE}/api/connect`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({}))) as Partial<ConnectResponse> & {
    error?: string;
  };

  if (!response.ok || !data.ok) {
    throw new Error(data.error ?? 'Unable to send inquiry right now.');
  }

  return {
    ok: true,
    id: data.id ?? '',
    receivedAt: data.receivedAt ?? new Date().toISOString(),
  };
}
