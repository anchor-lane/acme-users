import { createApp } from './app.js';

const { PORT = '3000', USERS_API_KEY: apiKey, GREETING: greeting } = process.env;

const server = createApp({ apiKey, greeting }).listen(Number(PORT), () => {
  console.log(JSON.stringify({ message: `listening on ${PORT}` }));
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
