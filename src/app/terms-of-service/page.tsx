'use client';

import { useLanguage } from '@/contexts/language-context';

export default function TermsOfServicePage() {
    const { language } = useLanguage();
    const content = {
        en: {
            title: 'Terms of Service',
            body: 'Our terms of service will be detailed here shortly. Please check back for updates.',
        },
        tr: {
            title: 'Hizmet Şartları',
            body: 'Hizmet şartlarımızın detayları yakında burada yayınlanacaktır. Güncellemeler için lütfen tekrar kontrol edin.',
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
