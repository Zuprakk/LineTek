'use client';

import { useLanguage } from '@/contexts/language-context';
import { materialsPageContent } from '@/lib/content';
import { materialsData } from '@/lib/materials-data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function MaterialsPage() {
  const { language } = useLanguage();
  const content = materialsPageContent[language];

  const fdmMaterials = materialsData.filter((m) => m.technology === 'FDM');
  const slaMaterials = materialsData.filter((m) => m.technology === 'SLA');

  const MaterialProperty = ({ label, value }: { label: string; value: number }) => (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <span className="text-sm font-semibold text-foreground">{value}/10</span>
      </div>
      <Progress value={value * 10} className="h-2" />
    </div>
  );

  const MaterialCard = ({ materialId }: { materialId: string }) => {
    const material = materialsData.find(m => m.id === materialId);
    const materialContent = content.materials[materialId];

    if (!material || !materialContent) return null;

    return (
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-xl">{materialContent.name}</CardTitle>
          <CardDescription>{material.technology}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col justify-between">
          <div>
            <p className="text-muted-foreground mb-6 text-sm">{materialContent.description}</p>
            <div className="space-y-4 mb-6">
              <MaterialProperty label={content.properties.strength} value={material.properties.strength} />
              <MaterialProperty label={content.properties.heatResistance} value={material.properties.heatResistance} />
              <MaterialProperty label={content.properties.flexibility} value={material.properties.flexibility} />
              <MaterialProperty label={content.properties.detail} value={material.properties.detail} />
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-sm">{content.bestForTitle}</h4>
            <div className="flex flex-wrap gap-2">
              {materialContent.bestFor.map((useCase) => (
                <Badge key={useCase} variant="secondary">{useCase}</Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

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

      {/* Materials Section */}
      <section className="py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <Tabs defaultValue="fdm" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-lg mx-auto mb-12">
              <TabsTrigger value="fdm">FDM (Filament)</TabsTrigger>
              <TabsTrigger value="sla">SLA (Resin)</TabsTrigger>
            </TabsList>
            <TabsContent value="fdm">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {fdmMaterials.map((material) => (
                  <MaterialCard key={material.id} materialId={material.id} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="sla">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {slaMaterials.map((material) => (
                  <MaterialCard key={material.id} materialId={material.id} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-primary text-primary-foreground">
        <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-12 text-center md:flex-row md:px-6 md:py-16 md:text-left">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              {content.cta.title}
            </h2>
            <p className="max-w-2xl text-primary-foreground/80">
              {content.cta.subtitle}
            </p>
          </div>
          <Button asChild size="lg" className="group shrink-0 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/quote">
              {content.cta.button}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
