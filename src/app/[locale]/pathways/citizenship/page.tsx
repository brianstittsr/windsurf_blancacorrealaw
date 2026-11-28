import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import type { Metadata } from 'next';
import { Flag, ArrowRight, CheckCircle, Clock, FileText, BookOpen, AlertCircle, Award, Briefcase, Users, Shield, Heart } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'pathwayCitizenship' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

export default function CitizenshipPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('pathwayCitizenship');

  const eligibilityPaths = [
    {
      title: t('e1Title'),
      description: t('e1Desc'),
      icon: Clock,
      requirements: [t('e1R1'), t('e1R2'), t('e1R3'), t('e1R4'), t('e1R5')],
    },
    {
      title: t('e2Title'),
      description: t('e2Desc'),
      icon: CheckCircle,
      requirements: [t('e2R1'), t('e2R2'), t('e2R3'), t('e2R4'), t('e2R5')],
    },
    {
      title: t('e3Title'),
      description: t('e3Desc'),
      icon: Award,
      requirements: [t('e3R1'), t('e3R2'), t('e3R3'), t('e3R4'), t('e3R5')],
    },
  ];

  const processSteps = [
    {
      step: 1,
      title: t('step1Title'),
      description: t('step1Desc'),
      duration: t('step1Dur'),
      details: [t('step1D1'), t('step1D2'), t('step1D3'), t('step1D4')],
    },
    {
      step: 2,
      title: t('step2Title'),
      description: t('step2Desc'),
      duration: t('step2Dur'),
      details: [t('step2D1'), t('step2D2'), t('step2D3'), t('step2D4')],
    },
    {
      step: 3,
      title: t('step3Title'),
      description: t('step3Desc'),
      duration: t('step3Dur'),
      details: [t('step3D1'), t('step3D2'), t('step3D3'), t('step3D4')],
    },
    {
      step: 4,
      title: t('step4Title'),
      description: t('step4Desc'),
      duration: t('step4Dur'),
      details: [t('step4D1'), t('step4D2'), t('step4D3'), t('step4D4')],
    },
    {
      step: 5,
      title: t('step5Title'),
      description: t('step5Desc'),
      duration: t('step5Dur'),
      details: [t('step5D1'), t('step5D2'), t('step5D3'), t('step5D4')],
    },
    {
      step: 6,
      title: t('step6Title'),
      description: t('step6Desc'),
      duration: t('step6Dur'),
      details: [t('step6D1'), t('step6D2'), t('step6D3'), t('step6D4')],
    },
  ];

  const testPreparation = [
    {
      test: t('test1Title'),
      components: [t('test1C1'), t('test1C2'), t('test1C3')],
      tips: [t('test1T1'), t('test1T2'), t('test1T3')],
    },
    {
      test: t('test2Title'),
      components: [t('test2C1'), t('test2C2'), t('test2C3')],
      tips: [t('test2T1'), t('test2T2'), t('test2T3')],
    },
  ];

  const benefits = [
    { title: t('b1Title'), description: t('b1Desc'), icon: CheckCircle },
    { title: t('b2Title'), description: t('b2Desc'), icon: Flag },
    { title: t('b3Title'), description: t('b3Desc'), icon: Briefcase },
    { title: t('b4Title'), description: t('b4Desc'), icon: Users },
    { title: t('b5Title'), description: t('b5Desc'), icon: Shield },
    { title: t('b6Title'), description: t('b6Desc'), icon: Heart },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent-50 via-white to-primary-50 py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-soft mb-6">
                <Flag className="w-4 h-4 text-accent-700" />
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
                  <Clock className="w-5 h-5 text-accent-700 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-neutral-900">{t('fact1Title')}</p>
                    <p className="text-sm text-neutral-600">{t('fact1Text')}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <FileText className="w-5 h-5 text-accent-700 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-neutral-900">{t('fact2Title')}</p>
                    <p className="text-sm text-neutral-600">{t('fact2Text')}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <BookOpen className="w-5 h-5 text-accent-700 flex-shrink-0 mt-1" />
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

      {/* Eligibility Paths */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-h1 font-bold text-neutral-900 mb-4">
              {t('pathsTitle')}
            </h2>
            <p className="text-body text-neutral-700 max-w-2xl mx-auto">
              {t('pathsText')}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {eligibilityPaths.map((path) => {
              const Icon = path.icon;
              return (
                <div key={path.title} className="card-pathway">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-accent-700" />
                  </div>

                  <h3 className="text-h3 font-bold text-neutral-900 mb-2">
                    {path.title}
                  </h3>
                  <p className="text-sm text-neutral-600 mb-6">{path.description}</p>

                  <ul className="space-y-3">
                    {path.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2 text-neutral-700">
                        <CheckCircle className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{req}</span>
                      </li>
                    ))}
                  </ul>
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

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {processSteps.map((step) => (
                <div key={step.step} className="bg-white rounded-pathway p-6 shadow-soft">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 bg-accent-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-neutral-900 mb-1">
                        {step.title}
                      </h3>
                      <span className="text-xs font-medium text-accent-700 bg-accent-50 px-2 py-1 rounded">
                        {step.duration}
                      </span>
                    </div>
                  </div>

                  <p className="text-neutral-700 mb-4">{step.description}</p>

                  <ul className="space-y-2">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2 text-sm text-neutral-600">
                        <CheckCircle className="w-4 h-4 text-accent-700 flex-shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Test Preparation */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-h1 font-bold text-neutral-900 mb-4">
              {t('testTitle')}
            </h2>
            <p className="text-body text-neutral-700 max-w-2xl mx-auto">
              {t('testText')}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testPreparation.map((test) => (
              <div key={test.test} className="bg-accent-50 rounded-pathway p-8">
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="w-8 h-8 text-accent-700" />
                  <h3 className="text-h3 font-bold text-neutral-900">
                    {test.test}
                  </h3>
                </div>

                <div className="mb-6">
                  <p className="font-semibold text-neutral-900 mb-3">{t('componentsLabel')}</p>
                  <ul className="space-y-2">
                    {test.components.map((component) => (
                      <li key={component} className="flex items-start gap-2 text-neutral-700">
                        <CheckCircle className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{component}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-neutral-900 mb-3">{t('tipsLabel')}</p>
                  <ul className="space-y-2">
                    {test.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2 text-neutral-700">
                        <ArrowRight className="w-5 h-5 text-accent-700 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-neutral-50 rounded-lg p-6 max-w-2xl mx-auto">
              <h4 className="font-bold text-neutral-900 mb-3">{t('exemptTitle')}</h4>
              <p className="text-neutral-700 text-sm mb-4">
                {t('exemptText')}
              </p>
              <Link href="/consultation" className="text-accent-700 font-semibold hover:text-accent-800 inline-flex items-center gap-2">
                {t('exemptLink')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits of Citizenship */}
      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-h1 font-bold text-neutral-900 mb-4">
              {t('benefitsTitle')}
            </h2>
            <p className="text-body text-neutral-700 max-w-2xl mx-auto">
              {t('benefitsText')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="bg-white rounded-lg p-6 text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-accent-700" />
                  </div>
                  <h3 className="font-bold text-neutral-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-neutral-600">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Common Issues */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h1 font-bold text-neutral-900 mb-8 text-center">
              {t('issuesTitle')}
            </h2>

            <div className="space-y-6">
              <div className="bg-neutral-50 rounded-lg p-6 border-l-4 border-accent-600">
                <div className="flex gap-4">
                  <AlertCircle className="w-6 h-6 text-accent-700 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-2">{t('i1Title')}</h3>
                    <p className="text-neutral-700 mb-2">{t('i1Desc')}</p>
                    <p className="text-sm text-neutral-600">
                      <strong>{t('ourSolution')}</strong> {t('i1Sol')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-neutral-50 rounded-lg p-6 border-l-4 border-primary">
                <div className="flex gap-4">
                  <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-2">{t('i2Title')}</h3>
                    <p className="text-neutral-700 mb-2">{t('i2Desc')}</p>
                    <p className="text-sm text-neutral-600">
                      <strong>{t('ourSolution')}</strong> {t('i2Sol')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-neutral-50 rounded-lg p-6 border-l-4 border-secondary">
                <div className="flex gap-4">
                  <AlertCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-neutral-900 mb-2">{t('i3Title')}</h3>
                    <p className="text-neutral-700 mb-2">{t('i3Desc')}</p>
                    <p className="text-sm text-neutral-600">
                      <strong>{t('ourSolution')}</strong> {t('i3Sol')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-accent-600 to-accent-700">
        <div className="container-custom text-center">
          <h2 className="text-h1 font-bold text-white mb-6">
            {t('ctaTitle')}
          </h2>
          <p className="text-xl text-accent-50 mb-8 max-w-2xl mx-auto">
            {t('ctaText')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/consultation"
              className="bg-white text-accent-700 px-8 py-4 rounded-lg font-semibold transition-all duration-200 hover:bg-accent-50 focus:ring-4 focus:ring-white/20 inline-flex items-center justify-center gap-2"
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
