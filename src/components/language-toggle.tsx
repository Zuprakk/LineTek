'use client';

import { useLanguage } from '@/contexts/language-context';
import { Button } from '@/components/ui/button';

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <Button variant="ghost" size="sm" onClick={toggleLanguage} className="w-16 font-medium">
      {language === 'en' ? 'TR' : 'EN'}
      <span className="sr-only">Toggle language</span>
    </Button>
  );
}
