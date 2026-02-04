
'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/language-context';
import { navContent, contactPageContent, footerContent } from '@/lib/content';
import { LineTekLogo } from '@/components/icons';
import { Mail, Phone, ShieldCheck, Truck, CreditCard, Award, Linkedin, Instagram } from 'lucide-react';

const TrustBadge = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
    <div className="flex items-center gap-3 text-sm text-muted-foreground">
        {icon}
        <span>{text}</span>
    </div>
);


export function Footer() {
  const { language } = useLanguage();
  const nav = navContent[language];
  const contact = contactPageContent[language];
  const footer = footerContent[language];

  const year = new Date().getFullYear();

  const trustBadges = [
      { icon: <ShieldCheck className="h-5 w-5 text-primary" />, text: footer.badges.ip },
      { icon: <Truck className="h-5 w-5 text-primary" />, text: footer.badges.shipping },
      { icon: <CreditCard className="h-5 w-5 text-primary" />, text: footer.badges.payment },
      { icon: <Award className="h-5 w-5 text-primary" />, text: footer.badges.quality },
  ];
  
  const serviceLinks = [
      { href: '/services#pcb-design-custom-circuits', label: footer.services.pcb },
      { href: '/services#3d-printing-prototyping', label: footer.services.prototyping },
      { href: '/services#complete-system-design', label: footer.services.system },
      { href: '/services#production-assembly', label: footer.services.production },
  ];

  return (
    <footer className="bg-card border-t">
        {/* Trust Badges */}
        <div className="py-6 bg-secondary/50 border-b">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 justify-items-center md:justify-items-start">
                    {trustBadges.map((badge, index) => (
                        <TrustBadge key={index} icon={badge.icon} text={badge.text} />
                    ))}
                </div>
            </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
                {/* Company Info */}
                <div className="md:col-span-4">
                    <Link href="/" className="mb-4 flex items-center space-x-2">
                        <LineTekLogo className="h-8 w-auto text-primary" />
                        <span className="font-headline text-2xl font-bold">LineTek</span>
                    </Link>
                    <p className="mt-4 text-sm text-muted-foreground">
                        {footer.tagline}
                    </p>
                    <div className="mt-6 space-y-3">
                         <div className="flex items-start text-sm text-muted-foreground">
                            <span className="mr-3 mt-1 h-4 w-4 shrink-0">📍</span>
                            <span>
                                {contact.office.address.map((line, i) => <React.Fragment key={i}>{line}{i < contact.office.address.length - 1 && <br />}</React.Fragment>)}
                            </span>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                            <Phone className="mr-3 h-4 w-4 shrink-0" />
                            <a href={`tel:${contact.contact.phone}`} className="hover:text-primary">{contact.contact.phone}</a>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                            <Mail className="mr-3 h-4 w-4 shrink-0" />
                            <a href={`mailto:${contact.contact.email}`} className="hover:text-primary">{contact.contact.email}</a>
                        </div>
                    </div>
                </div>

                {/* Quick Links, Services, Legal */}
                <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="font-headline text-lg font-semibold">
                            {footer.headers.quickLinks}
                        </h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary">{language === 'en' ? 'Home' : 'Anasayfa'}</Link></li>
                            <li><Link href="/portfolio" className="text-sm text-muted-foreground hover:text-primary">{nav.portfolio}</Link></li>
                            <li><Link href="/materials" className="text-sm text-muted-foreground hover:text-primary">{nav.materials}</Link></li>
                             <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">{nav.about}</Link></li>
                            <li><Link href="/faq" className="text-sm text-muted-foreground hover:text-primary">{nav.faq}</Link></li>
                            <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">{nav.contact}</Link></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h3 className="font-headline text-lg font-semibold">
                            {footer.headers.services}
                        </h3>
                        <ul className="mt-4 space-y-2">
                            {serviceLinks.map(link => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-headline text-lg font-semibold">
                            {footer.headers.legal}
                        </h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary">{footer.legal.privacy}</Link></li>
                            <li><Link href="/terms-of-service" className="text-sm text-muted-foreground hover:text-primary">{footer.legal.terms}</Link></li>
                        </ul>
                         <div className="mt-6 flex space-x-4">
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Linkedin className="h-5 w-5" />
                                <span className="sr-only">LinkedIn</span>
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Instagram className="h-5 w-5" />
                                <span className="sr-only">Instagram</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
                <p>&copy; {year} LineTek. {language === 'en' ? 'All rights reserved.' : 'Tüm hakları saklıdır.'}</p>
            </div>
        </div>
    </footer>
  );
}
