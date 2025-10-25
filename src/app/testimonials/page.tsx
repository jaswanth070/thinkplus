import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";

export const metadata = {
  title: "Testimonials | think+",
  description: "What students say about think+ courses and mentoring.",
};

export default function TestimonialsPage() {
  return (
    <div className="bg-background min-h-full">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-10">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Testimonials</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">Real feedback from our learners on courses, mentoring, and outcomes.</p>
          <div className="mt-3 text-sm text-muted-foreground">Home › Testimonials</div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, idx) => (
          <Card key={idx} className="shadow-sm hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12">
                  {t.avatar ? (
                    <AvatarImage src={t.avatar} alt={t.name} />
                  ) : (
                    <AvatarFallback>{t.name.charAt(0)}</AvatarFallback>
                  )}
                </Avatar>
                <div>
                  <p className="font-semibold leading-tight">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.title}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-1 text-yellow-500 mb-3" aria-label="5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-500" />
                ))}
              </div>
              <blockquote className="text-muted-foreground">“{t.quote}”</blockquote>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
