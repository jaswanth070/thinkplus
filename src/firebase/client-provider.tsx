'use client';

import React, { useState, useEffect, type ReactNode } from 'react';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import { signInWithCustomToken, signOut } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

interface FirebaseServices {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const [firebaseServices, setFirebaseServices] = useState<FirebaseServices | null>(null);

  useEffect(() => {
    // Initialize Firebase on the client side, once the component has mounted.
    // This avoids hydration mismatches.
    setFirebaseServices(initializeFirebase());
  }, []); // Empty dependency array ensures this runs only once on mount

  // Reconcile Firebase client auth with cookie session
  useEffect(() => {
    let ignore = false;
    (async () => {
      if (!firebaseServices) return;
      try {
        const res = await fetch('/api/session', { cache: 'no-store' });
        const data = res.ok ? await res.json() : { loggedIn: false };
        const shouldBeLoggedIn = Boolean(data?.loggedIn);
        const currentUser = firebaseServices.auth.currentUser;
        if (shouldBeLoggedIn && !currentUser) {
          // Obtain a custom token and sign in silently
          const tRes = await fetch('/api/auth/custom-token', { method: 'POST' });
          if (tRes.ok) {
            const { token } = await tRes.json();
            if (!ignore && token) await signInWithCustomToken(firebaseServices.auth, token);
          }
        } else if (!shouldBeLoggedIn && currentUser) {
          if (!ignore) await signOut(firebaseServices.auth);
        }
      } catch {
        // no-op
      }
    })();
    return () => { ignore = true; };
  }, [firebaseServices]);

  if (!firebaseServices) {
    // You can render a loader here if you want
    return null; 
  }

  return (
    <FirebaseProvider
      firebaseApp={firebaseServices.firebaseApp}
      auth={firebaseServices.auth}
      firestore={firebaseServices.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
