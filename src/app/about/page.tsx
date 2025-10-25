import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images.json';
import { teamMembers } from '@/lib/data';

const aboutHeroImage = placeholderImages.find(p => p.id === 'about-hero');

export default function AboutUsPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative h-[50vh] w-full flex items-center justify-center text-center text-white">
        {aboutHeroImage && (
          <Image
            src={aboutHeroImage.imageUrl}
            alt={aboutHeroImage.description}
            data-ai-hint={aboutHeroImage.imageHint}
            fill
            className="object-cover opacity-30"
          />
        )}
        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter">About think+</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">
            An IIM Grads' Initiative to democratize quality education.
          </p>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h2 className="font-headline text-3xl font-bold text-primary mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground">
                Our mission is to provide accessible, high-quality education and mentorship to every student aspiring for top-tier management and law programs. We believe in nurturing talent and providing the tools for success, regardless of a student's background.
              </p>
            </div>
            <div className="text-center md:text-left">
              <h2 className="font-headline text-3xl font-bold text-primary mb-4">Our Vision</h2>
              <p className="text-lg text-muted-foreground">
                We envision a world where every deserving candidate has the opportunity to achieve their dreams. Through our innovative teaching methods and personalized guidance, we aim to be the most trusted partner in a student's journey to academic and professional excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Meet Our Mentors</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
              Our team of IIM graduates and industry experts is dedicated to your success.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => {
               const memberImage = placeholderImages.find(p => p.id === member.avatarId);
               return (
                <Card key={member.id} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6">
                    <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary/10">
                      {memberImage && <AvatarImage src={memberImage.imageUrl} alt={member.name} />}
                      <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <h3 className="font-headline text-xl font-bold">{member.name}</h3>
                    <p className="text-primary font-semibold">{member.role}</p>
                    <p className="text-muted-foreground text-sm mt-2">{member.bio}</p>
                  </CardContent>
                </Card>
               )
            })}
          </div>
        </div>
      </section>
    </div>
  );
}