'use server';

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';
import { initializeFirebaseServer } from '@/firebase/server';
import type { StudentFormValues, SignInFormValues } from './schema';
import { createSession } from '@/lib/auth/session';

export async function signUpUser(studentData: StudentFormValues) {
  const { auth, firestore } = initializeFirebaseServer();
  const { email, password, name, phoneNumber, courseId } = studentData;

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    const studentProfile = {
      userId: user.uid,
      name,
      phoneNumber,
      email,
      courseId: courseId || null,
    };

    await setDoc(doc(firestore, 'students', user.uid), studentProfile);
  // Create cookie session for the new user
  await createSession({ userId: user.uid, email, name });
  return { success: true, id: user.uid };
  } catch (error: any) {
    let errorMessage = 'An unexpected error occurred.';
    if (error.code) {
      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMessage =
            'This email address is already in use by another account.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'The email address is not valid.';
          break;
        case 'auth/operation-not-allowed':
          errorMessage = 'Email/password accounts are not enabled.';
          break;
        case 'auth/weak-password':
          errorMessage = 'The password is not strong enough.';
          break;
        default:
          errorMessage = error.message;
      }
    }
    console.error('Error signing up: ', error);
    return { success: false, error: errorMessage };
  }
}

export async function signInUser(credentials: SignInFormValues) {
  const { auth } = initializeFirebaseServer();
  const { email, password } = credentials;

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    // Create cookie session on successful sign in
    await createSession({ userId: userCredential.user.uid, email });
    return { success: true, id: userCredential.user.uid };
  } catch (error: any) {
    let errorMessage = 'An unexpected error occurred.';
    if (error.code) {
      switch (error.code) {
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          errorMessage = 'Invalid email or password.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'The email address is not valid.';
          break;
        default:
          errorMessage = 'Failed to sign in. Please try again.';
      }
    }
    console.error('Error signing in:', error);
    return { success: false, error: errorMessage };
  }
}
