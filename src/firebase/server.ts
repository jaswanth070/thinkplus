import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore, addDoc, collection } from 'firebase/firestore';
import { getAuth, type Auth } from 'firebase/auth';
import { firebaseConfig } from './config';

function getSdks(firebaseApp: FirebaseApp): { firebaseApp: FirebaseApp; auth: Auth; firestore: Firestore } {
  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp)
  };
}

export function initializeFirebaseServer() {
  if (!getApps().length) {
    return getSdks(initializeApp(firebaseConfig));
  }
  return getSdks(getApp());
}

export async function addStudentDocument(studentData: any) {
  const { firestore } = initializeFirebaseServer();
  try {
    const docRef = await addDoc(collection(firestore, 'students'), studentData);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error adding document: ", error);
    // It's better to provide a generic error message to the client
    return { success: false, error: "Failed to register student." };
  }
}
