import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';
import { REVEAL_EASE, Reveal, VIEWPORT_CONFIG } from './MotionPrimitives';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-20 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold text-[#1D4ED8] mb-3">
            Frequently Asked Questions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
            Clear Answers Before We Audit Your Account
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Everything sellers usually ask about marketplace security, timelines, and
            how our dedicated account managers work day to day.
          </p>
        </Reveal>

        <div className="mt-10 space-y-3.5">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.65,
                  delay: index * 0.07,
                  ease: REVEAL_EASE,
                }}
                whileHover={{ y: -2 }}
                className={`rounded-2xl bg-white border overflow-hidden ${
                  isOpen
                    ? 'border-[#1D4ED8] card-glow-accent'
                    : 'border-[#CBD5E1] hover:border-[#1D4ED8] card-glow-light'
                }`}
                style={{ willChange: 'transform, opacity' }}
              >
                <h3>
                  <motion.button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleIndex(index)}
                    whileTap={{ scale: 1.01 }}
                    transition={{ duration: 0.15 }}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8]"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#0F172A]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#475569] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </motion.button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: REVEAL_EASE }}
                      className="px-6 pb-6 pt-1 border-t border-[#F1F5F9]"
                    >
                      <p className="text-[15px] text-[#475569] leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
