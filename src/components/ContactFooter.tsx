import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EASE_LUXURY, EASE_SNAPPY, VIEWPORT_CONFIG } from '../lib/motion';
import { Magnetic } from './MotionPrimitives';

export function ContactFooter() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      if (field === 'email') {
        window.location.href = `mailto:${value}`;
      }
    }
  };

  return (
    <footer
      id="contact"
      className="pt-16 pb-12 sm:pt-20 sm:pb-14 border-t border-[#E2E6DF] bg-white"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, ease: EASE_LUXURY }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-14 border-b border-[#E2E6DF]"
        >
          <div className="lg:col-span-7">
            <p className="text-[13px] font-semibold text-[#14532D]">04. Contact</p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,2.95rem)] font-medium tracking-[-0.03em] leading-[1.1] text-[#101411] text-balance-heading">
              Let’s connect about{' '}
              <em className="italic font-normal text-[#14532D]">engineering</em> roles.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.66] text-[#434D45] max-w-[52ch]">
              Open to conversations with hiring managers and engineering teams building distributed backend systems, full-stack products, and AI-enabled security or developer tooling.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.18}>
                <motion.a
                  href={`mailto:${PROFILE.email}`}
                  whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                  transition={{ duration: 0.16, ease: EASE_SNAPPY }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 shadow-[0_8px_20px_-8px_rgba(20,83,45,0.4)]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Send Email</span>
                </motion.a>
              </Magnetic>

              <motion.a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.16, ease: EASE_SNAPPY }}
                className="group inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#101411] bg-[#F8F9F7] hover:bg-[#EFF2ED] border border-[#E2E6DF] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
                <span>Open Resume</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[#69756B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>
            </div>
          </div>

          {/* Direct Contact Details Table */}
          <div className="lg:col-span-5 space-y-1 text-sm">
            <div className="flex items-center justify-between gap-4 py-3.5 border-b border-[#E2E6DF]">
              <span className="text-[#69756B]">Email</span>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                className="group inline-flex items-center gap-2 font-medium text-[#101411] hover:text-[#14532D] transition-colors cursor-pointer"
              >
                <span>{PROFILE.email}</span>
                <AnimatePresence mode="wait" initial={false}>
                  {copiedField === 'email' ? (
                    <motion.span
                      key="check"
                      initial={{ opacity: 0, scale: 0.75 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.75 }}
                      transition={{ duration: 0.15 }}
                      className="text-[#14532D]"
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </motion.span>
                  ) : (
                    <motion.span key="copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <Copy
                        className="w-3.5 h-3.5 text-[#9CA79E] group-hover:text-[#14532D]"
                        aria-hidden="true"
                      />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 py-3.5 border-b border-[#E2E6DF]">
              <span className="text-[#69756B]">Phone</span>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                className="group inline-flex items-center gap-2 font-mono text-[13.5px] font-medium text-[#101411] hover:text-[#14532D] transition-colors tabular-nums cursor-pointer"
              >
                <span>{PROFILE.phone}</span>
                <AnimatePresence mode="wait" initial={false}>
                  {copiedField === 'phone' ? (
                    <motion.span
                      key="check"
                      initial={{ opacity: 0, scale: 0.75 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.75 }}
                      transition={{ duration: 0.15 }}
                      className="text-[#14532D]"
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </motion.span>
                  ) : (
                    <motion.span key="copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <Copy
                        className="w-3.5 h-3.5 text-[#9CA79E] group-hover:text-[#14532D]"
                        aria-hidden="true"
                      />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 py-3.5 border-b border-[#E2E6DF]">
              <span className="text-[#69756B]">LinkedIn</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-medium text-[#101411] hover:text-[#14532D] transition-colors"
              >
                <span>linkedin.com/in/akashsoni931</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[#9CA79E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#14532D]"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="flex items-center justify-between gap-4 py-3.5 border-b border-[#E2E6DF]">
              <span className="text-[#69756B]">GitHub</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-medium text-[#101411] hover:text-[#14532D] transition-colors"
              >
                <span>github.com/akash20122001</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[#9CA79E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#14532D]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Quiet Minimal Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#69756B]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-serif text-[15px] font-medium text-[#101411]">
              {PROFILE.name}
            </span>
            <span aria-hidden="true" className="text-[#C7CFC4]">
              ·
            </span>
            <span>{PROFILE.location}</span>
            <span aria-hidden="true" className="text-[#C7CFC4]">
              ·
            </span>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#14532D] transition-colors"
            >
              Resume PDF
            </a>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-1.5 font-medium text-[#434D45] hover:text-[#14532D] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
