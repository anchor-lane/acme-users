# acme-users

A small Express API of the example team `acme`. It stands for a service that a team already has: it
has its own Dockerfile and pipeline, and it knows nothing about
[Anchorlane](https://github.com/anchor-lane/anchorlane). Anchorlane runs its ready-made image
through [Bring your own app](https://github.com/anchor-lane/anchorlane/blob/main/docs/byo/onboarding-guide.md),
without a change to this code.

| | |
|---|---|
| Port | `PORT`, default `3000` |
| Health | `GET /health` |
| API | `GET /users`, with the key from `USERS_API_KEY` in the header `x-api-key` |
| Settings | `GREETING` (plain), `USERS_API_KEY` (secret) |
| Metrics | None. Anchorlane measures the requests from outside. |

Run it: `npm ci && USERS_API_KEY=dev-only npm start`. Test it: `npm test`.

A tag such as `v1.0.0` publishes the private image `ghcr.io/anchor-lane/acme-users:1.0.0`.
