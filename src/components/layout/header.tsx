'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Bot, BookOpen, BarChart2, Folder, LayoutDashboard, Menu, User, X, TrendingUp, Info, LogIn, Newspaper, Phone, Star } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '@/firebase';
import { signOut as clientSignOut } from 'firebase/auth';

const navLinks = [
  { href: '/courses', label: 'Courses', icon: BookOpen },
  { href: '/tests', label: 'Practice Tests', icon: BarChart2 },
  // { href: '/materials', label: 'Study Material', icon: Folder },
  { href: '/blog', label: 'Blog', icon: Newspaper },
  { href: '/testimonials', label: 'Testimonials', icon: Star },
  { href: '/contact', label: 'Contact', icon: Phone },
  { href: '/about', label: 'About Us', icon: Info },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const auth = useAuth();

  useEffect(() => {
    let ignore = false;
    (async () => {
      try {
        setIsChecking(true);
        const res = await fetch('/api/session', { cache: 'no-store' });
        const data = res.ok ? await res.json() : { loggedIn: false };
        if (!ignore) setLoggedIn(Boolean(data?.loggedIn));
      } catch {
        if (!ignore) setLoggedIn(false);
      } finally {
        if (!ignore) setIsChecking(false);
      }
    })();
    return () => { ignore = true; };
  }, [pathname]);

  const isLoginPage = pathname.startsWith('/login');
  const isDashboardPage = pathname.startsWith('/dashboard');

  const handleLogout = useCallback(async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
      try { await clientSignOut(auth); } catch {}
      setLoggedIn(false);
      router.push('/login');
    } catch (e) {
      console.error('Logout failed', e);
    }
  }, [router, auth]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className='flex items-end'>
              <span className="font-headline text-2xl font-bold tracking-tight lowercase relative">
                think<span className='absolute -top-2 left-[18px]'><TrendingUp className='w-4 h-4 text-pink-500' /></span>+
              </span>
            </div>
            <div className="border-l pl-2 ml-2">
              <span className="text-xs text-muted-foreground">An IIM Grads' Initiative</span>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary',
                  pathname.startsWith(link.href) ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {/* Desktop: show Login only if not authenticated, not loading, not on login or dashboard page */}
          {!isChecking && !loggedIn && !isLoginPage && !isDashboardPage && (
            <Button asChild variant="ghost" className="hidden md:flex">
              <Link href="/login">
                <LogIn className="mr-2 h-4 w-4" />
                Login
              </Link>
            </Button>
          )}
          {/* User Account Dropdown (only when authenticated) */}
          {!isChecking && loggedIn && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard"><LayoutDashboard className="mr-2 h-4 w-4" />Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col h-full">
                 <div className="flex items-center justify-between p-4 border-b">
                    <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                      <div className='flex items-end'>
                        <span className="font-headline text-2xl font-bold tracking-tight lowercase relative">
                          think<span className='absolute -top-2 left-[18px]'><TrendingUp className='w-4 h-4 text-pink-500' /></span>+
                        </span>
                      </div>
                    </Link>
                    <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                      <X className="h-6 w-6" />
                    </Button>
                 </div>
                <nav className="flex flex-col gap-4 p-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'flex items-center gap-3 rounded-md p-2 text-lg font-medium transition-colors hover:bg-muted',
                        pathname.startsWith(link.href) ? 'bg-muted text-primary' : 'text-muted-foreground'
                      )}
                    >
                      <link.icon className="h-5 w-5" />
                      {link.label}
                    </Link>
                  ))}
                   <Separator />
                   {/* Mobile: show Login only if not authenticated and not on login/dashboard page */}
                   {!isChecking && !loggedIn && !isLoginPage && !isDashboardPage && (
                     <Link
                        href="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          'flex items-center gap-3 rounded-md p-2 text-lg font-medium transition-colors hover:bg-muted',
                          pathname.startsWith('/login') ? 'bg-muted text-primary' : 'text-muted-foreground'
                        )}
                      >
                        <LogIn className="h-5 w-5" />
                        Login
                      </Link>
                   )}
                   {/* Mobile: show Logout when authenticated */}
                   {!isChecking && loggedIn && (
                     <button
                        onClick={() => { setMobileMenuOpen(false); handleLogout(); }}
                        className={cn(
                          'flex items-center gap-3 rounded-md p-2 text-left text-lg font-medium transition-colors hover:bg-muted',
                          'text-muted-foreground'
                        )}
                      >
                        <User className="h-5 w-5" />
                        Log out
                      </button>
                   )}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function Separator() {
  return <div className="my-2 border-t border-muted" />;
}
