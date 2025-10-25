'use server';

import { addStudentDocument } from '@/firebase/server';
import type { StudentFormValues } from './page';

export async function addStudent(studentData: StudentFormValues) {
  return addStudentDocument(studentData);
}
