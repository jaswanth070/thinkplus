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
    id: 'cs101',
    title: 'Web Development Bootcamp',
    description: 'Master web development from scratch. Learn HTML, CSS, JavaScript, React, and Node.js to build stunning web applications.',
    category: 'Programming',
    price: '$49.99',
    instructor: { name: 'Dr. Angela Yu', avatarId: 'instructor1' },
    imageId: 'course1',
  },
  {
    id: 'phy201',
    title: 'Advanced Classical Mechanics',
    description: 'A deep dive into Newtonian mechanics, Lagrangian and Hamiltonian formalism, and chaos theory.',
    category: 'Science',
    price: '$29.99',
    instructor: { name: 'Prof. Walter Lewin', avatarId: 'instructor2' },
    imageId: 'course2',
  },
  {
    id: 'chem301',
    title: 'Organic Chemistry Mastery',
    description: 'Understand the building blocks of life. Covers structure, properties, composition, reactions, and preparation of carbon-containing compounds.',
    category: 'Science',
    price: '$39.99',
    instructor: { name: 'Dr. Marie Curie', avatarId: 'instructor3' },
    imageId: 'course3',
  },
  {
    id: 'lit101',
    title: 'World Literature: A Survey',
    description: 'Explore the greatest literary works from around the globe, from ancient epics to modern novels.',
    category: 'Humanities',
    price: '$19.99',
    instructor: { name: 'Dr. John Green', avatarId: 'instructor4' },
    imageId: 'course4',
  },
  {
    id: 'eco202',
    title: 'Introduction to Economics',
    description: 'Learn the fundamental principles of microeconomics and macroeconomics, and how they apply to the real world.',
    category: 'Business',
    price: '$24.99',
    instructor: { name: 'Dr. Angela Yu', avatarId: 'instructor1' },
    imageId: 'course5',
  },
  {
    id: 'art101',
    title: 'History of Modern Art',
    description: 'Trace the development of modern art, from Impressionism to contemporary movements.',
    category: 'Arts',
    price: '$19.99',
    instructor: { name: 'Dr. John Green', avatarId: 'instructor4' },
    imageId: 'course6',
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

export const stats = [
  { title: "Courses Completed", value: "12", change: "+2 this month" },
  { title: "Tests Taken", value: "58", change: "+15% from last month" },
  { title: "Average Score", value: "88%", change: "+3% improvement" },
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
    id: 'pt001',
    title: 'Calculus I - Mock Exam',
    description: 'A full-length mock exam covering limits, derivatives, and integrals.',
    questions: 50,
    duration: '120 Mins',
  },
  {
    id: 'pt002',
    title: 'JavaScript Fundamentals Quiz',
    description: 'Test your knowledge of core JavaScript concepts like closures, scope, and prototypes.',
    questions: 25,
    duration: '30 Mins',
  },
  {
    id: 'pt003',
    title: 'Periodic Table Challenge',
    description: 'A quick quiz to test your knowledge of the elements and their properties.',
    questions: 30,
    duration: '20 Mins',
  },
];
