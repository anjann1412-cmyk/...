import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteContent';
import {
  BUTTON_INTERACTION,
  REVEAL_EASE,
  Reveal,
} from './MotionPrimitives';

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>(
    {}
  );

  const total = TESTIMONIALS.length;
  const activeReview = TESTIMONIALS[current];

  const handlePrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handleSelect = (index: number) => {
    if (index === current) return;
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-24 bg-white border-y border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8] mb-3">
              Seller Reviews
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
              Trusted by Marketplace Sellers Across India
            </h2>
          </Reveal>

          {/* Carousel Controls */}
          <Reveal delay={0.1} className="flex items-center gap-3 shrink-0">
            <motion.button
              type="button"
              onClick={handlePrev}
              aria-label="Previous seller review"
              {...BUTTON_INTERACTION}
              className="w-11 h-11 rounded-xl border border-[#CBD5E1] bg-white hover:border-[#1D4ED8] text-[#0F172A] flex items-center justify-center card-glow-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              onClick={handleNext}
              aria-label="Next seller review"
              {...BUTTON_INTERACTION}
              className="w-11 h-11 rounded-xl border border-[#CBD5E1] bg-white hover:border-[#1D4ED8] text-[#0F172A] flex items-center justify-center card-glow-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </motion.button>
          </Reveal>
        </div>

        {/* Active Review Stage */}
        <Reveal delay={0.08} className="mt-10">
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-7 sm:p-10 lg:p-12 overflow-hidden card-glow-light">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeReview.id}
                initial={{ opacity: 0, x: direction * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -28 }}
                transition={{ duration: 0.42, ease: REVEAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Avatar & Attribution */}
                <div className="lg:col-span-4 flex items-center lg:flex-col lg:items-start gap-5">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-[#BFDBFE] bg-[#0F172A] shrink-0 shadow-[0_0_18px_rgba(29,78,216,0.18)]">
                    {!failedAvatars[activeReview.id] ? (
                      <img
                        src={activeReview.avatar}
                        alt={`${activeReview.name}, ${activeReview.role} at ${activeReview.company}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedAvatars((prev) => ({
                            ...prev,
                            [activeReview.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-display text-xl font-bold text-white">
                        {activeReview.initials}
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {activeReview.name}
                    </h3>
                    <p className="text-sm text-[#475569]">
                      {activeReview.role}, {activeReview.company}
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      {activeReview.city} · {activeReview.marketplace}
                    </p>
                    <p className="mt-3 text-sm font-semibold text-[#15803D] font-mono tabular-nums">
                      {activeReview.outcome}
                    </p>
                  </div>
                </div>

                {/* Quote Body */}
                <div className="lg:col-span-8">
                  <Quote
                    className="w-8 h-8 text-[#1D4ED8] mb-4"
                    aria-hidden="true"
                  />
                  <blockquote className="font-display text-xl sm:text-2xl font-semibold text-[#0F172A] leading-snug tracking-tight">
                    “{activeReview.quote}”
                  </blockquote>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide selector bar */}
            <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Testimonials"
              >
                {TESTIMONIALS.map((review, index) => {
                  const isSelected = index === current;
                  return (
                    <motion.button
                      key={review.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-label={`View review from ${review.name}`}
                      onClick={() => handleSelect(index)}
                      {...BUTTON_INTERACTION}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                        isSelected
                          ? 'bg-[#0F172A] text-white btn-glow-dark'
                          : 'bg-white border border-[#CBD5E1] text-[#475569] hover:text-[#0F172A] hover:border-[#1D4ED8]'
                      }`}
                    >
                      {review.company}
                    </motion.button>
                  );
                })}
              </div>

              <span className="font-mono tabular-nums text-xs font-semibold text-[#64748B]">
                0{current + 1} / 0{total}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
