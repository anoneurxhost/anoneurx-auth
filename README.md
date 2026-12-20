# Anoneurx Auth

Sign-in for every Anoneurx site, at **auth.anoneurx.com**.

| Path | What |
| --- | --- |
| `/`, `/login` | Sign in |
| `/signup` | Create an account |
| `/forgot` | Reset a password |
| `/blacklink` | Sign in to a Black Link server (talks to that server directly, no Anoneurx API) |

## Run

```bash
npm install
npm run dev        # http://localhost:5176
npm run typecheck
npm run build
```

## Accounts

Accounts need the API. Until `VITE_API_URL` is set at build time, submitting an account form
says the service isn't available. Black Link sign-in works either way.

A site sends visitors to `/?continue=<page>&state=<random>` and gets them back with the session
in the URL fragment. `src/lib/handBack.ts` describes the format and lists the sites allowed to
receive a session.

## Deploy

Every push to `main` publishes to GitHub Pages. DNS: `CNAME` record `auth` -> `anoneurxhost.github.io`.
The API must not use `auth.anoneurx.com`. Host it at `api.anoneurx.com`, which also serves `/auth/*`.
