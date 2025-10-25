import { placeholderImages } from './placeholder-images.json';

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  price: string;
  instructor: {
    name: string;
    avatarId: string;
  };
  imageId: string;
}

export const allCourses: Course[] = [
  {
    id: 'cat',
    title: 'CAT Preparation',
    description: 'Comprehensive course for the Common Admission Test (CAT) to get into top MBA programs.',
    category: 'Aptitude',
    price: '$99.99',
    instructor: { name: 'Dr. Angela Yu', avatarId: 'instructor1' },
    imageId: 'course-cat',
  },
  {
    id: 'ipmat',
    title: 'IPMAT Comprehensive',
    description: 'A complete course for the Integrated Program in Management Aptitude Test (IPMAT).',
    category: 'Aptitude',
    price: '$79.99',
    instructor: { name: 'Prof. Walter Lewin', avatarId: 'instructor2' },
    imageId: 'course-ipmat',
  },
  {
    id: 'clat',
    title: 'CLAT Mastery',
    description: 'Master the Common Law Admission Test (CLAT) with our expert-led course.',
    category: 'Law',
    price: '$89.99',
    instructor: { name: 'Dr. Marie Curie', avatarId: 'instructor3' },
    imageId: 'course-clat',
  },
  {
    id: 'iq-plus',
    title: 'IQ+',
    description: 'Boost your logical reasoning and quantitative aptitude with our specialized IQ+ program.',
    category: 'Aptitude',
    price: '$49.99',
    instructor: { name: 'Dr. John Green', avatarId: 'instructor4' },
    imageId: 'course-iq',
  },
  {
    id: 'career-counselling',
    title: 'Career Counselling',
    description: 'Get expert guidance to choose the right career path and achieve your professional goals.',
    category: 'Guidance',
    price: 'Free',
    instructor: { name: 'Dr. Angela Yu', avatarId: 'instructor1' },
    imageId: 'course-counselling',
  },
];

export const featuredCourses = allCourses.slice(0, 3);

export const features = [
  {
    title: 'Course Listings',
    description: 'Explore a wide range of courses taught by industry experts and top academics.',
  },
  {
    title: 'Practice Tests & Quizzes',
    description: 'Hone your skills with adaptive tests and receive detailed performance analytics.',
  },
  {
    title: 'Doubt Clearance Chatbot',
    description: 'Get your questions answered instantly, anytime, with our AI-powered chatbot.',
  },
];

export const testimonials = [
  {
    name: 'Sarah L.',
    title: 'Engineering Student',
    quote: 'think+ completely changed how I study. The practice tests are a lifesaver, and the chatbot is surprisingly helpful for late-night questions!',
    avatar: placeholderImages.find(p => p.id === 'avatar1')?.imageUrl || '',
  },
  {
    name: 'Mike R.',
    title: 'Medical Aspirant',
    quote: 'The course materials are top-notch and so well-organized. I\'ve seen a significant improvement in my scores since I started using think+.',
    avatar: placeholderImages.find(p => p.id === 'avatar2')?.imageUrl || '',
  },
  {
    name: 'Emily C.',
    title: 'High School Student',
    quote: 'I love how easy it is to navigate and find what I need. The performance analytics help me focus on my weak areas. Highly recommended!',
    avatar: placeholderImages.find(p => p.id === 'avatar3')?.imageUrl || '',
  },
];

export const teamMembers = [
  {
    id: 'team-1',
    name: 'Rahul Sharma',
    role: 'Founder & Chief Mentor',
    bio: 'An IIM-A alumnus, Rahul is passionate about making quality education accessible to all. He specializes in Quantitative Aptitude.',
    avatarId: 'team1',
  },
  {
    id: 'team-2',
    name: 'Priya Singh',
    role: 'Co-Founder & Head of Verbal Ability',
    bio: 'An IIM-B graduate, Priya has a knack for simplifying complex verbal concepts, making learning enjoyable and effective.',
    avatarId: 'team2',
  },
  {
    id: 'team-3',
    name: 'Amit Patel',
    role: 'Head of Legal Studies',
    bio: 'A graduate of NLSIU, Amit leads the CLAT program with a focus on legal reasoning and critical thinking.',
    avatarId: 'team3',
  },
  {
    id: 'team-4',
    name: 'P. Rama Krishna',
    role: 'B Tech, MBA (IIM U)',
    bio: '99.28%ile in CAT*. Expert in Quant.',
    avatarId: 'team4',
  }
];


export const stats = [
  { title: "Courses Completed", value: "12", change: "+2 this month" },
  { title: "Tests Taken", value: "58", change: "+15% from last month" },
  { title: "Average Score", value: "88%", change: "+3% improvement" },
];

export const thinkplusStats = [
    { value: '400+', label: 'Happy Students' },
    { value: '600 Hrs', label: 'Dedicated Lectures' },
    { value: '10+ Yrs', label: 'Experienced Faculty' },
    { value: '47', label: 'IIM Admissions' },
];

export const performanceData = [
  { month: "Jan", score: 65 },
  { month: "Feb", score: 72 },
  { month: "Mar", score: 70 },
  { month: "Apr", score: 78 },
  { month: "May", score: 82 },
  { month: "Jun", score: 88 },
];

export const studyMaterials = [
  {
    id: 'sm001',
    title: 'Physics Formula Sheet (PDF)',
    description: 'All essential formulas for classical mechanics and E&M.',
  },
  {
    id: 'sm002',
    title: 'Organic Chemistry Reaction Guide',
    description: 'A comprehensive guide to common organic reactions.',
  },
  {
    id: 'sm003',
    title: 'Web Dev HTML/CSS Cheatsheet',
    description: 'Quick reference for common tags and properties.',
  },
];

export const practiceTests = [
  {
    id: 'cat-mock-1',
    title: 'CAT Mock Test - QA',
    description: 'A full-length mock exam for the Quantitative Aptitude section of the CAT.',
    questions: 22,
    duration: '40 Mins',
  },
  {
    id: 'ipmat-mock-1',
    title: 'IPMAT Rohtak Mock Test',
    description: 'Test your readiness for IPMAT Rohtak with this comprehensive mock test.',
    questions: 120,
    duration: '120 Mins',
  },
  {
    id: 'clat-mock-1',
    title: 'CLAT Mock - Legal Reasoning',
    description: 'Sharpen your legal reasoning skills with this targeted CLAT mock test.',
    questions: 35,
    duration: '35 Mins',
  },
  {
    id: 'iq-plus-1',
    title: 'IQ+ Challenge: Logical Reasoning',
    description: 'Boost your logical reasoning abilities with these puzzles and questions.',
    questions: 30,
    duration: '45 Mins',
  },
];
