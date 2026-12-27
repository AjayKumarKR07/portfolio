import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRoot = path.resolve(__dirname, '..', '..');

function parseOrigins(raw: string | undefined): string[] {
  if (!raw) return ['http://localhost:5173'];
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

const port = Number(process.env.PORT || 8080);

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number.isFinite(port) && port > 0 ? port : 8080,
  corsOrigins: parseOrigins(process.env.CORS_ORIGIN),
  serveStatic:
    process.env.SERVE_STATIC === 'true' || process.env.NODE_ENV === 'production',
  staticDir: process.env.STATIC_DIR
    ? path.resolve(process.env.STATIC_DIR)
    : path.resolve(backendRoot, '..', 'frontend', 'dist'),
  dataDir: process.env.DATA_DIR
    ? path.resolve(process.env.DATA_DIR)
    : path.resolve(backendRoot, 'data'),
  webhookUrl: process.env.WEBHOOK_URL?.trim() || '',
};
