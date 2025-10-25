import { redirect } from "next/navigation";
import { readSession } from "@/lib/auth/session";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { practiceTests } from "@/lib/data";
import { ArrowRight, Clock, HelpCircle } from "lucide-react";

export default async function TestsPage() {
  const session = await readSession();
  if (!session) {
    redirect('/login');
  }
  return (
    <div className="bg-background min-h-full">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Practice Tests & Quizzes</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Sharpen your skills and test your knowledge with our extensive library of practice tests. Get instant feedback and track your progress.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practiceTests.map((test) => (
            <Card key={test.id} className="flex flex-col shadow-sm hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="font-headline">{test.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground text-sm mb-4">{test.description}</p>
                <div className="flex items-center text-sm text-muted-foreground gap-4">
                  <div className="flex items-center gap-1">
                    <HelpCircle className="h-4 w-4" />
                    <span>{test.questions} Questions</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{test.duration}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href={`/tests/${test.id}`}>
                    Start Test <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
