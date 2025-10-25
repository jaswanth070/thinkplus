import { redirect } from 'next/navigation';
import { readSession } from '@/lib/auth/session';
import LoginClient from './LoginClient';

export default async function LoginPage() {
  const session = await readSession();
  if (session) {
    redirect('/dashboard');
  }
  return <LoginClient />;
}
