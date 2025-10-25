import Link from "next/link";
import { TrendingUp } from "lucide-react";

const footerLinks = [
  { name: "About Us", href: "/about" },
  { name: "Courses", href: "/courses" },
  { name: "Practice Tests", href: "/tests" },
  // { name: "Study Materials", href: "/materials" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Contact", href: "/contact" },
  { name: "Dashboard", href: "/dashboard" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className='flex items-end'>
              <span className="font-headline text-xl font-bold tracking-tight lowercase relative">
                think<span className='absolute -top-2 left-[15px]'><TrendingUp className='w-3 h-3 text-pink-500' /></span>+
              </span>
            </div>
            <div className="border-l pl-2 ml-2">
              <span className="text-xs text-muted-foreground">An IIM Grads' Initiative</span>
            </div>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 md:gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} think+. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}