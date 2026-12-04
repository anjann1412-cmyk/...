import { motion } from 'motion/react';
import { Instagram, Mail } from 'lucide-react';
import {
  CONTACT_INFO,
  NAV_LINKS,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { BUTTON_INTERACTION, WhatsAppIcon } from './MotionPrimitives';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    'Hi Bansal E-Commerce, I would like to connect regarding marketplace account management.'
  );

  return (
    <footer className="bg-[#0F172A] text-white border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1E293B]">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-white"
            >
              {CONTACT_INFO.brandName}
            </a>
            <p className="mt-2 text-sm font-medium text-[#93C5FD]">
              {CONTACT_INFO.tagline}
            </p>
            <p className="mt-4 text-sm text-[#94A3B8] leading-relaxed max-w-sm tracking-[0.01em]">
              Dedicated marketplace account management helping sellers scale
              organic orders, protect margins, and maintain healthy catalogs across
              India’s leading platforms.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors duration-200"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Social Icons */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-white mb-4">
              Connect With Us
            </h2>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors duration-200 font-mono tabular-nums"
                >
                  WhatsApp: {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-white transition-colors duration-200 break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors duration-200"
                >
                  Instagram: {CONTACT_INFO.instagramHandle}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Bansal E-Commerce"
                {...BUTTON_INTERACTION}
                className="w-10 h-10 rounded-lg bg-[#1E293B] hover:bg-[#15803D] text-white flex items-center justify-center btn-glow-whatsapp"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </motion.a>
              <motion.a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label="Email Bansal E-Commerce"
                {...BUTTON_INTERACTION}
                className="w-10 h-10 rounded-lg bg-[#1E293B] hover:bg-[#1D4ED8] text-white flex items-center justify-center btn-glow-primary"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </motion.a>
              <motion.a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bansal E-Commerce on Instagram"
                {...BUTTON_INTERACTION}
                className="w-10 h-10 rounded-lg bg-[#1E293B] hover:bg-[#1D4ED8] text-white flex items-center justify-center btn-glow-primary"
              >
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            © {currentYear} {CONTACT_INFO.brandName}. All rights reserved.
          </p>
          <p>Amazon · Flipkart · Meesho · Myntra Seller Growth Partners</p>
        </div>
      </div>
    </footer>
  );
}
