import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '../data/siteContent';
import { BUTTON_INTERACTION, WhatsAppIcon } from './MotionPrimitives';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    'Hi Bansal E-Commerce, I want a Free Account Review for my marketplace store.'
  );

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Gentle compositor-only pulse ring */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#15803D] animate-whatsapp-pulse"
      />
      <motion.a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Bansal E-Commerce on WhatsApp"
        {...BUTTON_INTERACTION}
        className="relative inline-flex items-center gap-2.5 h-12 sm:h-13 px-4 sm:px-5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm btn-glow-whatsapp focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
      </motion.a>
    </div>
  );
}
