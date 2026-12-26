import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createApp } from './app.js';

let server;
let url;
before(async () => {
  server = createApp({ apiKey: 'test-key' }).listen(0);
  await new Promise(resolve => server.once('listening', resolve));
  url = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

test('is healthy without a login', async () => {
  assert.equal((await fetch(`${url}/health`)).status, 200);
});

test('lists users only with the key', async () => {
  assert.equal((await fetch(`${url}/users`)).status, 401);
  const ok = await fetch(`${url}/users`, { headers: { 'x-api-key': 'test-key' } });
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).length, 3);
});
