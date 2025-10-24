import Image from 'next/image';
import Link from 'next/link';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Course } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images.json';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const courseImage = placeholderImages.find(p => p.id === course.imageId);
  const instructorImage = placeholderImages.find(p => p.id === course.instructor.avatarId);

  return (
    <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-48 w-full">
        {courseImage && (
          <Image
            src={courseImage.imageUrl}
            alt={course.title}
            data-ai-hint={courseImage.imageHint}
            fill
            className="object-cover"
          />
        )}
      </div>
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="font-headline text-xl leading-tight mb-2">{course.title}</CardTitle>
          <Badge variant="secondary" className="whitespace-nowrap">{course.category}</Badge>
        </div>
        <CardDescription className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
                {instructorImage && <AvatarImage src={instructorImage.imageUrl} alt={course.instructor.name}/>}
                <AvatarFallback>{course.instructor.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{course.instructor.name}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground text-sm line-clamp-3">{course.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <p className="text-xl font-bold text-primary">{course.price}</p>
        <Button asChild variant="default">
          <Link href={`/courses/${course.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
