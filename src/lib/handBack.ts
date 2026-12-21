/**
 * Returns a signed-in visitor to the Anoneurx site that sent them here:
 *
 *   https://auth.anoneurx.com/?continue=<page>&state=<random>
 *     -> <page>#anx=<base64url(JSON { v, token, user, state, exp })>
 *
 * - Only the sites below may receive a session.
 * - The session travels in the URL fragment, which browsers never send to a server.
 * - The receiving site made `state` itself and rejects a session that doesn't carry it back,
 *   so nobody can sign a visitor in to an account that isn't theirs.
 *
 * Keep the format in sync with src/lib/authHandoff.ts in the website repo.
 */
import { DASHBOARDS } from "./config";

const SITES = [
  "https://anoneurx.com",
  "https://www.anoneurx.com",
  "https://dashboards.anoneurx.com",
  "https://opensource.anoneurx.com",
  "https://university.anoneurx.com",
  "https://blackwall.anoneurx.com",
  "https://docs.anoneurx.com",
  "https://support.anoneurx.com",
  "https://feedback.anoneurx.com",
  "https://benchmark.anoneurx.com",
  "https://careers.anoneurx.com",
  "https://lab.anoneurx.com",
  "https://research.anoneurx.com",
  "https://blogs.anoneurx.com",
  "https://magic.anoneurx.com",
  "https://aegis.anoneurx.com",
  "https://astra.anoneurx.com",
  "https://shield.anoneurx.com",
];

export interface Session {
  token: string;
  user: Record<string, unknown>;
}

/** The page to return to, or null when it isn't one of our sites. */
export const allowedTarget = (raw: string | null): URL | null => {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.username || url.password) return null;
    if (SITES.includes(url.origin)) return url;
    if (import.meta.env.DEV && url.protocol === "http:" && url.hostname === "localhost") return url;
  } catch {
    /* not a URL */
  }
  return null;
};

const toBase64Url = (text: string) => {
  let bin = "";
  new TextEncoder().encode(text).forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

export const handBack = ({ token, user }: Session, params: URLSearchParams) => {
  const target = allowedTarget(params.get("continue"));
  const state = params.get("state");
  if (!target || !state) {
    window.location.replace(DASHBOARDS);
    return;
  }
  target.hash = `anx=${toBase64Url(JSON.stringify({ v: 1, token, user, state, exp: Date.now() + 60_000 }))}`;
  // replace(): this page, and the token, don't stay in the back button.
  window.location.replace(target.toString());
};
