import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Languages } from 'lucide-react';

export default function Footer() {
  const t = useTranslations('footer');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-800 text-neutral-400">
      {/* Main Footer Content */}
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Image
                src="/images/correa-pilgram-logo-white.png"
                alt={t('logoAlt')}
                width={376}
                height={283}
                className="h-24 w-auto"
              />
            </div>
            <p className="text-sm mb-6 leading-relaxed">
              {t('tagline')}
            </p>
            <p className="flex items-center gap-2 text-sm mb-6 text-primary-200">
              <Languages className="w-4 h-4 flex-shrink-0" />
              {t('seHablaEspanol')}
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-neutral-800 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-neutral-800 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-neutral-800 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  {t('aboutUs')}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  {t('ourServices')}
                </Link>
              </li>
              <li>
                <Link href="/pathways" className="hover:text-white transition-colors">
                  {t('immigrationPathways')}
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-white transition-colors">
                  {t('resources')}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  {t('blog')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t('servicesTitle')}</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/pathways/family" className="hover:text-white transition-colors">
                  {t('familyImmigration')}
                </Link>
              </li>
              <li>
                <Link href="/pathways/employment" className="hover:text-white transition-colors">
                  {t('employmentVisas')}
                </Link>
              </li>
              <li>
                <Link href="/pathways/citizenship" className="hover:text-white transition-colors">
                  {t('citizenship')}
                </Link>
              </li>
              <li>
                <Link href="/pathways/asylum" className="hover:text-white transition-colors">
                  {t('asylumProtection')}
                </Link>
              </li>
              <li>
                <Link href="/consultation" className="hover:text-white transition-colors">
                  {t('freeConsultation')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t('contactUs')}</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  The Correa-Pilgram Firm, PLLC<br />
                  9132 Wooden Road<br />
                  Raleigh, NC 27617
                </div>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+19195613670" className="text-sm hover:text-white transition-colors">
                  (919) 561-3670
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:AttorneyBlancaCorrea@gmail.com" className="text-sm hover:text-white transition-colors">
                  AttorneyBlancaCorrea@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-sm font-semibold text-white mb-2">{t('officeHours')}</p>
              <p className="text-sm">
                {t('weekday')}<br />
                {t('saturday')}<br />
                {t('sunday')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-700">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>
              © {currentYear} The Correa-Pilgram Firm, PLLC. {t('rights')}
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors">
                {t('privacy')}
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                {t('terms')}
              </Link>
              <Link href="/disclaimer" className="hover:text-white transition-colors">
                {t('disclaimer')}
              </Link>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-neutral-700 text-xs text-neutral-500 text-center">
            <p>
              {t('legalNote')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
