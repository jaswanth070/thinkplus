'use server';

import { initializeFirebaseServer } from '@/firebase/server';
import { addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { StudentFormValues } from './page';

export async function addStudent(studentData: StudentFormValues) {
  const { firestore } = initializeFirebaseServer();
  const studentsCollection = collection(firestore, 'students');
  
  // We are not returning anything here. The non-blocking function
  // will handle the write operation and error handling.
  addDocumentNonBlocking(studentsCollection, studentData);
}
