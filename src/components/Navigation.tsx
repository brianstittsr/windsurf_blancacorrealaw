'use client';

import { Link, usePathname } from '@/i18n/navigation';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X, Phone, Globe } from 'lucide-react';

export default function Navigation() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/about', label: t('about') },
    { href: '/services', label: t('services') },
    { href: '/pathways', label: t('pathways') },
    { href: '/resources', label: t('resources') },
    { href: '/contact', label: t('contact') },
  ];

  const switcher = (
    <div className="flex items-center gap-1.5 text-sm font-medium" aria-label={t('language')}>
      <Globe className="w-4 h-4 text-neutral-500" />
      <Link
        href={pathname}
        locale="en"
        className={locale === 'en' ? 'text-primary font-semibold' : 'text-neutral-500 hover:text-primary'}
      >
        EN
      </Link>
      <span className="text-neutral-300">|</span>
      <Link
        href={pathname}
        locale="es"
        className={locale === 'es' ? 'text-primary font-semibold' : 'text-neutral-500 hover:text-primary'}
      >
        ES
      </Link>
    </div>
  );

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-neutral-200 sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20 lg:h-28">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/images/correa-pilgram-logo-trim.png"
              alt={t('logoAlt')}
              width={508}
              height={349}
              className="h-16 lg:h-24 w-auto object-contain transition-transform group-hover:scale-105"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-neutral-600 hover:text-primary text-sm font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {switcher}

            {/* Phone */}
            <a
              href="tel:+19195613670"
              className="flex items-center gap-2 text-sm text-neutral-600 hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden xl:inline">(919) 561-3670</span>
            </a>

            {/* CTA Button */}
            <Link
              href="/consultation"
              className="bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
            >
              {t('scheduleConsultation')}
            </Link>
          </div>

          {/* Mobile actions: language switcher + menu button */}
          <div className="lg:hidden flex items-center gap-4">
            {switcher}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-neutral-100 transition-colors"
              aria-label={t('toggleMenu')}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-neutral-700" />
              ) : (
                <Menu className="w-6 h-6 text-neutral-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-6 border-t border-neutral-200 animate-in slide-in-from-top-5 duration-200">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-neutral-700 hover:text-primary font-medium py-2 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-4 border-t border-neutral-200 flex flex-col gap-3">
                {/* Phone Mobile */}
                <a
                  href="tel:+19195613670"
                  className="flex items-center gap-2 px-4 py-3 rounded-lg bg-secondary-50 text-secondary-700 hover:bg-secondary-100 font-medium transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>(919) 561-3670</span>
                </a>

                {/* CTA Mobile */}
                <Link
                  href="/consultation"
                  className="btn-primary text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('scheduleConsultation')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
