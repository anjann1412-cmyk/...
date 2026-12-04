import { motion } from 'motion/react';
import { GROWTH_SYSTEM_STEPS } from '../data/siteContent';
import {
  CARD_INTERACTION,
  REVEAL_EASE,
  Reveal,
  VIEWPORT_CONFIG,
} from './MotionPrimitives';

export function GrowthSystemSection() {
  return (
    <section id="system" className="py-20 sm:py-24 bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#93C5FD] mb-3 tracking-wide">
            Our Proven Growth System
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
            A 5-Step Operating Framework Built for Predictable Scale
          </h2>
          <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed tracking-[0.01em]">
            We follow a disciplined sequence from day one—fixing search discoverability
            and pricing structure before compounding organic order velocity.
          </p>
        </Reveal>

        {/* 5-step connected progression */}
        <div className="mt-14 relative">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-10 right-10 h-0.5 bg-[#334155]"
          />

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {GROWTH_SYSTEM_STEPS.map((item, index) => (
              <motion.li
                key={item.step}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.72,
                  delay: index * 0.1,
                  ease: REVEAL_EASE,
                }}
                {...CARD_INTERACTION}
                className="relative flex flex-col"
                style={{ willChange: 'transform, opacity' }}
              >
                <div className="flex items-center gap-3 mb-5 relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-[#1D4ED8] text-white font-mono tabular-nums text-lg font-bold flex items-center justify-center shrink-0 border-4 border-[#0F172A] shadow-[0_0_22px_rgba(37,99,235,0.55)]">
                    {item.step}
                  </div>
                  <span className="text-xs font-medium text-[#94A3B8] tracking-wide">
                    {item.timeline}
                  </span>
                </div>

                <div className="flex-1 rounded-2xl bg-[#1E293B] border border-[#334155] hover:border-[#60A5FA] p-6 card-glow-dark">
                  <h3 className="font-display text-lg font-bold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#CBD5E1] leading-relaxed tracking-[0.01em]">
                    {item.summary}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
