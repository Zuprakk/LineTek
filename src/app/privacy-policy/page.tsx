'use client';

import { useLanguage } from '@/contexts/language-context';

export default function PrivacyPolicyPage() {
  const { language } = useLanguage();
  const content = {
    en: {
      title: 'Privacy Policy',
      body: 'Our privacy policy details will be available here soon. We are committed to protecting your data and privacy.',
    },
    tr: {
      title: 'Gizlilik Politikası',
      body: 'Gizlilik politikamızın detayları yakında burada yayınlanacaktır. Verilerinizi ve gizliliğinizi korumaya kararlıyız.',
    },
  };
  const pageContent = content[language];

  return (
    <div className="container mx-auto min-h-[calc(100vh-400px)] py-12 px-4 md:px-6 lg:py-24">
      <div className="prose prose-lg max-w-4xl mx-auto">
        <h1>{pageContent.title}</h1>
        <p>{pageContent.body}</p>
      </div>
    </div>
  );
}
