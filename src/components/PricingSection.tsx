import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { PRICING_PLANS, type PricingPlan } from '../data/siteContent';
import {
  BUTTON_INTERACTION,
  CARD_INTERACTION,
  REVEAL_EASE,
  Reveal,
  VIEWPORT_CONFIG,
} from './MotionPrimitives';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const handlePlanClick = (plan: PricingPlan) => {
    onSelectPlan(plan.name);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-20 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1D4ED8] mb-3">
            Transparent Monthly Plans
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
            Simple Retainers With Zero Revenue Commissions
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Keep 100% of your sales upside. Every plan is month-to-month with clear
            deliverables, dedicated human execution, and measurable weekly reporting.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PRICING_PLANS.map((plan, index) => {
            const isHighlighted = Boolean(plan.highlighted);

            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.72,
                  delay: index * 0.1,
                  ease: REVEAL_EASE,
                }}
                {...CARD_INTERACTION}
                className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between ${
                  isHighlighted
                    ? 'bg-[#0F172A] text-white border-2 border-[#3B82F6] card-glow-dark'
                    : 'bg-white text-[#0F172A] border border-[#CBD5E1] hover:border-[#1D4ED8] card-glow-light'
                }`}
                style={{ willChange: 'transform, opacity' }}
              >
                <div>
                  <div className="min-h-[24px] mb-2">
                    {plan.highlightNote && (
                      <p className="text-xs font-semibold text-[#93C5FD] tracking-wide">
                        {plan.highlightNote}
                      </p>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isHighlighted
                        ? 'text-[#CBD5E1] tracking-[0.01em]'
                        : 'text-[#475569]'
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  <div className="mt-6 pb-6 border-b border-current/15 flex items-baseline gap-1.5">
                    <span className="font-mono tabular-nums text-4xl font-bold tracking-tight">
                      {plan.price}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        isHighlighted ? 'text-[#94A3B8]' : 'text-[#64748B]'
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isHighlighted ? 'text-[#93C5FD]' : 'text-[#1D4ED8]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            isHighlighted
                              ? 'text-[#E2E8F0] tracking-[0.01em]'
                              : 'text-[#334155]'
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  type="button"
                  onClick={() => handlePlanClick(plan)}
                  {...BUTTON_INTERACTION}
                  className={`mt-8 w-full py-3.5 px-5 rounded-xl text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isHighlighted
                      ? 'bg-[#1D4ED8] hover:bg-[#2563EB] text-white btn-glow-primary focus-visible:outline-[#93C5FD]'
                      : 'bg-[#0F172A] hover:bg-[#1E293B] text-white btn-glow-dark focus-visible:outline-[#0F172A]'
                  }`}
                >
                  {plan.ctaLabel}
                </motion.button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
