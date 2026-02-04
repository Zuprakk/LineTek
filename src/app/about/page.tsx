
'use client';

import { useLanguage } from '@/contexts/language-context';
import { aboutPageContent } from '@/lib/content';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export default function AboutPage() {
    const { language } = useLanguage();
    const content = aboutPageContent[language];
    const teamImage = PlaceHolderImages.find(p => p.id === 'differentiators-image');

    const values = language === 'en' 
        ? ['Integrity', 'Innovation', 'Partnership', 'Excellence']
        : ['Dürüstlük', 'Yenilik', 'Ortaklık', 'Mükemmellik'];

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

            {/* Content Section */}
            <section className="py-12 md:py-24 lg:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <div>
                                <h2 className="font-headline text-3xl font-bold tracking-tight">{content.mission.title}</h2>
                                <p className="mt-4 text-lg text-muted-foreground">{content.mission.text}</p>
                            </div>
                             <div>
                                <h2 className="font-headline text-3xl font-bold tracking-tight">{content.vision.title}</h2>
                                <p className="mt-4 text-lg text-muted-foreground">{content.vision.text}</p>
                            </div>
                             <div>
                                <h2 className="font-headline text-3xl font-bold tracking-tight">{content.team.title}</h2>
                                <p className="mt-4 text-lg text-muted-foreground">{content.team.text}</p>
                            </div>
                        </div>
                        <div className="relative h-80 w-full overflow-hidden rounded-xl shadow-lg md:h-auto md:aspect-video">
                           {teamImage && 
                              <Image
                                src={teamImage.imageUrl}
                                alt={teamImage.description}
                                fill
                                className="object-cover"
                                sizes="(max-width: 1023px) 100vw, 50vw"
                                data-ai-hint={teamImage.imageHint}
                              />
                            }
                        </div>
                    </div>

                    {/* Values Section */}
                    <div className="mt-24">
                        <h2 className="font-headline text-3xl font-bold tracking-tight text-center">
                            {language === 'en' ? 'Our Core Values' : 'Temel Değerlerimiz'}
                        </h2>
                        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {values.map(value => (
                                <Card key={value} className="text-center">
                                    <CardContent className="p-6">
                                        <CheckCircle className="h-10 w-10 text-primary mx-auto mb-4" />
                                        <h3 className="text-xl font-semibold">{value}</h3>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
