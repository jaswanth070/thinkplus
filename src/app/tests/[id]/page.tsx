import { notFound, redirect } from "next/navigation";
import { QuizRunner, type QuizData } from "@/components/quiz-runner";
import { readSession } from "@/lib/auth/session";

const loaders: Record<string, () => Promise<{ default: QuizData }>> = {
  "cat-mock-1": () => import("@/lib/quizzes/cat-mock-1.json"),
  "ipmat-mock-1": () => import("@/lib/quizzes/ipmat-mock-1.json"),
  "clat-mock-1": () => import("@/lib/quizzes/clat-mock-1.json"),
  "iq-plus-1": () => import("@/lib/quizzes/iq-plus-1.json"),
};

export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await readSession();
  if (!session) {
    redirect('/login');
  }
  const { id } = await params;
  const loader = loaders[id];
  if (!loader) return notFound();

  const { default: quiz } = await loader();
  return <QuizRunner quiz={quiz} />;
}
