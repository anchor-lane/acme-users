import express from 'express';

const users = [
  { id: 1, name: 'Asha', role: 'admin' },
  { id: 2, name: 'Ben', role: 'editor' },
  { id: 3, name: 'Chen', role: 'viewer' },
];

export function createApp({ apiKey, greeting = 'Users of acme' }) {
  const app = express();
  app.disable('x-powered-by');

  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      console.log(
        JSON.stringify({
          time: new Date().toISOString(),
          method: req.method,
          path: req.path,
          status: res.statusCode,
          ms: Date.now() - start,
        }),
      );
    });
    next();
  });

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.get('/', (_req, res) => res.json({ service: 'acme-users', greeting }));

  // The list needs the key from the USERS_API_KEY setting.
  app.get('/users', (req, res) => {
    if (!apiKey || req.get('x-api-key') !== apiKey) {
      return res.status(401).json({ error: 'Send the API key in x-api-key' });
    }
    return res.json(users);
  });

  return app;
}
