"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export type QuizQuestion = {
  id: string;
  text: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
};

export type QuizData = {
  id: string;
  title: string;
  durationMinutes?: number;
  questions: QuizQuestion[];
};

export function QuizRunner({ quiz }: { quiz: QuizData }) {
  const [answers, setAnswers] = useState<Record<string, number | null>>(() => {
    const initial: Record<string, number | null> = {};
    quiz.questions.forEach((q) => (initial[q.id] = null));
    return initial;
  });
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    if (!submitted) return 0;
    return quiz.questions.reduce((acc, q) => {
      const a = answers[q.id];
      return acc + (a === q.answerIndex ? 1 : 0);
    }, 0);
  }, [submitted, answers, quiz.questions]);

  const total = quiz.questions.length;

  function onSelect(questionId: string, optionIdx: number) {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  }

  function onSubmit() {
    setSubmitted(true);
  }

  function onReset() {
    setSubmitted(false);
    setAnswers(() => {
      const initial: Record<string, number | null> = {};
      quiz.questions.forEach((q) => (initial[q.id] = null));
      return initial;
    });
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="font-headline text-3xl font-bold">{quiz.title}</h1>
        {quiz.durationMinutes ? (
          <p className="text-muted-foreground">Duration: {quiz.durationMinutes} mins</p>
        ) : null}
      </div>

      <div className="space-y-6">
        {quiz.questions.map((q, idx) => (
          <Card key={q.id} className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Q{idx + 1}. {q.text}</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={answers[q.id] !== null ? String(answers[q.id]) : undefined}
                onValueChange={(val) => onSelect(q.id, Number(val))}
                className="space-y-3"
              >
                {q.options.map((opt, i) => {
                  const isCorrect = submitted && i === q.answerIndex;
                  const isChosen = submitted && answers[q.id] === i;
                  const showIncorrect = submitted && isChosen && i !== q.answerIndex;
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <RadioGroupItem id={`${q.id}-${i}`} value={String(i)} />
                      <Label
                        htmlFor={`${q.id}-${i}`}
                        className={
                          submitted
                            ? isCorrect
                              ? "text-green-600"
                              : showIncorrect
                                ? "text-red-600"
                                : ""
                            : ""
                        }
                      >
                        {opt}
                      </Label>
                    </div>
                  );
                })}
              </RadioGroup>

              {submitted && q.explanation && (
                <div className="mt-3 text-sm text-muted-foreground">
                  Explanation: {q.explanation}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-3">
        {!submitted ? (
          <Button onClick={onSubmit} className="bg-accent text-accent-foreground hover:bg-accent/90">Submit</Button>
        ) : (
          <>
            <span className="font-semibold">Score: {score} / {total}</span>
            <Button variant="outline" onClick={onReset}>Retry</Button>
          </>
        )}
      </div>
    </div>
  );
}
