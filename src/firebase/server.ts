import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore, addDoc, collection, doc, setDoc, getDoc, getDocs } from 'firebase/firestore';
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

export async function addContactMessage(message: { name?: string; email?: string; message: string }) {
  const { firestore } = initializeFirebaseServer();
  try {
    const payload: any = {
      createdAt: new Date().toISOString(),
      source: 'contact-page',
      message: message.message,
    };
    if (message.name) payload.name = message.name;
    if (message.email) payload.email = message.email;
    const docRef = await addDoc(collection(firestore, 'contactMessages'), payload);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding contact message:', error);
    return { success: false, error: 'Failed to submit message.' };
  }
}

export async function ensureEnrollment(userId: string, courseId: string) {
  const { firestore } = initializeFirebaseServer();
  try {
    const ref = doc(firestore, 'students', userId, 'enrollments', courseId);
    await setDoc(
      ref,
      { userId, courseId, status: 'enrolled', enrolledAt: new Date().toISOString() },
      { merge: true }
    );
    return { success: true, id: courseId };
  } catch (error) {
    console.error('Error ensuring enrollment:', error);
    return { success: false, error: 'Failed to enroll.' };
  }
}

export async function checkEnrollment(userId: string, courseId: string) {
  const { firestore } = initializeFirebaseServer();
  try {
    const ref = doc(firestore, 'students', userId, 'enrollments', courseId);
    const snap = await getDoc(ref);
    return { enrolled: snap.exists() };
  } catch (error) {
    console.error('Error checking enrollment:', error);
    return { enrolled: false };
  }
}

export async function listEnrollments(userId: string) {
  const { firestore } = initializeFirebaseServer();
  try {
    const colRef = collection(firestore, 'students', userId, 'enrollments');
    const qs = await getDocs(colRef);
    const items = qs.docs.map(d => ({ id: d.id, ...(d.data() as any) }));
    return { success: true, items };
  } catch (error) {
    console.error('Error listing enrollments:', error);
    return { success: false, items: [] };
  }
}
