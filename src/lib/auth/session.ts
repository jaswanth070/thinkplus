// Simple HMAC-signed session cookie utilities for Node runtime
// Store minimal user info and verify integrity with a server secret

import { cookies } from 'next/headers';
import crypto from 'node:crypto';

const COOKIE_NAME = 'tp_session';
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSecret() {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || 'dev-secret-change-me';
  return secret;
}

function base64url(input: Buffer | string) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function sign(data: string, secret: string) {
  return base64url(crypto.createHmac('sha256', secret).update(data).digest());
}

export type SessionUser = {
  userId: string;
  email?: string | null;
  name?: string | null;
};

export async function createSession(user: SessionUser) {
  const secret = getSecret();
  const body = base64url(Buffer.from(JSON.stringify(user)));
  const signature = sign(body, secret);
  const value = `${body}.${signature}`;

  const jar = await cookies();
  jar.set(COOKIE_NAME, value, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function readSession(): Promise<SessionUser | null> {
  const jar = await cookies();
  const cookie = jar.get(COOKIE_NAME)?.value;
  if (!cookie) return null;
  const [body, signature] = cookie.split('.');
  if (!body || !signature) return null;

  const expected = sign(body, getSecret());
  if (signature !== expected) return null;

  try {
    const json = Buffer.from(body.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
    const user = JSON.parse(json.toString());
    if (!user || typeof user.userId !== 'string') return null;
    return user as SessionUser;
  } catch {
    return null;
  }
}

export async function destroySession() {
  // Overwrite cookie with immediate expiration
  const jar = await cookies();
  jar.set(COOKIE_NAME, '', {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}
