import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowUpRight, CheckCircle2, XCircle } from 'lucide-react';
import { RESULT_CASES } from '../data/siteContent';
import {
  BUTTON_INTERACTION,
  CARD_INTERACTION,
  REVEAL_EASE,
  Reveal,
  VIEWPORT_CONFIG,
} from './MotionPrimitives';

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  formatIndian?: boolean;
  startAnimation: boolean;
}

function formatNumber(
  num: number,
  decimals: number,
  formatIndian: boolean
): string {
  if (decimals > 0) {
    return num.toFixed(decimals);
  }
  const rounded = Math.round(num);
  return formatIndian
    ? rounded.toLocaleString('en-IN')
    : rounded.toLocaleString('en-US');
}

function AnimatedNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  formatIndian = true,
  startAnimation,
}: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    let animationFrameId = 0;
    const duration = 950;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [value, startAnimation]);

  return (
    <span className="font-mono tabular-nums">
      {prefix}
      {formatNumber(displayValue, decimals, formatIndian)}
      {suffix}
    </span>
  );
}

export function ResultsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardsRef, { once: true, amount: 0.2 });

  const activeCase = RESULT_CASES[activeIndex];
  const salesLiftPercent = Math.round(
    ((activeCase.after.salesLakhs - activeCase.before.salesLakhs) /
      activeCase.before.salesLakhs) *
      100
  );
  const ordersLiftPercent = Math.round(
    ((activeCase.after.orders - activeCase.before.orders) /
      activeCase.before.orders) *
      100
  );
  const profitLiftPercent = Math.round(
    ((activeCase.after.profitINR - activeCase.before.profitINR) /
      activeCase.before.profitINR) *
      100
  );

  return (
    <section
      id="results"
      className="py-20 sm:py-24 bg-white border-b border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8] mb-3">
              Verified Seller Outcomes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
              Unoptimized vs. Bansal Managed Accounts
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              See the measurable shift in monthly sales, order volume, and net profit
              when catalog SEO, Buy Box pricing, and account health are actively
              managed.
            </p>
          </Reveal>

          {/* Interactive Case Switcher */}
          <Reveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Select seller category case study"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F1F5F9] border border-[#CBD5E1] card-glow-light"
            >
              {RESULT_CASES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    {...BUTTON_INTERACTION}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                      isActive
                        ? 'bg-[#0F172A] text-white btn-glow-dark'
                        : 'text-[#475569] hover:text-[#0F172A] hover:bg-white'
                    }`}
                  >
                    {item.category}
                  </motion.button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Context metadata line (clean unboxed text) */}
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#475569]">
          <span className="font-semibold text-[#0F172A]">
            {activeCase.category}
          </span>
          <span aria-hidden="true" className="text-[#CBD5E1]">
            ·
          </span>
          <span>{activeCase.marketplace}</span>
          <span aria-hidden="true" className="text-[#CBD5E1]">
            ·
          </span>
          <span>{activeCase.timeframe}</span>
          <span aria-hidden="true" className="text-[#CBD5E1]">
            ·
          </span>
          <span className="font-semibold text-[#15803D]">
            {activeCase.growthMultiplier}
          </span>
        </div>

        {/* Before / After Comparison Cards */}
        <div
          ref={cardsRef}
          className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
        >
          {/* BEFORE: Unoptimized Account */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.72, ease: REVEAL_EASE }}
            {...CARD_INTERACTION}
            className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-7 sm:p-9 flex flex-col justify-between card-glow-light"
            style={{ willChange: 'transform, opacity' }}
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                <div>
                  <p className="text-xs font-semibold text-[#64748B]">
                    Before Partnership
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                    Unoptimized Account
                  </h3>
                </div>
                <XCircle
                  className="w-6 h-6 text-[#94A3B8] shrink-0"
                  aria-hidden="true"
                />
              </div>

              <dl className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <dt className="text-xs font-medium text-[#64748B]">
                    Monthly Sales
                  </dt>
                  <dd className="mt-2 text-2xl sm:text-3xl font-bold text-[#334155]">
                    <AnimatedNumber
                      key={`before-sales-${activeCase.id}`}
                      value={activeCase.before.salesLakhs}
                      decimals={1}
                      prefix="₹"
                      suffix="L"
                      startAnimation={isInView}
                    />
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-[#64748B]">
                    Monthly Orders
                  </dt>
                  <dd className="mt-2 text-2xl sm:text-3xl font-bold text-[#334155]">
                    <AnimatedNumber
                      key={`before-orders-${activeCase.id}`}
                      value={activeCase.before.orders}
                      startAnimation={isInView}
                    />
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-[#64748B]">
                    Monthly Profit
                  </dt>
                  <dd className="mt-2 text-2xl sm:text-3xl font-bold text-[#334155]">
                    <AnimatedNumber
                      key={`before-profit-${activeCase.id}`}
                      value={activeCase.before.profitINR}
                      prefix="₹"
                      startAnimation={isInView}
                    />
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2E8F0] grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-[#64748B]">Listing Conversion Rate</p>
                <p className="mt-1 font-mono tabular-nums font-semibold text-[#334155]">
                  {activeCase.before.conversionRate}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Buy Box Ownership</p>
                <p className="mt-1 font-mono tabular-nums font-semibold text-[#334155]">
                  {activeCase.before.buyBoxShare}
                </p>
              </div>
            </div>
          </motion.div>

          {/* AFTER: Bansal Managed Account */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.72, delay: 0.12, ease: REVEAL_EASE }}
            {...CARD_INTERACTION}
            className="rounded-2xl bg-white border-2 border-[#1D4ED8] p-7 sm:p-9 flex flex-col justify-between card-glow-accent"
            style={{ willChange: 'transform, opacity' }}
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                <div>
                  <p className="text-xs font-semibold text-[#1D4ED8]">
                    After Bansal E-Commerce
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                    Managed Account
                  </h3>
                </div>
                <CheckCircle2
                  className="w-6 h-6 text-[#15803D] shrink-0"
                  aria-hidden="true"
                />
              </div>

              <dl className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <dt className="text-xs font-medium text-[#64748B]">
                    Monthly Sales
                  </dt>
                  <dd className="mt-2 text-2xl sm:text-3xl font-bold text-[#0F172A]">
                    <AnimatedNumber
                      key={`after-sales-${activeCase.id}`}
                      value={activeCase.after.salesLakhs}
                      decimals={1}
                      prefix="₹"
                      suffix="L"
                      startAnimation={isInView}
                    />
                  </dd>
                  <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] font-mono tabular-nums">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    +{salesLiftPercent}% lift
                  </p>
                </div>

                <div>
                  <dt className="text-xs font-medium text-[#64748B]">
                    Monthly Orders
                  </dt>
                  <dd className="mt-2 text-2xl sm:text-3xl font-bold text-[#0F172A]">
                    <AnimatedNumber
                      key={`after-orders-${activeCase.id}`}
                      value={activeCase.after.orders}
                      startAnimation={isInView}
                    />
                  </dd>
                  <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] font-mono tabular-nums">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    +{ordersLiftPercent}% orders
                  </p>
                </div>

                <div>
                  <dt className="text-xs font-medium text-[#64748B]">
                    Monthly Profit
                  </dt>
                  <dd className="mt-2 text-2xl sm:text-3xl font-bold text-[#1D4ED8]">
                    <AnimatedNumber
                      key={`after-profit-${activeCase.id}`}
                      value={activeCase.after.profitINR}
                      prefix="₹"
                      startAnimation={isInView}
                    />
                  </dd>
                  <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] font-mono tabular-nums">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    +{profitLiftPercent}% profit
                  </p>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2E8F0] grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-[#64748B]">Listing Conversion Rate</p>
                <p className="mt-1 font-mono tabular-nums font-bold text-[#15803D]">
                  {activeCase.after.conversionRate}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Buy Box Ownership</p>
                <p className="mt-1 font-mono tabular-nums font-bold text-[#15803D]">
                  {activeCase.after.buyBoxShare}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
