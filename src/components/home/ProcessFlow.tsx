
'use client';

import { useLanguage } from '@/contexts/language-context';
import { homeContent } from '@/lib/content';
import { FileUp, SearchCheck, Printer, Truck, ChevronRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export function ProcessFlow() {
  const { language } = useLanguage();
  const content = homeContent[language];

  const icons = [
    <FileUp key={1} className="h-10 w-10 text-primary" />,
    <SearchCheck key={2} className="h-10 w-10 text-primary" />,
    <Printer key={3} className="h-10 w-10 text-primary" />,
    <Truck key={4} className="h-10 w-10 text-primary" />,
  ];

  return (
    <section id="process" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            {content.processFlow.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
            {content.processFlow.subtitle}
          </p>
        </div>
        <div className="relative">
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-4">
            {content.processFlow.steps.map((step, index) => (
              <div key={index} className="relative flex flex-col items-center text-center">
                <Card className="flex w-full flex-grow flex-col">
                  <CardHeader>
                    <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                      {icons[index]}
                    </div>
                    <CardTitle className="font-headline text-xl">{step.title}</CardTitle>
                  </CardHeader>
                  <CardDescription className="px-6 pb-6">{step.description}</CardDescription>
                </Card>
                {index < content.processFlow.steps.length - 1 && (
                  <ChevronRight className="absolute right-[-1.5rem] top-1/2 hidden -translate-y-1/2 text-muted-foreground/50 md:block" size={32} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
