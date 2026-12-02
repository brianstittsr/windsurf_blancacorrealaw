import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { notFound } from 'next/navigation';
import { blogPosts, blogPostsBySlug } from '@/lib/blog-posts';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const post = blogPostsBySlug[slug];
  const t = await getTranslations({ locale, namespace: 'blog' });
  if (!post) return { title: t('notFoundTitle') };
  const meta = post[locale === 'es' ? 'es' : 'en'];
  return {
    title: `${meta.title} - The Correa-Pilgrim Firm, PLLC`,
    description: meta.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('blog');
  const post = blogPostsBySlug[slug];

  if (!post) {
    notFound();
  }

  const meta = post[locale === 'es' ? 'es' : 'en'];

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <section className="py-8 bg-neutral-50 border-b border-neutral-200">
        <div className="container-custom">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-600 font-medium mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('backToBlog')}
          </Link>

          <div className="max-w-3xl">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              {meta.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-neutral-800 leading-tight mt-3 mb-6">
              {meta.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{meta.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{meta.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="relative h-64 md:h-96 lg:h-[500px]">
        <Image
          src={post.image}
          alt={meta.title}
          fill
          className="object-cover"
          priority
        />
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {locale === 'es' && (
              <div className="mb-8 p-4 bg-primary-50 border border-primary-100 rounded-lg text-sm text-primary-800">
                {t('enOnlyNotice')}
              </div>
            )}
            <article className="prose prose-lg prose-neutral max-w-none">
              <div
                className="[&>h2]:text-2xl [&>h2]:font-serif [&>h2]:font-semibold [&>h2]:text-neutral-800 [&>h2]:mt-10 [&>h2]:mb-4
                           [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-neutral-800 [&>h3]:mt-8 [&>h3]:mb-3
                           [&>p]:text-neutral-700 [&>p]:leading-relaxed [&>p]:mb-4
                           [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-4 [&>ul>li]:text-neutral-700 [&>ul>li]:mb-2
                           [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-4 [&>ol>li]:text-neutral-700 [&>ol>li]:mb-2
                           [&>strong]:font-semibold [&>strong]:text-neutral-800"
                dangerouslySetInnerHTML={{
                  __html: post.content
                    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
                    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
                    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                    .replace(/^- (.+)$/gm, '<li>$1</li>')
                    .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
                    .replace(/\n\n/g, '</p><p>')
                    .replace(/^(?!<[hulo])/gm, '<p>')
                    .replace(/(?<![>])$/gm, '</p>')
                }}
              />
            </article>

            {/* CTA */}
            <div className="mt-12 p-8 bg-primary-50 rounded-2xl border border-primary-100">
              <h3 className="text-xl font-serif font-semibold text-neutral-800 mb-3">
                {t('ctaArticleTitle')}
              </h3>
              <p className="text-neutral-600 mb-6">
                {t('ctaArticleText')}
              </p>
              <Link
                href="/consultation"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-600 transition-colors"
              >
                {t('ctaArticleButton')}
              </Link>
            </div>

            {/* Share */}
            <div className="mt-8 pt-8 border-t border-neutral-200">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-neutral-700">{t('shareLabel')}</span>
                <div className="flex gap-2">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-lg bg-neutral-100 hover:bg-primary hover:text-white flex items-center justify-center transition-colors"
                    aria-label="Share on Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-lg bg-neutral-100 hover:bg-primary hover:text-white flex items-center justify-center transition-colors"
                    aria-label="Share on Twitter"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-lg bg-neutral-100 hover:bg-primary hover:text-white flex items-center justify-center transition-colors"
                    aria-label="Share on LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
