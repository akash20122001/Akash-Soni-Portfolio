import { useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { MARQUEE_ITEMS, PROFILE, PROOF_METRICS } from '../data/portfolioData';
import { EASE_LUXURY, EASE_SNAPPY } from '../lib/motion';
import { AnimatedCounter, Magnetic } from './MotionPrimitives';

export function HeroSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [imageError, setImageError] = useState(false);
  const portraitRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Subtle scroll parallax inside the portrait frame
  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ['start end', 'end start'],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  // Tasteful 3D micro-tilt on portrait hover
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 220, damping: 26 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 220, damping: 26 });

  const handlePortraitMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(normX * 5.5);
    tiltX.set(-normY * 5.5);
  };

  const handlePortraitLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-22 overflow-x-clip">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-8">
        {/* Asymmetric Editorial Hero Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Masked Editorial Typography + Recruiter Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              {/* Quiet unboxed metadata line */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_LUXURY }}
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] font-medium text-[#434D45]"
              >
                <span className="text-[#14532D] font-semibold">{PROFILE.role}</span>
                <span aria-hidden="true" className="text-[#C7CFC4]">
                  ·
                </span>
                <span className="text-[#101411]">{PROFILE.company}</span>
                <span aria-hidden="true" className="text-[#C7CFC4]">
                  ·
                </span>
                <span>DTU ’24</span>
                <span aria-hidden="true" className="text-[#C7CFC4]">
                  ·
                </span>
                <span>{PROFILE.location}</span>
              </motion.div>

              {/* Masked Line-by-Line Editorial Display Headline */}
              <h1 className="mt-6 font-serif text-[clamp(2.45rem,4.6vw,4.05rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#101411] text-balance-heading">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.72, delay: 0.04, ease: EASE_LUXURY }}
                  >
                    Engineering{' '}
                    <em className="italic font-normal text-[#14532D]">high-throughput</em>
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.72, delay: 0.13, ease: EASE_LUXURY }}
                  >
                    security systems and
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.72, delay: 0.22, ease: EASE_LUXURY }}
                  >
                    responsive interfaces.
                  </motion.span>
                </span>
              </h1>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28, ease: EASE_LUXURY }}
                className="mt-6 max-w-[60ch]"
              >
                <p className="text-[16.5px] leading-[1.65] text-[#2D352E]">
                  Building enterprise security products at{' '}
                  <strong className="font-semibold text-[#101411]">ArmorCode Inc.</strong> — from{' '}
                  <strong className="font-semibold text-[#101411]">20M+ events/day</strong> data
                  pipelines to low-latency interfaces trusted by{' '}
                  <strong className="font-semibold text-[#101411]">Fortune 500</strong> teams.
                </p>

                {/* Scannable 3-column Focus Ledger (Unboxed hairline structure) */}
                <dl className="mt-6 pt-5 border-t border-[#E2E6DF] grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                  {PROFILE.focusPillars.map((pillar) => (
                    <div key={pillar.label}>
                      <dt className="font-mono text-[11.5px] font-medium text-[#14532D] tracking-[0.01em]">
                        {pillar.label}
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.5] text-[#2D352E] font-medium">
                        {pillar.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </div>

            {/* Action & Links Footer */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: EASE_LUXURY }}
              className="mt-10 pt-7 border-t border-[#E2E6DF]"
            >
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                {/* Single Dominant Magnetic CTA — Opens Resume Link Directly */}
                <Magnetic strength={0.18}>
                  <motion.a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                    transition={{ duration: 0.16, ease: EASE_SNAPPY }}
                    className="group inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 shadow-[0_8px_20px_-8px_rgba(20,83,45,0.45)]"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>Open Resume</span>
                    <ArrowUpRight
                      className="w-4 h-4 text-white/80 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>
                </Magnetic>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group inline-flex items-center gap-2 py-2 text-sm font-medium text-[#101411] hover:text-[#14532D] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copiedEmail ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={{ duration: 0.15 }}
                        className="inline-flex items-center gap-1.5 text-[#14532D]"
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Email copied</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="inline-flex items-center gap-1.5"
                      >
                        <Copy
                          className="w-3.5 h-3.5 text-[#69756B] group-hover:text-[#14532D] transition-colors"
                          aria-hidden="true"
                        />
                        <span>{PROFILE.email}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              {/* Clean external & jump links */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[#434D45]">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-medium hover:text-[#101411] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#69756B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#14532D]"
                    aria-hidden="true"
                  />
                </a>
                <span aria-hidden="true" className="text-[#C7CFC4]">
                  /
                </span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-medium hover:text-[#101411] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#69756B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#14532D]"
                    aria-hidden="true"
                  />
                </a>
                <span aria-hidden="true" className="text-[#C7CFC4]">
                  /
                </span>
                <a
                  href="#experience"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="group inline-flex items-center gap-1 font-medium hover:text-[#101411] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explore Experience</span>
                  <ArrowDownRight
                    className="w-3.5 h-3.5 text-[#69756B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#14532D]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Framed Portrait with Curtain Reveal, Parallax & 3D Micro-Tilt */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.div
              ref={portraitRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 20, clipPath: 'inset(7% 0% 0% 0% round 22px)' }
              }
              animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 22px)' }}
              transition={{ duration: 0.85, delay: 0.14, ease: EASE_LUXURY }}
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      rotateX: smoothTiltX,
                      rotateY: smoothTiltY,
                      transformPerspective: 1000,
                    }
              }
              className="flex-1 flex flex-col bg-white border border-[#E2E6DF] rounded-[22px] p-3.5 shadow-[0_18px_45px_-28px_rgba(16,20,17,0.22)] will-change-transform"
            >
              {/* Inner Portrait Frame (nested radius math: 22 - 14 = 8 -> rounded-[14px]) */}
              <div className="relative flex-1 min-h-[340px] sm:min-h-[390px] lg:min-h-[410px] rounded-[14px] overflow-hidden bg-[#EFF2ED]">
                {!imageError ? (
                  <motion.img
                    src={PROFILE.profileImageUrl}
                    alt="Portrait of Akash Soni, Full Stack Software Engineer"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    initial={shouldReduceMotion ? false : { scale: 1.09 }}
                    animate={{ scale: 1.03 }}
                    transition={{ duration: 1.05, ease: EASE_LUXURY }}
                    style={shouldReduceMotion ? undefined : { y: imageParallaxY }}
                    className="absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-top"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#EFF2ED] text-[#14532D] p-6 text-center">
                    <span className="font-serif text-4xl font-medium">AS</span>
                    <span className="mt-2 text-xs font-mono text-[#434D45]">Akash Soni</span>
                  </div>
                )}

                {/* Subtle bottom optical vignette so the frame blends gracefully */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#101411]/30 via-[#101411]/5 to-transparent"
                />
              </div>

              {/* Clean Editorial Monograph Caption Strip (Zero pills, unboxed metadata) */}
              <div className="pt-3.5 pb-1 px-2 flex items-center justify-between gap-4">
                <div>
                  <div className="font-serif text-[16px] font-medium text-[#101411] leading-tight">
                    {PROFILE.name}
                  </div>
                  <div className="mt-0.5 text-[12.5px] text-[#69756B]">
                    Full Stack · Java, Spring Boot & React
                  </div>
                </div>
                <div className="text-right font-mono text-[11.5px] text-[#434D45] tabular-nums shrink-0">
                  <div>B.Tech SE · 9.00</div>
                  <div className="text-[#14532D] font-medium">DTU · ArmorCode</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Animated Counter Quantitative Proof Strip */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE_LUXURY }}
          className="mt-14 sm:mt-16 pt-8 border-t border-[#E2E6DF]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#E2E6DF]">
            {PROOF_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`${
                  idx === 0
                    ? 'lg:pr-7'
                    : idx === PROOF_METRICS.length - 1
                      ? 'lg:pl-7'
                      : 'lg:px-7'
                }`}
              >
                <div className="font-mono text-[30px] font-medium tracking-[-0.03em] text-[#14532D] tabular-nums">
                  <AnimatedCounter
                    target={metric.numericTarget}
                    suffix={metric.suffix}
                    decimals={metric.decimals ?? 0}
                    fallbackText={metric.value}
                  />
                </div>
                <div className="mt-1.5 text-[14.5px] font-semibold text-[#101411]">
                  {metric.label}
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-[#69756B]">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Subtle Editorial Marquee Divider Ribbon */}
      <div className="mt-14 sm:mt-16 border-y border-[#E2E6DF] bg-white/75 marquee-wrapper overflow-hidden">
        <div className="py-3.5 flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center gap-8 pr-8 text-[13px] font-medium text-[#434D45] whitespace-nowrap"
            >
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="inline-flex items-center gap-8">
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-[#14532D]/45">
                    ◆
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
