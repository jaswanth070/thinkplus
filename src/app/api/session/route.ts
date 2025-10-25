import { NextResponse } from 'next/server';
import { readSession } from '@/lib/auth/session';

export async function GET() {
  const session = await readSession();
  return NextResponse.json({
    loggedIn: Boolean(session),
    user: session ? { userId: session.userId, email: session.email ?? null, name: session.name ?? null } : null,
  });
}
