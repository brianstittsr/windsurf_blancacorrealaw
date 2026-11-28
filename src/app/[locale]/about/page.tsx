import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import type { Metadata } from 'next';
import { Scale, Heart, Users, Award, BookOpen, Globe } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

export default function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('about');

  return (
    <main className="min-h-screen">
      {/* Hero Section with Image */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20 overflow-hidden">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <h1 className="text-display font-serif font-bold text-neutral-900 mb-6">
                {t('heroTitle')}
              </h1>
              <p className="text-body text-neutral-700">
                {t('heroText')}
              </p>
            </div>
            <div className="relative hidden lg:block">
              <Image
                src="/images/courthouse.jpg"
                alt={t('heroImageAlt')}
                width={600}
                height={400}
                className="rounded-2xl shadow-xl object-cover"
              />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Attorney Bio Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Attorney Image */}
            <div className="order-2 lg:order-1">
              <div className="relative">
                <Image
                  src="/images/attorney-supporting-client.png"
                  alt={t('bioImageAlt')}
                  width={500}
                  height={625}
                  className="rounded-2xl shadow-xl object-cover"
                />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/20 rounded-full blur-xl"></div>
              </div>
            </div>

            {/* Bio Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-h1 font-bold text-neutral-900 mb-6">
                {t('bioTitle')}
              </h2>
              <div className="space-y-4 text-neutral-700">
                <p>{t('bioP1')}</p>
                <p>{t('bioP2')}</p>
                <p>{t('bioP3')}</p>
              </div>

              {/* Credentials */}
              <div className="mt-8 space-y-3">
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-neutral-900">{t('cred1Title')}</p>
                    <p className="text-sm text-neutral-600">{t('cred1Text')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-neutral-900">{t('cred2Title')}</p>
                    <p className="text-sm text-neutral-600">{t('cred2Text')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-neutral-900">{t('cred3Title')}</p>
                    <p className="text-sm text-neutral-600">{t('cred3Text')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-h1 font-bold text-neutral-900 mb-4">
              {t('valuesTitle')}
            </h2>
            <p className="text-body text-neutral-700 max-w-2xl mx-auto">
              {t('valuesText')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Compassion */}
            <div className="card-pathway">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">
                {t('value1Title')}
              </h3>
              <p className="text-neutral-700">{t('value1Text')}</p>
            </div>

            {/* Excellence */}
            <div className="card-pathway">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">
                {t('value2Title')}
              </h3>
              <p className="text-neutral-700">{t('value2Text')}</p>
            </div>

            {/* Accessibility */}
            <div className="card-pathway">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-accent-700" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">
                {t('value3Title')}
              </h3>
              <p className="text-neutral-700">{t('value3Text')}</p>
            </div>

            {/* Integrity */}
            <div className="card-pathway">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Scale className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">
                {t('value4Title')}
              </h3>
              <p className="text-neutral-700">{t('value4Text')}</p>
            </div>

            {/* Partnership */}
            <div className="card-pathway">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">
                {t('value5Title')}
              </h3>
              <p className="text-neutral-700">{t('value5Text')}</p>
            </div>

            {/* Education */}
            <div className="card-pathway">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-accent-700" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">
                {t('value6Title')}
              </h3>
              <p className="text-neutral-700">{t('value6Text')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h1 font-bold text-neutral-900 mb-8 text-center">
              {t('approachTitle')}
            </h2>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {t('step1Title')}
                  </h3>
                  <p className="text-neutral-700">{t('step1Text')}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {t('step2Title')}
                  </h3>
                  <p className="text-neutral-700">{t('step2Text')}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-accent-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {t('step3Title')}
                  </h3>
                  <p className="text-neutral-700">{t('step3Text')}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    4
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">
                    {t('step4Title')}
                  </h3>
                  <p className="text-neutral-700">{t('step4Text')}</p>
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
          <Link
            href="/consultation"
            className="bg-white text-primary px-8 py-4 rounded-lg font-semibold transition-all duration-200 hover:bg-primary-50 focus:ring-4 focus:ring-white/20 inline-flex items-center justify-center gap-2"
          >
            {t('ctaButton')}
          </Link>
        </div>
      </section>
    </main>
  );
}
