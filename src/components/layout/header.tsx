
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, LogOut, Shield } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { navContent } from '@/lib/content';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LanguageToggle } from '@/components/language-toggle';
import { LineTekLogo } from '@/components/icons';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from '../theme-toggle';
import { useUser } from '@/context/UserProvider';
import { signOutUser } from '@/firebase/auth/operations';
import { useRouter } from 'next/navigation';

export function Header() {
  const { language } = useLanguage();
  const content = navContent[language];
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, loading } = useUser();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOutUser();
    router.push('/');
  };

  const navLinks = [
    { href: '/services', label: content.services },
    { href: '/portfolio', label: content.portfolio },
    { href: '/materials', label: content.materials },
    { href: '/about', label: content.about },
    { href: '/faq', label: content.faq },
    { href: '/contact', label: content.contact },
  ];

  const NavLinkItems = () =>
    navLinks.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        className={cn(
          'text-sm font-medium transition-colors hover:text-primary',
          pathname === link.href ? 'text-primary' : 'text-muted-foreground'
        )}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {link.label}
      </Link>
    ));

  const AdminMenu = () => {
    if (loading) {
      return <div className="h-9 w-28 rounded-md bg-muted animate-pulse" />;
    }

    if (user) {
      return (
        <div className="flex items-center gap-2">
           <Button asChild variant="outline">
              <Link href="/admin">
                <Shield className="mr-2 h-4 w-4" />
                Admin
              </Link>
            </Button>
          <Button variant="ghost" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      )
    }

    return null; // Do not show anything for public users
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-6 h-16">
        <div className="grid h-full grid-cols-3 items-center">

          {/* Left – Logo & Mobile Menu */}
          <div className="flex items-center gap-2">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>

              <SheetContent side="left" className="p-0">
                <div className="flex h-full flex-col">
                  <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                  <div className="border-b p-6">
                    <Link
                      href="/"
                      className="flex items-center space-x-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <LineTekLogo className="h-6 w-auto text-primary" />
                      <span className="font-headline text-xl font-bold">
                        LineTek
                      </span>
                    </Link>
                  </div>

                  <nav className="flex flex-col space-y-4 p-6">
                    <NavLinkItems />
                  </nav>

                  <div className="mt-auto p-6 flex flex-col space-y-4">
                    <Button asChild>
                      <Link
                        href="/quote"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {content.getQuote}
                      </Link>
                    </Button>

                    <div className="flex justify-center gap-4">
                      <LanguageToggle />
                      <ThemeToggle />
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            <Link href="/" className="hidden md:flex items-center space-x-2">
              <LineTekLogo className="h-8 w-auto text-primary" />
              <span className="font-headline text-xl font-bold">LineTek</span>
            </Link>
          </div>

          {/* Center – Navigation */}
          <div className="hidden md:flex justify-center">
            <nav className="flex items-center gap-6">
              <NavLinkItems />
            </nav>
          </div>

          {/* Right – Actions */}
          <div className="flex items-center justify-end gap-4">
            <div className="hidden md:flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
              <AdminMenu />
            </div>

            <Link href="/" className="md:hidden flex items-center">
              <LineTekLogo className="h-8 w-auto text-primary" />
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
}
