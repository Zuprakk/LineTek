'use client';
import { useLanguage } from '@/contexts/language-context';
import { servicesPageContent } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Check, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export default function ServicesPage() {
    const { language } = useLanguage();
    const content = servicesPageContent[language];
    
    const serviceSlugs = ['pcb-design-custom-circuits', '3d-printing-prototyping', 'complete-system-design', 'production-assembly'];

    return (
        <div className="bg-background">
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

            {/* Services List Section */}
            <section className="py-12 md:py-24 lg:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="space-y-16">
                        {content.services.map((service, index) => (
                            <div key={index} id={serviceSlugs[index]}>
                                <Card className="overflow-hidden lg:grid lg:grid-cols-2 lg:gap-8">
                                    <CardHeader className="p-6 lg:p-8">
                                        <CardTitle className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                                            {service.title}
                                        </CardTitle>
                                        <CardDescription className="mt-4 text-lg text-muted-foreground">
                                            {service.description}
                                        </CardDescription>
                                        <div className="mt-6">
                                            <h3 className="font-headline text-xl font-semibold">{language === 'en' ? 'Process Details' : 'Süreç Detayları'}</h3>
                                            <p className="mt-2 text-muted-foreground">{service.details}</p>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="p-6 lg:p-8 bg-secondary/50">
                                         <h3 className="font-headline text-xl font-semibold">{language === 'en' ? 'Technical Highlights' : 'Teknik Önemli Noktalar'}</h3>
                                        <ul className="mt-4 space-y-3">
                                            {service.techHighlights.map((highlight, i) => (
                                                <li key={i} className="flex items-center">
                                                    <Check className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                                                    <span className="text-foreground">{highlight}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <Separator className="my-6" />

                                        <h3 className="font-headline text-xl font-semibold">{language === 'en' ? 'Ideal For' : 'Kimler İçin İdeal'}</h3>
                                        <p className="mt-2 text-muted-foreground">{service.targetAudience}</p>
                                    </CardContent>
                                    <CardFooter className="col-span-full p-6 lg:p-8 border-t">
                                         <Button asChild size="lg" className="group">
                                            <Link href="/quote">
                                                {language === 'en' ? 'Discuss Your Project' : 'Projenizi Görüşelim'}
                                                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                            </Link>
                                        </Button>
                                    </CardFooter>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
