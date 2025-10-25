"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { useUser, useFirestore } from "@/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export function EnrollCard({ courseId, courseTitle }: { courseId: string; courseTitle: string }) {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [enrolled, setEnrolled] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let ignore = false;
    async function check() {
      try {
        setChecking(true);
        if (!user) return;
        const ref = doc(firestore, 'students', user.uid, 'enrollments', courseId);
        const snap = await getDoc(ref);
        if (!ignore) setEnrolled(snap.exists());
      } finally {
        if (!ignore) setChecking(false);
      }
    }
    check();
    return () => { ignore = true; };
  }, [user, firestore, courseId]);

  return (
    <Card>
      <CardContent className="p-6">
        {!isUserLoading && !user && !enrolled && (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">Please log in to enroll in this course.</p>
            <Button asChild className="w-full">
              <Link href="/login">Login</Link>
            </Button>
          </div>
        )}

        {!isUserLoading && user && !enrolled && (
          <div className="space-y-3">
            <p className="text-sm">Ready to begin {courseTitle}?</p>
            <Button
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={async () => {
                if (!user) return;
                const ref = doc(firestore, 'students', user.uid, 'enrollments', courseId);
                await setDoc(ref, { userId: user.uid, courseId, status: 'enrolled', enrolledAt: new Date().toISOString() }, { merge: true });
                setEnrolled(true);
              }}
            >
              Enroll Now
            </Button>
          </div>
        )}

        {(checking && user) ? (
          <div className="text-sm text-muted-foreground">Checking enrollment…</div>
        ) : null}

        {enrolled && (
          <div className="space-y-3 text-center">
            <div className="mx-auto w-fit rounded-full bg-green-100 p-2">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            </div>
            <p className="font-medium">You are enrolled. You can start your course.</p>
            <Button asChild variant="outline" className="w-full">
              <Link href="/dashboard">Go to Dashboard</Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
