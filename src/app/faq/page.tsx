'use client';

import { useLanguage } from '@/contexts/language-context';
import { faqPageContent } from '@/lib/content';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FaqPage() {
  const { language } = useLanguage();
  const content = faqPageContent[language];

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

      {/* FAQ Display Section */}
      <section className="py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          {content.faqs && content.faqs.length > 0 ? (
            <Accordion type="single" collapsible className="w-full">
              {content.faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center text-muted-foreground">
              <p>{language === 'en' ? 'No FAQs are available at the moment.' : 'Şu anda SSS mevcut değil.'}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
