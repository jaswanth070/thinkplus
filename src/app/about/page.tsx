import Image from 'next/image';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images.json';
import { teamMembers, thinkplusStats } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Calendar, MessageSquare, Star, Users, Award, Users2, Presentation, Cog, Goal } from 'lucide-react';

const aboutHeroImage = placeholderImages.find(p => p.id === 'about-hero');
const ceoImage = placeholderImages.find(p => p.id === 'about-ceo');

const timelineData = [
  {
    year: '2021',
    title: 'The Start',
    description: 'A group of IIM Udaipur students founded Thinkplus Education in their hostel room with a vision to provide quality education to K-12 students. Thinkplus Education was incubated in IIM Udaipur and extensive research was conducted in curating the materials and courses.',
    color: 'bg-blue-600',
  },
  {
    year: '2022',
    title: 'Offline Centre',
    description: 'In 2022, Thinkplus Education started its first offline centre in Vizag to provide digital training and offline experience for the students. Thinkplus also fine tuned the materials learning from the experience.',
    color: 'bg-indigo-600',
  },
  {
    year: '2023',
    title: 'Taste of Success',
    description: 'Thinkplus\'s efforts bore fruits as our first batch of IPMAT students got 14 IIM calls, and 3 Symbiosis calls.',
    color: 'bg-pink-600',
  },
  {
    year: '2024',
    title: 'Expansion',
    description: 'We started the year with the achievement of our CAT students getting over 70+ IIM calls. Propelled by our achievement, we expanded the infrastructure of our offline centre making us the coaching centre with biggest infrastructure in Vizag.',
    color: 'bg-purple-600',
  },
];

const statIcons: { [key: string]: React.ElementType } = {
  'Happy Students': Star,
  'Dedicated Lectures': BookOpen,
  'Experienced Faculty': Users,
  'IIM Admissions': Award,
};

const ourValues = [
    {
        icon: Users2,
        title: 'Personalized attention',
        description: 'At ThinkPlus, we provide personalized attention to each student through weekly one-on-one mentoring sessions, helping them overcome weaknesses and reach their full potential.',
    },
    {
        icon: Presentation,
        title: 'Innovative teaching method',
        description: 'At ThinkPlus, we revolutionize teaching with technology-driven classes, online quizzes, and mock tests to enhance student performance and engagement, fostering a dynamic learning environment.',
    },
    {
        icon: Cog,
        title: 'Focus on fundamentals',
        description: 'At ThinkPlus, we provide personalized tools, comprehensive study material, and expert guidance to help students deeply understand the fundamental concepts and excel in exams and interviews.',
    },
    {
        icon: Goal,
        title: 'Outcome-oriented approach',
        description: 'At ThinkPlus, we empower students with an outcome-oriented approach. Our structured curriculum and weekly one-on-one feedback sessions help students track their progress and ensure constant improvement.',
    }
]


