import Link from "next/link";
import { Bot } from "lucide-react";

const footerLinks = [
  { name: "Courses", href: "/courses" },
  { name: "Practice Tests", href: "/tests" },
  { name: "Study Materials", href: "/materials" },
  { name: "Dashboard", href: "/dashboard" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl font-bold">Think+</span>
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
            &copy; {currentYear} Think+. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
