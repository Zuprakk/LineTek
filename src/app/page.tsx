
'use client';

import { useLanguage } from '@/contexts/language-context';
import { homeContent } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle, Cpu, Factory, Layers3, Lightbulb, Workflow, HardHat } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ProcessFlow } from '@/components/home/ProcessFlow';

export default function Home() {
  const { language } = useLanguage();
  const content = homeContent[language];
  const commonContent = homeContent.common;

  const services = [
    {
      icon: <Layers3 className="h-8 w-8 text-primary" />,
      image: PlaceHolderImages.find(p => p.id === 'service-electronics-design'),
      ...commonContent.services[0],
    },
    {
      icon: <HardHat className="h-8 w-8 text-primary" />,
      image: PlaceHolderImages.find(p => p.id === 'service-pcb-manufacturing'),
      ...commonContent.services[1],
    },
    {
      icon: <Workflow className="h-8 w-8 text-primary" />,
      image: PlaceHolderImages.find(p => p.id === 'service-embedded-systems'),
      ...commonContent.services[2],
    },
  ];

  const differentiators = [
    { icon: <Lightbulb className="h-6 w-6 text-accent" />, ...commonContent.differentiators[0] },
    { icon: <CheckCircle className="h-6 w-6 text-accent" />, ...commonContent.differentiators[1] },
    { icon: <Cpu className="h-6 w-6 text-accent" />, ...commonContent.differentiators[2] },
  ];
  
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');
  const differentiatorsImage = PlaceHolderImages.find(p => p.id === 'differentiators-image');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full bg-card pt-12 md:pt-24 lg:pt-32">
        <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 md:grid-cols-2 md:px-6 lg:gap-16">
          <div className="flex flex-col items-start space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              {content.hero.title}
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              {content.hero.subtitle}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="group bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/quote">
                  {content.hero.cta1}
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/services">
                  {content.hero.cta2}
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative h-64 w-full overflow-hidden rounded-xl shadow-2xl md:h-auto md:aspect-square">
            {heroImage && 
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                data-ai-hint={heroImage.imageHint}
              />
            }
          </div>
        </div>
        <div className="px-4 py-16 md:px-6"></div>
      </section>

      {/* Services Section */}
      <section id="services" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              {content.services.title}
            </h2>
            <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
              {content.services.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card key={index} className="flex transform-gpu flex-col overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl">
                {service.image && 
                  <div className="relative h-48 w-full">
                    <Image
                      src={service.image.imageUrl}
                      alt={service.image.description}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      data-ai-hint={service.image.imageHint}
                    />
                  </div>
                }
                <CardHeader>
                  <div className="mb-4 flex items-center gap-4">
                    {service.icon}
                    <CardTitle className="font-headline text-2xl">{service.title[language]}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{service.description[language]}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators Section */}
      <section className="w-full bg-card py-12 md:py-24 lg:py-32">
        <div className="container mx-auto grid items-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-24">
          <div className="space-y-6">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              {content.differentiators.title}
            </h2>
            <p className="text-muted-foreground md:text-xl">
              {content.differentiators.subtitle}
            </p>
            <ul className="space-y-4">
              {differentiators.map((item, index) => (
                <li key={index} className="flex items-start">
                  {item.icon}
                  <div className="ml-4">
                    <h3 className="font-headline text-lg font-semibold">{item.title[language]}</h3>
                    <p className="text-muted-foreground">{item.description[language]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-64 w-full overflow-hidden rounded-xl shadow-lg md:h-auto md:aspect-video">
            {differentiatorsImage &&
              <Image
                src={differentiatorsImage.imageUrl}
                alt={differentiatorsImage.description}
                fill
                className="object-cover"
                sizes="(max-width: 1023px) 100vw, 50vw"
                data-ai-hint={differentiatorsImage.imageHint}
              />
            }
          </div>
        </div>
      </section>

      {/* Process Flow Section */}
      <ProcessFlow />

      {/* Case Studies CTA */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto flex flex-col items-center justify-center space-y-6 px-4 text-center md:px-6">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            {content.caseStudies.title}
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
            {content.caseStudies.subtitle}
          </p>
          <Button asChild size="lg">
            <Link href="/portfolio">
              {content.caseStudies.cta}
            </Link>
          </Button>
        </div>
      </section>
      
      {/* Final CTA */}
      <section className="w-full bg-primary text-primary-foreground">
        <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-12 text-center md:flex-row md:px-6 md:py-16 md:text-left">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              {content.finalCta.title}
            </h2>
            <p className="max-w-2xl text-primary-foreground/80">
              {content.finalCta.subtitle}
            </p>
          </div>
          <Button asChild size="lg" className="group shrink-0 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/quote">
              {content.finalCta.cta}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

    
