import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import type { Metadata } from 'next';
import { ArrowRight, Calendar, Clock, User } from 'lucide-react';
import { blogPosts } from '@/lib/blog-posts';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'blog' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

export default function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('blog');
  const loc = (locale === 'es' ? 'es' : 'en') as 'en' | 'es';

  const featuredPost = blogPosts[0];
  const recentPosts = blogPosts.slice(1);

  return (
    <main className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <section className="py-16 bg-white border-b border-neutral-200">
        <div className="container-custom">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
              {t('heroKicker')}
            </p>
            <h1 className="text-4xl md:text-5xl font-serif font-semibold text-neutral-800 leading-tight mb-4">
              {t('heroTitle')}
            </h1>
            <p className="text-lg text-neutral-600">
              {t('heroText')}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 bg-neutral-50">
        <div className="container-custom">
          <h2 className="text-sm font-medium text-primary uppercase tracking-wider mb-6">
            {t('featured')}
          </h2>
          <Link href={`/blog/${featuredPost.slug}`} className="group">
            <div className="grid lg:grid-cols-2 gap-8 bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-200 hover:shadow-md transition-shadow">
              <div className="relative h-64 lg:h-auto">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost[loc].title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <span className="text-xs font-medium text-primary uppercase tracking-wider mb-3">
                  {featuredPost[loc].category}
                </span>
                <h3 className="text-2xl md:text-3xl font-serif font-semibold text-neutral-800 mb-4 group-hover:text-primary transition-colors">
                  {featuredPost[loc].title}
                </h3>
                <p className="text-neutral-600 mb-6">
                  {featuredPost[loc].excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-neutral-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{featuredPost[loc].date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{featuredPost[loc].readTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Recent Posts Grid */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <h2 className="text-2xl font-serif font-semibold text-neutral-800 mb-8">
            {t('recent')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-neutral-50 rounded-xl overflow-hidden border border-neutral-200 hover:shadow-md transition-all"
              >
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post[loc].title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-medium text-primary uppercase tracking-wider">
                    {post[loc].category}
                  </span>
                  <h3 className="text-lg font-semibold text-neutral-800 mt-2 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post[loc].title}
                  </h3>
                  <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
                    {post[loc].excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span>{post[loc].date}</span>
                    <span>{post[loc].readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-primary-700">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-white mb-4">
              {t('ctaTitle')}
            </h2>
            <p className="text-primary-100 mb-8">
              {t('ctaText')}
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder={t('emailPh')}
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white/50 outline-none"
              />
              <button
                type="submit"
                className="bg-white text-primary-700 px-6 py-3 rounded-lg font-medium hover:bg-neutral-100 transition-colors"
              >
                {t('subscribe')}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
