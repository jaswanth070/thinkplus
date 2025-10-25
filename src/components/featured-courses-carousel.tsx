"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { CourseCard } from "@/components/course-card";
import { featuredCourses } from "@/lib/data";

export function FeaturedCoursesCarousel() {
  return (
    <div className="relative">
      <Carousel opts={{ align: "start", loop: true }}>
        <CarouselContent>
          {featuredCourses.map((course) => (
            <CarouselItem key={course.id} className="basis-full sm:basis-1/2 lg:basis-1/3">
              <CourseCard course={course} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="-left-4 sm:-left-6" />
        <CarouselNext className="-right-4 sm:-right-6" />
      </Carousel>
    </div>
  );
}
