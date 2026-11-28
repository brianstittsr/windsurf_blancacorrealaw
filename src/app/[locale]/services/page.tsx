import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import type { Metadata } from 'next';
import { Heart, Briefcase, Flag, Shield, FileText, Users, ArrowRight, CheckCircle } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'servicesPage' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

export default function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('servicesPage');

  const services = [
    {
      icon: Heart,
      title: t('s1Title'),
      description: t('s1Desc'),
      features: [t('s1F1'), t('s1F2'), t('s1F3'), t('s1F4'), t('s1F5')],
      link: '/pathways/family',
      color: 'primary',
    },
    {
      icon: Briefcase,
      title: t('s2Title'),
      description: t('s2Desc'),
      features: [t('s2F1'), t('s2F2'), t('s2F3'), t('s2F4'), t('s2F5')],
      link: '/pathways/employment',
      color: 'secondary',
    },
    {
      icon: Flag,
      title: t('s3Title'),
      description: t('s3Desc'),
      features: [t('s3F1'), t('s3F2'), t('s3F3'), t('s3F4'), t('s3F5')],
      link: '/pathways/citizenship',
      color: 'accent',
    },
    {
      icon: Shield,
      title: t('s4Title'),
      description: t('s4Desc'),
      features: [t('s4F1'), t('s4F2'), t('s4F3'), t('s4F4'), t('s4F5'), t('s4F6')],
      link: '/pathways/asylum',
      color: 'primary',
    },
    {
      icon: FileText,
      title: t('s5Title'),
      description: t('s5Desc'),
      features: [t('s5F1'), t('s5F2'), t('s5F3'), t('s5F4'), t('s5F5')],
      link: '/services/deportation-defense',
      color: 'secondary',
    },
    {
      icon: Users,
      title: t('s6Title'),
      description: t('s6Desc'),
      features: [t('s6F1'), t('s6F2'), t('s6F3'), t('s6F4'), t('s6F5')],
      link: '/contact',
      color: 'accent',
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20 overflow-hidden">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <h1 className="text-display font-serif font-bold text-neutral-900 mb-6">
                {t('heroTitle')}
              </h1>
              <p className="text-body text-neutral-700 mb-8">
                {t('heroText')}
              </p>
              <Link href="/consultation" className="btn-primary inline-flex items-center gap-2">
                {t('heroButton')}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="relative hidden lg:block">
              <Image
                src="/images/legal-scales.jpg"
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

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={service.title}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}
                >
                  {/* Icon & Title */}
                  <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                    <div className={`w-16 h-16 bg-${service.color}/10 rounded-lg flex items-center justify-center mb-6`}>
                      <Icon className={`w-8 h-8 text-${service.color}`} />
                    </div>
                    <h2 className="text-h2 font-bold text-neutral-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-neutral-700 mb-6">
                      {service.description}
                    </p>
                    <Link
                      href={service.link}
                      className={`inline-flex items-center gap-2 text-${service.color} font-semibold hover:gap-3 transition-all`}
                    >
                      {t('learnMore')}
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>

                  {/* Features List */}
                  <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                    <div className="bg-neutral-50 rounded-pathway p-8">
                      <h3 className="font-semibold text-neutral-900 mb-4">
                        {t('servicesInclude')}
                      </h3>
                      <ul className="space-y-3">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <CheckCircle className={`w-5 h-5 text-${service.color} flex-shrink-0 mt-0.5`} />
                            <span className="text-neutral-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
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

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">
                {t('proc1Title')}
              </h3>
              <p className="text-neutral-700">{t('proc1Text')}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">
                {t('proc2Title')}
              </h3>
              <p className="text-neutral-700">{t('proc2Text')}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">
                {t('proc3Title')}
              </h3>
              <p className="text-neutral-700">{t('proc3Text')}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">
                {t('proc4Title')}
              </h3>
              <p className="text-neutral-700">{t('proc4Text')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h1 font-bold text-neutral-900 mb-12 text-center">
              {t('whyTitle')}
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 mb-2">
                    {t('why1Title')}
                  </h3>
                  <p className="text-neutral-700 text-sm">{t('why1Text')}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 mb-2">
                    {t('why2Title')}
                  </h3>
                  <p className="text-neutral-700 text-sm">{t('why2Text')}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-accent-600 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 mb-2">
                    {t('why3Title')}
                  </h3>
                  <p className="text-neutral-700 text-sm">{t('why3Text')}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 mb-2">
                    {t('why4Title')}
                  </h3>
                  <p className="text-neutral-700 text-sm">{t('why4Text')}</p>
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
              href="/assessment"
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
