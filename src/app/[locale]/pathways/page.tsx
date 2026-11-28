import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import type { Metadata } from 'next';
import { ArrowRight, Heart, Users, Scale, Shield, FileText, Globe } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'pathways' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

export default function PathwaysPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('pathways');

  const pathways = [
    {
      icon: Heart,
      title: t('p1Title'),
      description: t('p1Desc'),
      features: [t('p1F1'), t('p1F2'), t('p1F3'), t('p1F4')],
      link: '/pathways/family',
      color: 'primary',
    },
    {
      icon: Users,
      title: t('p2Title'),
      description: t('p2Desc'),
      features: [t('p2F1'), t('p2F2'), t('p2F3'), t('p2F4')],
      link: '/pathways/employment',
      color: 'secondary',
    },
    {
      icon: Scale,
      title: t('p3Title'),
      description: t('p3Desc'),
      features: [t('p3F1'), t('p3F2'), t('p3F3'), t('p3F4')],
      link: '/pathways/citizenship',
      color: 'accent',
    },
    {
      icon: Shield,
      title: t('p4Title'),
      description: t('p4Desc'),
      features: [t('p4F1'), t('p4F2'), t('p4F3'), t('p4F4')],
      link: '/services',
      color: 'secondary',
    },
    {
      icon: FileText,
      title: t('p5Title'),
      description: t('p5Desc'),
      features: [t('p5F1'), t('p5F2'), t('p5F3'), t('p5F4')],
      link: '/services',
      color: 'primary',
    },
    {
      icon: Globe,
      title: t('p6Title'),
      description: t('p6Desc'),
      features: [t('p6F1'), t('p6F2'), t('p6F3'), t('p6F4')],
      link: '/services',
      color: 'accent',
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-neutral-50 to-white overflow-hidden">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
                {t('heroBadge')}
              </p>
              <h1 className="text-4xl md:text-5xl font-serif font-semibold text-neutral-800 leading-tight mb-6">
                {t('heroTitle')}
              </h1>
              <p className="text-lg text-neutral-600 leading-relaxed mb-8">
                {t('heroText')}
              </p>
              <Link href="/consultation" className="btn-primary inline-flex items-center gap-2">
                {t('heroButton')}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="relative hidden lg:block">
              <Image
                src="/images/family-multigenerational-home.png"
                alt={t('heroImageAlt')}
                width={500}
                height={400}
                className="rounded-2xl shadow-lg object-cover"
              />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Pathways Grid */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-neutral-800 mb-4">
              {t('optionsTitle')}
            </h2>
            <p className="text-neutral-600">
              {t('optionsText')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pathways.map((pathway) => {
              const Icon = pathway.icon;
              return (
                <div key={pathway.title} className="card-elegant group">
                  <div className={`w-14 h-14 bg-${pathway.color}/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-${pathway.color}/20 transition-colors`}>
                    <Icon className={`w-7 h-7 text-${pathway.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-800 mb-3">
                    {pathway.title}
                  </h3>
                  <p className="text-neutral-600 text-sm mb-4 leading-relaxed">
                    {pathway.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {pathway.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-neutral-600">
                        <div className={`w-1.5 h-1.5 rounded-full bg-${pathway.color}`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={pathway.link}
                    className={`inline-flex items-center gap-2 text-${pathway.color} font-medium text-sm hover:gap-3 transition-all`}
                  >
                    {t('learnMore')}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Assessment CTA */}
      <section className="py-16 bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-neutral-800 mb-4">
              {t('ctaTitle')}
            </h2>
            <p className="text-neutral-600 mb-8">
              {t('ctaText')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/assessment" className="btn-primary inline-flex items-center justify-center gap-2">
                {t('ctaButton1')}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/consultation" className="btn-outline inline-flex items-center justify-center gap-2">
                {t('ctaButton2')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-white border-t border-neutral-200">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-neutral-600">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>{t('trustLicensed')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary" />
              <span>{t('trustBilingual')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-primary" />
              <span>{t('trustCompassion')}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
