import { NextResponse } from 'next/server';
import { readSession } from '@/lib/auth/session';
import { getAdminAuth } from '@/firebase/admin';

export async function POST() {
  const session = await readSession();
  if (!session?.userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const token = await getAdminAuth().createCustomToken(session.userId);
    return NextResponse.json({ token });
  } catch (e) {
    console.error('Failed to mint custom token', e);
    return NextResponse.json({ error: 'Failed to mint token' }, { status: 500 });
  }
}
