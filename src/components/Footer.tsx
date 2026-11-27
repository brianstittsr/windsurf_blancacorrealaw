import Link from 'next/link';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-800 text-neutral-400">
      {/* Main Footer Content */}
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-semibold text-lg">BC</span>
              </div>
              <div>
                <div className="font-serif font-semibold text-white text-lg leading-tight">
                  The Correa-Pilgram Firm, PLLC
                </div>
              </div>
            </div>
            <p className="text-sm mb-6 leading-relaxed">
              Trusted immigration guidance with compassion and integrity.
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
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/pathways" className="hover:text-white transition-colors">
                  Immigration Pathways
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-white transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/pathways/family" className="hover:text-white transition-colors">
                  Family Immigration
                </Link>
              </li>
              <li>
                <Link href="/pathways/employment" className="hover:text-white transition-colors">
                  Employment Visas
                </Link>
              </li>
              <li>
                <Link href="/pathways/citizenship" className="hover:text-white transition-colors">
                  Citizenship
                </Link>
              </li>
              <li>
                <Link href="/pathways/asylum" className="hover:text-white transition-colors">
                  Asylum & Protection
                </Link>
              </li>
              <li>
                <Link href="/consultation" className="hover:text-white transition-colors">
                  Free Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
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
              <p className="text-sm font-semibold text-white mb-2">Office Hours</p>
              <p className="text-sm">
                Monday - Friday: 9:00 AM - 5:00 PM<br />
                Saturday: By Appointment<br />
                Sunday: Closed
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
              © {currentYear} The Correa-Pilgram Firm, PLLC. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/disclaimer" className="hover:text-white transition-colors">
                Legal Disclaimer
              </Link>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-neutral-700 text-xs text-neutral-500 text-center">
            <p>
              This website is for informational purposes only and does not constitute legal advice. 
              Contacting us does not create an attorney-client relationship.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
