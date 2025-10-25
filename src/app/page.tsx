import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, BarChart2, MessageSquare, Star } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CourseCard } from '@/components/course-card';
import { featuredCourses, features, testimonials } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { placeholderImages } from '@/lib/placeholder-images.json';

const heroImage = placeholderImages.find(p => p.id === 'hero');

const featureIcons: { [key: string]: React.ElementType } = {
  'Course Listings': BookOpen,
  'Practice Tests & Quizzes': BarChart2,
  'Doubt Clearance Chatbot': MessageSquare,
};

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center text-center text-primary-foreground bg-primary">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover opacity-20"
          />
        )}
        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <p className="text-pink-400 font-bold text-lg md:text-xl mb-2">Welcome To</p>
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white">
            Think Plus Education
          </h1>
          <p className="text-2xl md:text-4xl font-semibold text-pink-400 my-4">
            CAT, IPMAT, CLAT, and More
          </p>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-primary-foreground/90">
            Crack CAT, IPMAT, CLAT, and other competitive exams the Thinkplus way with specially curated courses that are made by IIM grads for future IIM grads.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/courses">
              Explore Courses <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-2">Our Features</Badge>
            <h2 className="font-headline text-3xl md:text-4xl font-bold">A Better Way to Learn</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
              think+ provides everything you need to excel in your studies, all in one place.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = featureIcons[feature.title] || Star;
              return (
                <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
                      <Icon className="w-8 h-8" />
                    </div>
                    <CardTitle className="font-headline">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section id="courses" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Featured Courses</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
              Get a head start with our most popular courses designed for success.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/courses">
                View All Courses
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
             <h2 className="font-headline text-3xl md:text-4xl font-bold">What Our Students Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
              We are trusted by thousands of students on their journey to success.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="flex flex-col justify-between">
                <CardContent className="pt-6">
                  <div className="flex mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                    ))}
                  </div>
                  <p className="italic text-muted-foreground">"{testimonial.quote}"</p>
                </CardContent>
                <div className="flex items-center p-6 pt-0">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="max-w-2xl mx-auto mb-8">
            Join the think+ community today and take the first step towards achieving your academic goals.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/courses">
              Sign Up Now <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
