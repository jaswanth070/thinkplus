import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { placeholderImages } from "@/lib/placeholder-images.json";
import { EnrollCard } from "@/components/enroll-card";

type CourseJson = {
  id: string;
  title: string;
  category: string;
  price: string;
  description: string;
  instructor: { name: string; avatarId: string };
  imageId: string;
  duration?: string;
  level?: string;
  features?: string[];
  syllabus?: string[];
  roadmap?: Array<{ title: string; description?: string; duration?: string }>; 
};

const loaders: Record<string, () => Promise<{ default: CourseJson }>> = {
  cat: () => import("@/lib/courses/cat.json"),
  ipmat: () => import("@/lib/courses/ipmat.json"),
  clat: () => import("@/lib/courses/clat.json"),
  "iq-plus": () => import("@/lib/courses/iq-plus.json"),
  "career-counselling": () => import("@/lib/courses/career-counselling.json"),
};

export default async function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const loader = loaders[id];
  if (!loader) return notFound();

  const { default: course } = await loader();
  const courseImage = placeholderImages.find((p) => p.id === course.imageId);
  const instructorImage = placeholderImages.find((p) => p.id === course.instructor.avatarId);

  return (
    <div className="bg-background min-h-full">
      <div className="relative h-64 w-full">
        {courseImage && (
          <Image
            src={courseImage.imageUrl}
            alt={course.title}
            data-ai-hint={courseImage.imageHint}
            fill
            className="object-cover opacity-30"
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">{course.title}</h1>
            <div className="mt-2 flex items-center justify-center gap-3">
              <Badge variant="secondary">{course.category}</Badge>
              <span className="text-xl font-semibold text-primary">{course.price}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <h2 className="font-headline text-2xl mb-3">About this course</h2>
              <p className="text-muted-foreground">{course.description}</p>
            </CardContent>
          </Card>

          {course.features && course.features.length > 0 && (
            <Card>
              <CardContent className="p-6">
                <h2 className="font-headline text-2xl mb-3">Features</h2>
                <ul className="list-disc pl-5 space-y-2">
                  {course.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {course.syllabus && course.syllabus.length > 0 && (
            <Card>
              <CardContent className="p-6">
                <h2 className="font-headline text-2xl mb-3">Syllabus</h2>
                <ol className="list-decimal pl-5 space-y-2">
                  {course.syllabus.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          )}

          {course.roadmap && course.roadmap.length > 0 && (
            <Card>
              <CardContent className="p-6">
                <h2 className="font-headline text-2xl mb-3">Roadmap</h2>
                <ol className="space-y-4">
                  {course.roadmap.map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="h-8 w-8 flex-shrink-0 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">
                        {i + 1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{step.title}</h3>
                          {step.duration && <Badge variant="secondary">{step.duration}</Badge>}
                        </div>
                        {step.description && (
                          <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Instructor</h3>
              <div className="flex items-center gap-3">
                {instructorImage && (
                  <Image
                    src={instructorImage.imageUrl}
                    alt={course.instructor.name}
                    width={40}
                    height={40}
                    className="rounded-full object-cover"
                  />
                )}
                <span>{course.instructor.name}</span>
              </div>
              <div className="mt-4 text-sm text-muted-foreground space-y-1">
                {course.duration && <p>Duration: {course.duration}</p>}
                {course.level && <p>Level: {course.level}</p>}
              </div>
            </CardContent>
          </Card>

          {/* Enrollment box with success message after enrolling */}
          <EnrollCard courseId={id} courseTitle={course.title} />
        </div>
      </div>
    </div>
  );
}
