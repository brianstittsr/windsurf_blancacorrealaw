import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import type { Metadata } from 'next';
import { Briefcase, ArrowRight, CheckCircle, Clock, FileText, Building, AlertCircle } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'pathwayEmployment' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

export default function EmploymentImmigrationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('pathwayEmployment');

  const visaTypes = [
    {
      title: t('v1Title'),
      description: t('v1Desc'),
      duration: t('v1Dur'),
      requirements: [t('v1R1'), t('v1R2'), t('v1R3'), t('v1R4')],
      benefits: [t('v1B1'), t('v1B2'), t('v1B3')],
    },
    {
      title: t('v2Title'),
      description: t('v2Desc'),
      duration: t('v2Dur'),
      requirements: [t('v2R1'), t('v2R2'), t('v2R3'), t('v2R4')],
      benefits: [t('v2B1'), t('v2B2'), t('v2B3')],
    },
    {
      title: t('v3Title'),
      description: t('v3Desc'),
      duration: t('v3Dur'),
      requirements: [t('v3R1'), t('v3R2'), t('v3R3'), t('v3R4')],
      benefits: [t('v3B1'), t('v3B2'), t('v3B3')],
    },
    {
      title: t('v4Title'),
      description: t('v4Desc'),
      duration: t('v4Dur'),
      requirements: [t('v4R1'), t('v4R2'), t('v4R3'), t('v4R4')],
      benefits: [t('v4B1'), t('v4B2'), t('v4B3')],
    },
  ];

  const greenCardCategories = [
    {
      category: 'EB-1',
      title: t('gc1Title'),
      description: t('gc1Desc'),
      waitTime: t('gc1Wait'),
      noLaborCert: true,
    },
    {
      category: 'EB-2',
      title: t('gc2Title'),
      description: t('gc2Desc'),
      waitTime: t('gc2Wait'),
      noLaborCert: false,
    },
    {
      category: 'EB-3',
      title: t('gc3Title'),
      description: t('gc3Desc'),
      waitTime: t('gc3Wait'),
      noLaborCert: false,
    },
  ];

  const processSteps = [
    { step: 1, title: t('step1Title'), description: t('step1Desc'), duration: t('step1Dur') },
    { step: 2, title: t('step2Title'), description: t('step2Desc'), duration: t('step2Dur') },
    { step: 3, title: t('step3Title'), description: t('step3Desc'), duration: t('step3Dur') },
    { step: 4, title: t('step4Title'), description: t('step4Desc'), duration: t('step4Dur') },
    { step: 5, title: t('step5Title'), description: t('step5Desc'), duration: t('step5Dur') },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary-50 via-white to-primary-50 py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-soft mb-6">
                <Briefcase className="w-4 h-4 text-secondary" />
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
                  <Clock className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-neutral-900">{t('fact1Title')}</p>
                    <p className="text-sm text-neutral-600">{t('fact1Text')}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <FileText className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-neutral-900">{t('fact2Title')}</p>
                    <p className="text-sm text-neutral-600">{t('fact2Text')}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Building className="w-5 h-5 text-secondary flex-shrink-0 mt-1" />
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

      {/* Work Visa Types */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-h1 font-bold text-neutral-900 mb-4">
              {t('visasTitle')}
            </h2>
            <p className="text-body text-neutral-700 max-w-2xl mx-auto">
              {t('visasText')}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {visaTypes.map((visa) => (
              <div key={visa.title} className="card-pathway">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-h3 font-bold text-neutral-900">
                    {visa.title}
                  </h3>
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-5 h-5 text-secondary" />
                  </div>
                </div>

                <p className="text-neutral-700 mb-4">{visa.description}</p>

                <div className="bg-secondary-50 rounded-lg px-4 py-2 mb-6 inline-block">
                  <p className="text-sm font-medium text-secondary-900">
                    {t('durationLabel')} {visa.duration}
                  </p>
                </div>

                <div className="mb-6">
                  <p className="font-semibold text-neutral-900 mb-3">{t('reqsLabel')}</p>
                  <ul className="space-y-2">
                    {visa.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2 text-sm text-neutral-700">
                        <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-neutral-900 mb-3">{t('benefitsLabel')}</p>
                  <ul className="space-y-2">
                    {visa.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-sm text-neutral-700">
                        <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Green Card Categories */}
      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-h1 font-bold text-neutral-900 mb-4">
              {t('gcTitle')}
            </h2>
            <p className="text-body text-neutral-700 max-w-2xl mx-auto">
              {t('gcText')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {greenCardCategories.map((gc) => (
              <div key={gc.category} className="bg-white rounded-pathway p-6 shadow-card">
                <div className="text-center mb-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full text-white font-bold text-xl mb-3">
                    {gc.category}
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {gc.title}
                  </h3>
                </div>

                <p className="text-neutral-700 text-sm mb-4 text-center">
                  {gc.description}
                </p>

                <div className="space-y-3">
                  <div className="bg-neutral-50 rounded-lg p-3">
                    <p className="text-xs font-semibold text-neutral-600 mb-1">{t('waitLabel')}</p>
                    <p className="text-sm font-medium text-neutral-900">{gc.waitTime}</p>
                  </div>

                  {gc.noLaborCert && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <p className="text-xs font-semibold text-green-800">
                        {t('noLaborCert')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-white">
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
                    <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold">
                      {step.step}
                    </div>
                    {index < processSteps.length - 1 && (
                      <div className="w-0.5 h-16 bg-secondary/20 mx-auto mt-4" />
                    )}
                  </div>

                  <div className="flex-1 pb-8">
                    <div className="bg-neutral-50 rounded-lg p-6">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-neutral-900">
                          {step.title}
                        </h3>
                        <span className="text-sm font-medium text-secondary bg-secondary-50 px-3 py-1 rounded-full">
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

      {/* Common Challenges */}
      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h1 font-bold text-neutral-900 mb-8 text-center">
              {t('challengesTitle')}
            </h2>

            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 border-l-4 border-secondary">
                <div className="flex gap-4">
                  <AlertCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-2">{t('ch1Title')}</h3>
                    <p className="text-neutral-700 mb-2">{t('ch1Desc')}</p>
                    <p className="text-sm text-neutral-600">
                      <strong>{t('ourSolution')}</strong> {t('ch1Sol')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 border-l-4 border-primary">
                <div className="flex gap-4">
                  <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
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

      {/* For Employers */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-h1 font-bold text-neutral-900 mb-6">
              {t('employersTitle')}
            </h2>
            <p className="text-body text-neutral-700 mb-8">
              {t('employersText')}
            </p>

            <div className="grid md:grid-cols-2 gap-6 text-left mb-8">
              <div className="bg-neutral-50 rounded-lg p-6">
                <h3 className="font-bold text-neutral-900 mb-3">{t('empHelpTitle')}</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-neutral-700">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>{t('empHelp1')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-neutral-700">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>{t('empHelp2')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-neutral-700">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>{t('empHelp3')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-neutral-700">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>{t('empHelp4')}</span>
                  </li>
                </ul>
              </div>

              <div className="bg-neutral-50 rounded-lg p-6">
                <h3 className="font-bold text-neutral-900 mb-3">{t('empBenTitle')}</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-neutral-700">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>{t('empBen1')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-neutral-700">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>{t('empBen2')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-neutral-700">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>{t('empBen3')}</span>
                  </li>
                  <li className="flex items-start gap-2 text-neutral-700">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span>{t('empBen4')}</span>
                  </li>
                </ul>
              </div>
            </div>

            <Link href="/consultation" className="btn-primary inline-flex items-center gap-2">
              {t('empButton')}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-secondary to-secondary-700">
        <div className="container-custom text-center">
          <h2 className="text-h1 font-bold text-white mb-6">
            {t('ctaTitle')}
          </h2>
          <p className="text-xl text-secondary-50 mb-8 max-w-2xl mx-auto">
            {t('ctaText')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/consultation"
              className="bg-white text-secondary px-8 py-4 rounded-lg font-semibold transition-all duration-200 hover:bg-secondary-50 focus:ring-4 focus:ring-white/20 inline-flex items-center justify-center gap-2"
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
