import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BarChart3 } from 'lucide-react';
import {
  CONTACT_INFO,
  HERO_IMAGE_PATH,
  HERO_STATS,
  buildWhatsAppUrl,
} from '../data/siteContent';
import {
  BUTTON_INTERACTION,
  CARD_INTERACTION,
  REVEAL_EASE,
  VIEWPORT_CONFIG,
  WhatsAppIcon,
} from './MotionPrimitives';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  const whatsappHeroUrl = buildWhatsAppUrl(
    'Hi Bansal E-Commerce, I would like a free marketplace account review for my seller store.'
  );

  return (
    <section
      id="top"
      className="bg-white border-b border-[#E2E8F0] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column stretched hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: REVEAL_EASE }}
            className="lg:col-span-7 flex flex-col justify-center"
            style={{ willChange: 'transform, opacity' }}
          >
            <p className="text-sm font-medium text-[#1D4ED8] mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{CONTACT_INFO.tagline}</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                ·
              </span>
              <span className="text-[#475569]">
                Amazon, Flipkart, Meesho &amp; Myntra Account Management
              </span>
            </p>

            <h1
              className="font-display font-extrabold text-[#0F172A] tracking-tight leading-[1.12] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.6rem)' }}
            >
              Your Competitor Is Not Better. Just Better Managed.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#475569] leading-relaxed max-w-[62ch]">
              Most marketplace sellers lose daily orders to weak search indexing,
              unprotected Buy Box pricing, and unmonitored catalog errors. We rebuild
              your listings with buyer-intent SEO, sharpen your pricing margins, and
              drive consistent organic orders every month.
            </p>

            {/* Primary & Secondary Glowing Zoom-On-Touch CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <motion.a
                href="#contact"
                {...BUTTON_INTERACTION}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-base font-semibold whitespace-nowrap btn-glow-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <span>Get Free Account Review</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </motion.a>

              <motion.a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                {...BUTTON_INTERACTION}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white border-2 border-[#15803D] text-[#15803D] hover:bg-[#15803D] hover:text-white active:bg-[#15803D] active:text-white text-base font-semibold whitespace-nowrap btn-glow-whatsapp focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>WhatsApp Us</span>
              </motion.a>
            </div>

            <p className="mt-5 text-xs sm:text-sm text-[#64748B]">
              Free 15-minute catalog &amp; pricing audit · Delivered within 24 hours ·
              No login password required
            </p>
          </motion.div>

          {/* Right Editorial Media Column */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: REVEAL_EASE }}
            className="lg:col-span-5 flex"
            style={{ willChange: 'transform, opacity' }}
          >
            <div className="w-full rounded-2xl overflow-hidden border border-[#CBD5E1] bg-[#F1F5F9] min-h-[280px] sm:min-h-[340px] lg:min-h-full card-glow-light">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Bansal E-Commerce account strategists reviewing marketplace sales charts and seller packaging"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-[#0F172A] text-white">
                  <div className="w-14 h-14 rounded-xl bg-[#1D4ED8] flex items-center justify-center mb-4">
                    <BarChart3 className="w-7 h-7 text-white" aria-hidden="true" />
                  </div>
                  <p className="font-display text-lg font-bold">
                    {CONTACT_INFO.brandName}
                  </p>
                  <p className="mt-1 text-sm text-[#CBD5E1]">
                    Strategic Marketplace Account Management
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-width 3-Column Glowing Stat Strip */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {HERO_STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: REVEAL_EASE,
              }}
              {...CARD_INTERACTION}
              className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#1D4ED8] p-6 sm:p-7 card-glow-light"
              style={{ willChange: 'transform, opacity' }}
            >
              <p className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#1D4ED8] tracking-tight">
                {stat.value}
              </p>
              <h2 className="mt-2 font-display text-base sm:text-lg font-bold text-[#0F172A]">
                {stat.label}
              </h2>
              <p className="mt-1 text-sm text-[#475569]">{stat.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
