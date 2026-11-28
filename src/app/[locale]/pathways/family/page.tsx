import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import type { Metadata } from 'next';
import { Heart, ArrowRight, CheckCircle, Clock, FileText, Users, AlertCircle } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'pathwayFamily' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

export default function FamilyImmigrationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('pathwayFamily');

  const processSteps = [
    { step: 1, title: t('step1Title'), description: t('step1Desc'), duration: t('step1Dur') },
    { step: 2, title: t('step2Title'), description: t('step2Desc'), duration: t('step2Dur') },
    { step: 3, title: t('step3Title'), description: t('step3Desc'), duration: t('step3Dur') },
    { step: 4, title: t('step4Title'), description: t('step4Desc'), duration: t('step4Dur') },
    { step: 5, title: t('step5Title'), description: t('step5Desc'), duration: t('step5Dur') },
    { step: 6, title: t('step6Title'), description: t('step6Desc'), duration: t('step6Dur') },
  ];

  const categories = [
    {
      title: t('cat1Title'),
      icon: Heart,
      color: 'primary',
      relationships: [t('cat1R1'), t('cat1R2'), t('cat1R3')],
      benefits: [t('cat1B1'), t('cat1B2'), t('cat1B3')],
    },
    {
      title: t('cat2Title'),
      icon: Users,
      color: 'secondary',
      relationships: [t('cat2R1'), t('cat2R2'), t('cat2R3'), t('cat2R4'), t('cat2R5')],
      benefits: [t('cat2B1'), t('cat2B2'), t('cat2B3')],
    },
  ];

  const requirements = [
    {
      title: t('req1Title'),
      items: [t('req1I1'), t('req1I2'), t('req1I3'), t('req1I4')],
    },
    {
      title: t('req2Title'),
      items: [t('req2I1'), t('req2I2'), t('req2I3'), t('req2I4')],
    },
    {
      title: t('req3Title'),
      items: [t('req3I1'), t('req3I2'), t('req3I3'), t('req3I4'), t('req3I5')],
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-soft mb-6">
                <Heart className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-neutral-700">
                  {t('heroBadge')}
                </span>
              </div>

              <h1 className="text-display font-bold text-neutral-900 mb-6">
                {t('heroTitle')}
              </h1>

              <p className="text-body text-neutral-700 mb-8">
                {t('heroText')}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/consultation" className="btn-primary inline-flex items-center justify-center gap-2">
                  {t('heroButton1')}
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/assessment" className="btn-outline inline-flex items-center justify-center gap-2">
                  {t('heroButton2')}
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-pathway shadow-card p-8">
              <h3 className="text-xl font-bold text-neutral-900 mb-4">
                {t('quickFacts')}
              </h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-neutral-900">{t('fact1Title')}</p>
                    <p className="text-sm text-neutral-600">{t('fact1Text')}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-neutral-900">{t('fact2Title')}</p>
                    <p className="text-sm text-neutral-600">{t('fact2Text')}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Users className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-neutral-900">{t('fact3Title')}</p>
                    <p className="text-sm text-neutral-600">{t('fact3Text')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-h1 font-bold text-neutral-900 mb-4">
              {t('categoriesTitle')}
            </h2>
            <p className="text-body text-neutral-700 max-w-2xl mx-auto">
              {t('categoriesText')}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.title} className="card-pathway">
                  <div className={`w-12 h-12 bg-${category.color}/10 rounded-lg flex items-center justify-center mb-6`}>
                    <Icon className={`w-6 h-6 text-${category.color}`} />
                  </div>

                  <h3 className="text-h3 font-bold text-neutral-900 mb-4">
                    {category.title}
                  </h3>

                  <div className="mb-6">
                    <p className="font-semibold text-neutral-900 mb-3">{t('eligibleRels')}</p>
                    <ul className="space-y-2">
                      {category.relationships.map((rel) => (
                        <li key={rel} className="flex items-start gap-2 text-neutral-700">
                          <CheckCircle className={`w-5 h-5 text-${category.color} flex-shrink-0 mt-0.5`} />
                          <span>{rel}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-semibold text-neutral-900 mb-3">{t('benefitsLabel')}</p>
                    <ul className="space-y-2">
                      {category.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2 text-neutral-700">
                          <CheckCircle className={`w-5 h-5 text-${category.color} flex-shrink-0 mt-0.5`} />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-h1 font-bold text-neutral-900 mb-4">
              {t('processTitle')}
            </h2>
            <p className="text-body text-neutral-700 max-w-2xl mx-auto">
              {t('processText')}
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {processSteps.map((step, index) => (
                <div key={step.step} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                      {step.step}
                    </div>
                    {index < processSteps.length - 1 && (
                      <div className="w-0.5 h-16 bg-primary/20 mx-auto mt-4" />
                    )}
                  </div>

                  <div className="flex-1 pb-8">
                    <div className="bg-white rounded-lg p-6 shadow-soft">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-neutral-900">
                          {step.title}
                        </h3>
                        <span className="text-sm font-medium text-primary bg-primary-50 px-3 py-1 rounded-full">
                          {step.duration}
                        </span>
                      </div>
                      <p className="text-neutral-700">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-h1 font-bold text-neutral-900 mb-4">
              {t('reqsTitle')}
            </h2>
            <p className="text-body text-neutral-700 max-w-2xl mx-auto">
              {t('reqsText')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {requirements.map((req) => (
              <div key={req.title} className="bg-neutral-50 rounded-pathway p-6">
                <h3 className="text-xl font-bold text-neutral-900 mb-4">
                  {req.title}
                </h3>
                <ul className="space-y-3">
                  {req.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-neutral-700">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Challenges */}
      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h1 font-bold text-neutral-900 mb-8 text-center">
              {t('challengesTitle')}
            </h2>

            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border-l-4 border-primary">
                <div className="flex gap-4">
                  <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-2">{t('ch1Title')}</h3>
                    <p className="text-neutral-700 mb-2">{t('ch1Desc')}</p>
                    <p className="text-sm text-neutral-600">
                      <strong>{t('ourSolution')}</strong> {t('ch1Sol')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 border-l-4 border-secondary">
                <div className="flex gap-4">
                  <AlertCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-2">{t('ch2Title')}</h3>
                    <p className="text-neutral-700 mb-2">{t('ch2Desc')}</p>
                    <p className="text-sm text-neutral-600">
                      <strong>{t('ourSolution')}</strong> {t('ch2Sol')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 border-l-4 border-accent-600">
                <div className="flex gap-4">
                  <AlertCircle className="w-6 h-6 text-accent-700 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-2">{t('ch3Title')}</h3>
                    <p className="text-neutral-700 mb-2">{t('ch3Desc')}</p>
                    <p className="text-sm text-neutral-600">
                      <strong>{t('ourSolution')}</strong> {t('ch3Sol')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-700">
        <div className="container-custom text-center">
          <h2 className="text-h1 font-bold text-white mb-6">
            {t('ctaTitle')}
          </h2>
          <p className="text-xl text-primary-50 mb-8 max-w-2xl mx-auto">
            {t('ctaText')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/consultation"
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold transition-all duration-200 hover:bg-primary-50 focus:ring-4 focus:ring-white/20 inline-flex items-center justify-center gap-2"
            >
              {t('ctaButton1')}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 hover:bg-white/10 focus:ring-4 focus:ring-white/20 inline-flex items-center justify-center gap-2"
            >
              {t('ctaButton2')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
