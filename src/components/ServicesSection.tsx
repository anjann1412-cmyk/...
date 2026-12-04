import { motion } from 'motion/react';
import {
  LayoutTemplate,
  Search,
  ShieldCheck,
  Tag,
  TrendingUp,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteContent';
import {
  CARD_INTERACTION,
  REVEAL_EASE,
  Reveal,
  VIEWPORT_CONFIG,
} from './MotionPrimitives';

const SERVICE_ICONS: Record<ServiceItem['iconKey'], typeof Search> = {
  search: Search,
  layout: LayoutTemplate,
  tag: Tag,
  trending: TrendingUp,
  shield: ShieldCheck,
};

export function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1D4ED8] mb-3">
            Core Marketplace Services
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
            Everything Required to Turn Stagnant Listings Into Daily Orders
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Every account is managed across five operational pillars—so search visibility,
            buyer conversion, pricing margins, and policy compliance work together.
          </p>
        </Reveal>

        {/* Asymmetric 6-column Bento Grid with subtle glowing tactile cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            const spanClass = service.featured
              ? 'lg:col-span-3'
              : 'lg:col-span-2';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.72,
                  delay: index * 0.09,
                  ease: REVEAL_EASE,
                }}
                {...CARD_INTERACTION}
                className={`${spanClass} rounded-2xl bg-white border border-[#CBD5E1] hover:border-[#1D4ED8] p-7 sm:p-8 flex flex-col justify-between card-glow-light`}
                style={{ willChange: 'transform, opacity' }}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] shadow-[0_0_14px_rgba(29,78,216,0.18)] flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <span className="font-mono tabular-nums text-sm font-semibold text-[#64748B]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0F172A] tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[15px] text-[#475569] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
                  <p className="text-xs font-medium text-[#64748B]">
                    Deliverable:{' '}
                    <span className="text-[#0F172A] font-semibold">
                      {service.deliverable}
                    </span>
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
