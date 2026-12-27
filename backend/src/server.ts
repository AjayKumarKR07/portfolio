import { createApp } from './app.js';
import { env } from './config/env.js';

const app = createApp();

// Bind 0.0.0.0 so Google Cloud Run health checks can reach the container port.
const server = app.listen(env.port, '0.0.0.0', () => {
  console.log(
    JSON.stringify({
      severity: 'INFO',
      event: 'server_started',
      port: env.port,
      nodeEnv: env.nodeEnv,
      serveStatic: env.serveStatic,
    }),
  );
});

function shutdown(signal: string) {
  console.log(`Received ${signal}, shutting down gracefully...`);
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
