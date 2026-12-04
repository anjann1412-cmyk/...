import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Instagram, Mail, Phone, Send } from 'lucide-react';
import {
  CONTACT_INFO,
  MARKETPLACE_OPTIONS,
  buildWhatsAppUrl,
} from '../data/siteContent';
import {
  BUTTON_INTERACTION,
  CARD_INTERACTION,
  REVEAL_EASE,
  Reveal,
  WhatsAppIcon,
} from './MotionPrimitives';

interface ContactSectionProps {
  selectedPlan: string | null;
}

interface FormState {
  name: string;
  phone: string;
  marketplace: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  marketplace?: string;
  message?: string;
}

export function ContactSection({ selectedPlan }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    marketplace: MARKETPLACE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    if (!selectedPlan) return;
    setSubmittedData(null);
    setForm((prev) => ({
      ...prev,
      message: `Interested in the ${selectedPlan} plan. Please share a free account review for my store.`,
    }));
  }, [selectedPlan]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit WhatsApp or phone number.';
    }
    if (!values.marketplace) {
      nextErrors.marketplace = 'Select your primary marketplace.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message =
        'Tell us briefly about your catalog size or current sales goal.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm({
      name: '',
      phone: '',
      marketplace: MARKETPLACE_OPTIONS[0],
      message: '',
    });
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hi Bansal E-Commerce, I want to request a Free Account Review for my online marketplace store.'
  );

  const submittedWhatsAppUrl = submittedData
    ? buildWhatsAppUrl(
        `Hi Bansal E-Commerce, my name is ${submittedData.name} (${submittedData.phone}). Marketplace: ${submittedData.marketplace}. Inquiry: ${submittedData.message}`
      )
    : directWhatsAppUrl;

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-white border-t border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Details & WhatsApp Lead Channel */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#1D4ED8] mb-3">
              Request Your Free Account Review
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
              Let’s Map Your Path to 4X–5X Marketplace Sales
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Share your store details or message us directly on WhatsApp. A senior
              marketplace strategist will audit your listings and pricing within 24
              business hours.
            </p>

            {/* Direct Contact Channels with subtle glow & zoom-on-touch */}
            <div className="mt-8 space-y-4">
              <motion.a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                {...CARD_INTERACTION}
                transition={{ duration: 0.2, ease: REVEAL_EASE }}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#15803D] card-glow-whatsapp focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
              >
                <div className="w-11 h-11 rounded-lg bg-[#15803D] text-white shadow-[0_0_14px_rgba(21,128,61,0.35)] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#64748B]">
                    WhatsApp &amp; Direct Desk
                  </p>
                  <p className="font-mono tabular-nums text-base font-bold text-[#0F172A]">
                    {CONTACT_INFO.phoneDisplay}
                  </p>
                </div>
              </motion.a>

              <motion.a
                href={`mailto:${CONTACT_INFO.email}`}
                {...CARD_INTERACTION}
                transition={{ duration: 0.2, ease: REVEAL_EASE }}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#1D4ED8] card-glow-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <div className="w-11 h-11 rounded-lg bg-[#0F172A] text-white shadow-[0_0_14px_rgba(15,23,42,0.28)] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#64748B]">Email Us</p>
                  <p className="text-sm sm:text-base font-semibold text-[#0F172A] truncate">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </motion.a>

              <motion.a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                {...CARD_INTERACTION}
                transition={{ duration: 0.2, ease: REVEAL_EASE }}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#1D4ED8] card-glow-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <div className="w-11 h-11 rounded-lg bg-[#1D4ED8] text-white shadow-[0_0_14px_rgba(29,78,216,0.35)] flex items-center justify-center shrink-0">
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#64748B]">Instagram</p>
                  <p className="text-base font-semibold text-[#0F172A]">
                    {CONTACT_INFO.instagramHandle}
                  </p>
                </div>
              </motion.a>
            </div>
          </Reveal>

          {/* Right Column: Validated Lead Capture Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-7 sm:p-9 card-glow-light">
              {submittedData ? (
                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.42, ease: REVEAL_EASE }}
                  className="py-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#15803D] text-white shadow-[0_0_18px_rgba(21,128,61,0.4)] flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                    Account Review Request Ready
                  </h3>
                  <p className="mt-3 text-base text-[#475569] leading-relaxed">
                    Thank you,{' '}
                    <span className="font-semibold text-[#0F172A]">
                      {submittedData.name}
                    </span>
                    . We have recorded your{' '}
                    <span className="font-semibold text-[#0F172A]">
                      {submittedData.marketplace}
                    </span>{' '}
                    review request. For the fastest audit turnaround, send your details
                    straight to our WhatsApp strategist desk now:
                  </p>

                  <div className="mt-7 flex flex-col sm:flex-row gap-4">
                    <motion.a
                      href={submittedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      {...BUTTON_INTERACTION}
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold whitespace-nowrap btn-glow-whatsapp"
                    >
                      <WhatsAppIcon className="w-5 h-5 shrink-0" />
                      <span>Send Details on WhatsApp</span>
                    </motion.a>

                    <motion.button
                      type="button"
                      onClick={handleReset}
                      {...BUTTON_INTERACTION}
                      className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white border border-[#CBD5E1] hover:border-[#1D4ED8] text-[#0F172A] text-sm font-semibold whitespace-nowrap card-glow-light"
                    >
                      Submit Another Inquiry
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="seller-name"
                        className="block text-sm font-semibold text-[#0F172A] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="seller-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Rohan Sharma"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:shadow-[0_0_16px_rgba(29,78,216,0.2)] transition-shadow duration-200 ${
                          errors.name ? 'border-[#DC2626]' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="seller-phone"
                        className="block text-sm font-semibold text-[#0F172A] mb-2"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="seller-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="e.g. 98765 43210"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:shadow-[0_0_16px_rgba(29,78,216,0.2)] transition-shadow duration-200 ${
                          errors.phone ? 'border-[#DC2626]' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="seller-marketplace"
                      className="block text-sm font-semibold text-[#0F172A] mb-2"
                    >
                      Primary Marketplace
                    </label>
                    <select
                      id="seller-marketplace"
                      name="marketplace"
                      value={form.marketplace}
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          marketplace: e.target.value,
                        }));
                        if (errors.marketplace) {
                          setErrors((prev) => ({
                            ...prev,
                            marketplace: undefined,
                          }));
                        }
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:shadow-[0_0_16px_rgba(29,78,216,0.2)] transition-shadow duration-200"
                    >
                      {MARKETPLACE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="seller-message"
                      className="block text-sm font-semibold text-[#0F172A] mb-2"
                    >
                      About Your Store &amp; Growth Goal
                    </label>
                    <textarea
                      id="seller-message"
                      name="message"
                      rows={4}
                      placeholder="Share your product category, approximate SKU count, and biggest challenge (e.g. low organic orders, Buy Box loss, listing errors)..."
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:shadow-[0_0_16px_rgba(29,78,216,0.2)] transition-shadow duration-200 resize-y ${
                        errors.message ? 'border-[#DC2626]' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                    <motion.button
                      type="submit"
                      {...BUTTON_INTERACTION}
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold whitespace-nowrap btn-glow-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                    >
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Request Free Account Review</span>
                    </motion.button>

                    <p className="text-xs text-[#64748B]">
                      Zero spam · Direct reply from an account strategist
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