export default function AboutUsPage() {
  return (
    <div className="bg-background text-foreground">
      {/* CEO Words Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
             {ceoImage && (
                <Image
                    src="https://i.ibb.co/67vM1bJh/about-img.jpg"
                    alt={ceoImage.description}
                    data-ai-hint={ceoImage.imageHint}
                    fill
                    className="object-cover"
                />
              )}
            </div>

            <div>
                <Badge variant="secondary" className="mb-4 bg-pink-100 text-pink-700">About</Badge>
                <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight mb-4">In the words of the CEO himself the story behind Thinkplus</h2>
                <div className="space-y-4 text-muted-foreground">
                    <p>In the 7 years of training students for India's toughest management entrance tests, a set of questions haunted me every single instance: Why is the success rate meager? Why are we unable to place students in their dream colleges? Is it our inability or that of the students themselves?</p>
                    <p>We concluded that every student deserves undivided attention and care for this to end. Thinkplus was ideated in Room No -7224 of the hostel block in IIM Udaipur. At Thinkplus, we bring in the right people and technology to meet the unique individual needs of every student.</p>
                </div>
            </div>
          </div>
        </div>
      </section>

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

      {/* Our Values Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
              Our core principles that guide us in providing the best learning experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ourValues.map((value) => {
              const Icon = value.icon;
              return (
              <Card key={value.title} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <CardTitle className="font-headline">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            )})}
          </div>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h2 className="font-headline text-3xl font-bold text-primary mb-4">Our Vision</h2>
              <p className="text-lg text-muted-foreground">
                At Thinkplus Education, we envision to build a self-sustaining learning eco-system for anyone and everyone.
              </p>
            </div>
            <div className="text-center md:text-left">
              <h2 className="font-headline text-3xl font-bold text-primary mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground">
                At Thinkplus Education, we offer specialized courses and personal mentoring to enhance students' aptitude, enabling them to dream, work and achieve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-12">
            Start your prep the <span className="text-accent">THINKPLUS</span> way
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {thinkplusStats.map((stat) => {
                const Icon = statIcons[stat.label];
                return (
                    <div key={stat.label} className="flex flex-col items-center">
                        <div className="bg-primary-foreground/10 rounded-full p-4 mb-4">
                            {Icon && <Icon className="w-10 h-10 text-accent" />}
                        </div>
                        <p className="text-4xl md:text-5xl font-bold">{stat.value}</p>
                        <p className="text-muted-foreground">{stat.label}</p>
                    </div>
                )
            })}
          </div>
        </div>
      </section>


      {/* Timeline Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Journey</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
                    From a hostel room to a leader in education.
                </p>
            </div>
            <div className="relative">
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-1 bg-border"></div>
                {timelineData.map((item, index) => (
                    <div key={item.year} className={`relative md:flex items-center mb-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                        <div className="md:w-1/2 md:pr-8 text-center md:text-left">
                            {index % 2 !== 0 && (
                                <div className='md:text-right'>
                                  <h3 className={`font-headline text-2xl font-bold text-primary mb-2`}>{item.title}</h3>
                                  <p className="text-muted-foreground">{item.description}</p>
                                </div>
                            )}
                             {index % 2 === 0 && (
                                <>
                                  <h3 className={`font-headline text-2xl font-bold text-primary mb-2`}>{item.title}</h3>
                                  <p className="text-muted-foreground">{item.description}</p>
                                </>
                            )}
                        </div>
                        <div className="relative md:w-auto my-4 md:my-0">
                           <div className={`z-10 relative w-28 h-28 mx-auto md:mx-0 rounded-full flex items-center justify-center text-white font-bold text-3xl shadow-lg ${item.color}`}>
                                {item.year}
                            </div>
                            <div className="hidden md:block absolute top-1/2 -translate-y-1/2 h-1 w-20 bg-border"
                                 style={index % 2 === 0 ? { right: '100%' } : { left: '100%' }}>
                            </div>
                        </div>
                        <div className="md:w-1/2 md:pl-8 text-center md:text-left">
                             {index % 2 === 0 && (
                                <div className='hidden md:block'>
                                  <h3 className={`font-headline text-2xl font-bold text-primary mb-2`}>{item.title}</h3>
                                  <p className="text-muted-foreground">{item.description}</p>
                                </div>
                            )}
                            {index % 2 !== 0 && (
                                <div className='hidden md:block'>
                                  <h3 className={`font-headline text-2xl font-bold text-primary mb-2`}>{item.title}</h3>
                                  <p className="text-muted-foreground">{item.description}</p>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>

      {/* Meet the Mentors Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Meet Our Mentors</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
              Experts in giving the student the best start.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => {
              const initials = member.name
                .split(' ')
                .map((n) => n.charAt(0))
                .slice(0, 2)
                .join('')
                .toUpperCase();
              return (
                <Card key={member.id} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300 bg-muted border">
                  <CardContent className="p-6">
                    <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary/10 bg-card">
                      <AvatarFallback className="text-xl font-semibold">{initials}</AvatarFallback>
                    </Avatar>
                    <h3 className="font-headline text-xl font-bold">{member.name}</h3>
                    <p className="text-primary font-semibold">{member.role}</p>
                    <p className="text-muted-foreground text-sm mt-2">{member.bio}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
