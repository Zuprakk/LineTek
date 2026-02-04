'use client';

import { useLanguage } from '@/contexts/language-context';
import { contactPageContent } from '@/lib/content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Clock, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ContactPage() {
    const { language } = useLanguage();
    const content = contactPageContent[language];
    const mapImage = PlaceHolderImages.find(p => p.id === 'contact-map');

    return (
        <div>
            {/* Header Section */}
            <section className="py-12 md:py-24 lg:py-32 bg-card border-b">
                <div className="container mx-auto text-center px-4 md:px-6">
                    <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                        {content.title}
                    </h1>
                    <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl">
                        {content.subtitle}
                    </p>
                </div>
            </section>

            {/* Contact Info & Map Section */}
            <section className="py-12 md:py-24 lg:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Details */}
                        <div className="space-y-8">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="font-headline">{content.office.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <address className="not-italic text-muted-foreground">
                                        {content.office.address.map((line, i) => <p key={i}>{line}</p>)}
                                    </address>
                                </CardContent>
                            </Card>

                             <Card>
                                <CardHeader>
                                    <CardTitle className="font-headline">{content.contact.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                     <a href={`tel:${content.contact.phone}`} className="flex items-center text-foreground hover:text-primary transition-colors">
                                        <Phone className="h-5 w-5 mr-3 text-primary"/>
                                        <span>{content.contact.phone}</span>
                                    </a>
                                     <a href={`mailto:${content.contact.email}`} className="flex items-center text-foreground hover:text-primary transition-colors">
                                        <Mail className="h-5 w-5 mr-3 text-primary"/>
                                        <span>{content.contact.email}</span>
                                    </a>
                                </CardContent>
                            </Card>

                             <Card>
                                <CardHeader>
                                    <CardTitle className="font-headline">{content.hours.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-1 text-muted-foreground">
                                    <div className="flex items-center">
                                        <Clock className="h-5 w-5 mr-3 text-primary" />
                                        <div>
                                            <p>{content.hours.days}</p>
                                            <p>{content.hours.time}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Button size="lg" asChild className="w-full md:w-auto">
                                <a href="https://wa.me/902161234567" target="_blank" rel="noopener noreferrer">
                                    <MessageCircle className="h-5 w-5 mr-3" />
                                    {content.cta}
                                </a>
                            </Button>
                        </div>

                        {/* Map */}
                        <div className="overflow-hidden rounded-lg shadow-lg">
                            {mapImage && 
                                <Link href="https://maps.app.goo.gl/u5KxS9yEXeD6x9v6A" target="_blank" rel="noopener noreferrer" className="block h-full w-full">
                                    <Image
                                        src={mapImage.imageUrl}
                                        alt={mapImage.description}
                                        width={1200}
                                        height={800}
                                        className="object-cover h-full w-full"
                                        data-ai-hint={mapImage.imageHint}
                                    />
                                </Link>
                            }
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
