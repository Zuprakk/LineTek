'use client';

import { useLanguage } from '@/contexts/language-context';
import { portfolioPageContent } from '@/lib/content';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { useState } from 'react';

export default function PortfolioPage() {
    const { language } = useLanguage();
    const content = portfolioPageContent[language];
    
    // Category badge styling
    const getCategoryBadgeVariant = (category: string) => {
        switch (category) {
            case '3D Printing':
                return 'default';
            case 'PCB Design':
                return 'secondary';
            case 'System Integration':
                return 'outline';
            default:
                return 'default';
        }
    };

    return (
        <div>
            {/* Header Section */}
            <section className="py-12 md:py-24 lg:py-32 bg-card border-b">
                <div className="container mx-auto text-center px-4 md:px-6">
                    <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl animate-fade-in">
                        {content.title}
                    </h1>
                    <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl animate-fade-in-delay">
                        {content.subtitle}
                    </p>
                </div>
            </section>

            {/* Projects Grid Section */}
            <section className="py-12 md:py-24 lg:py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {content.projects.map((project, index) => (
                            <div
                                key={index}
                                className="h-full group"
                            >
                                <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl h-full hover:-translate-y-1">
                                    <div className="relative h-48 w-full">
                                        <PortfolioImage 
                                            src={project.imageUrl} 
                                            alt={project.title}
                                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        />
                                    </div>
                                    <CardHeader className="pb-3">
                                        <Badge variant={getCategoryBadgeVariant(project.category)} className="w-fit">
                                            {project.category}
                                        </Badge>
                                        <CardTitle className="font-headline text-xl pt-2 line-clamp-2">
                                            {project.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="flex-grow flex flex-col">
                                        <div className="space-y-3 flex-grow">
                                            <div>
                                                <h4 className="font-semibold text-foreground text-sm">
                                                    {language === 'en' ? 'The Challenge' : 'Zorluk'}
                                                </h4>
                                                <p className="text-muted-foreground text-xs line-clamp-3">
                                                    {project.challenge}
                                                </p>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-foreground text-sm">
                                                    {language === 'en' ? 'Our Solution' : 'Çözümümüz'}
                                                </h4>
                                                <p className="text-muted-foreground text-xs line-clamp-3">
                                                    {project.solution}
                                                </p>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-foreground text-sm">
                                                    {language === 'en' ? 'The Impact' : 'Etki'}
                                                </h4>
                                                <p className="text-muted-foreground text-xs line-clamp-2">
                                                    {project.impact}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="mt-4 pt-4 border-t">
                                            <div className="flex flex-wrap gap-1">
                                                {project.technologies.map((tech, i) => (
                                                    <Badge key={i} variant="outline" className="text-xs px-2 py-1">
                                                        {tech}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

interface PortfolioImageProps {
    src: string;
    alt: string;
    sizes: string;
}

const PortfolioImage = ({ src, alt, sizes }: PortfolioImageProps) => {
    const [imgSrc, setImgSrc] = useState(src);
    const [hasError, setHasError] = useState(false);
    const [fallbackAttempted, setFallbackAttempted] = useState(false);

    const handleError = () => {
        if (!fallbackAttempted) {
            // If the original image fails, try a generic engineering placeholder
            const fallbackUrl = `https://placehold.co/600x400/1e40af/ffffff?text=${encodeURIComponent(alt.substring(0, 20))}`;
            
            setImgSrc(fallbackUrl);
            setFallbackAttempted(true);
        } else {
            // If even the placeholder fails, show the SVG fallback
            setHasError(true);
        }
    };

    if (hasError) {
        // Render a professional engineering-themed fallback SVG
        return (
            <div className="relative h-full w-full bg-gray-100 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100"></div>
                <svg 
                    viewBox="0 0 100 100" 
                    className="w-16 h-16 text-indigo-500 z-10"
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                >
                    {/* Gear icon representing engineering */}
                    <circle cx="50" cy="50" r="35" strokeDasharray="5,5" />
                    <circle cx="50" cy="50" r="10" fill="currentColor" />
                    <path d="M50 15L55 25L65 20L70 30L80 25L85 35L75 40L80 50L75 60L85 65L80 75L70 70L65 80L55 75L50 85L45 75L35 80L30 70L20 75L15 65L25 60L20 50L25 40L15 35L20 25L30 30L35 20L45 25L50 15Z" />
                </svg>
                <span className="sr-only">{alt}</span>
            </div>
        );
    }

    return (
        <Image
            src={imgSrc}
            alt={alt}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes={sizes}
            onError={handleError}
            priority={false}
        />
    );
};