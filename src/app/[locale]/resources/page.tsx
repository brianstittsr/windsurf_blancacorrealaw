import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import type { Metadata } from 'next';
import { ArrowRight, ExternalLink, BookOpen, HelpCircle, Shield } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'resources' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

export default function ResourcesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('resources');

  const guides = [
    { title: t('g1Title'), description: t('g1Desc'), category: t('g1Cat'), link: '/pathways/family' },
    { title: t('g2Title'), description: t('g2Desc'), category: t('g2Cat'), link: '/pathways/citizenship' },
    { title: t('g3Title'), description: t('g3Desc'), category: t('g3Cat'), link: '/pathways/employment' },
    { title: t('g4Title'), description: t('g4Desc'), category: t('g4Cat'), link: '/consultation' },
  ];

  const usefulLinks = [
    { title: t('l1Title'), description: t('l1Desc'), url: 'https://www.uscis.gov' },
    { title: t('l2Title'), description: t('l2Desc'), url: 'https://egov.uscis.gov/casestatus/landing.do' },
    { title: t('l3Title'), description: t('l3Desc'), url: 'https://www.uscis.gov/forms' },
    { title: t('l4Title'), description: t('l4Desc'), url: 'https://egov.uscis.gov/processing-times/' },
    { title: t('l5Title'), description: t('l5Desc'), url: 'https://travel.state.gov/content/travel/en/us-visas.html' },
    { title: t('l6Title'), description: t('l6Desc'), url: 'https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html' },
  ];

  const faqs = [
    { question: t('faq1Q'), answer: t('faq1A') },
    { question: t('faq2Q'), answer: t('faq2A') },
    { question: t('faq3Q'), answer: t('faq3A') },
    { question: t('faq4Q'), answer: t('faq4A') },
    { question: t('faq5Q'), answer: t('faq5A') },
    { question: t('faq6Q'), answer: t('faq6A') },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-neutral-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
              {t('heroBadge')}
            </p>
            <h1 className="text-4xl md:text-5xl font-serif font-semibold text-neutral-800 leading-tight mb-6">
              {t('heroTitle')}
            </h1>
            <p className="text-lg text-neutral-600 leading-relaxed">
              {t('heroText')}
            </p>
          </div>
        </div>
      </section>

      {/* Guides Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-serif font-semibold text-neutral-800">
              {t('guidesTitle')}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {guides.map((guide) => (
              <Link
                key={guide.title}
                href={guide.link}
                className="card-elegant group flex flex-col"
              >
                <span className="text-xs font-medium text-primary uppercase tracking-wider mb-2">
                  {guide.category}
                </span>
                <h3 className="text-lg font-semibold text-neutral-800 mb-2 group-hover:text-primary transition-colors">
                  {guide.title}
                </h3>
                <p className="text-sm text-neutral-600 mb-4 flex-grow">
                  {guide.description}
                </p>
                <span className="inline-flex items-center gap-2 text-primary font-medium text-sm">
                  {t('readMore')}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Useful Links Section */}
      <section className="py-16 bg-neutral-50">
        <div className="container-custom">
          <div className="flex items-center gap-3 mb-8">
            <ExternalLink className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-serif font-semibold text-neutral-800">
              {t('linksTitle')}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {usefulLinks.map((link) => (
              <a
                key={link.title}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-xl border border-neutral-200 p-6 hover:shadow-md hover:border-primary/20 transition-all group"
              >
                <h3 className="font-semibold text-neutral-800 mb-2 group-hover:text-primary transition-colors flex items-center gap-2">
                  {link.title}
                  <ExternalLink className="w-4 h-4 text-neutral-400" />
                </h3>
                <p className="text-sm text-neutral-600">
                  {link.description}
                </p>
              </a>
            ))}
          </div>

          <p className="text-xs text-neutral-500 mt-6 text-center">
            {t('linksNote')}
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="flex items-center gap-3 mb-8">
            <HelpCircle className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-serif font-semibold text-neutral-800">
              {t('faqTitle')}
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-neutral-200 pb-6">
                <h3 className="font-semibold text-neutral-800 mb-3">
                  {faq.question}
                </h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-700">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-white mb-4">
              {t('ctaTitle')}
            </h2>
            <p className="text-primary-100 mb-8">
              {t('ctaText')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/consultation"
                className="bg-white text-primary-700 px-8 py-4 rounded-xl font-medium hover:bg-neutral-100 transition-colors inline-flex items-center justify-center gap-2"
              >
                {t('ctaButton1')}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="border border-white/30 text-white px-8 py-4 rounded-xl font-medium hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
              >
                {t('ctaButton2')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-neutral-100 border-t border-neutral-200">
        <div className="container-custom">
          <div className="flex items-start gap-3 max-w-4xl mx-auto">
            <Shield className="w-5 h-5 text-neutral-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-neutral-500">
              <strong>{t('disclaimerLabel')}</strong> {t('disclaimerText')}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
