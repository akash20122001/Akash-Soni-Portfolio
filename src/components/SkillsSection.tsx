import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { EASE_LUXURY, SPRING_TACTILE, VIEWPORT_CONFIG } from '../lib/motion';

export function SkillsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#E2E6DF]"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Sticky Header Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.55, ease: EASE_LUXURY }}
            className="lg:col-span-4"
          >
            <div className="lg:sticky lg:top-24">
              <p className="text-[13px] font-semibold text-[#14532D]">
                03. Capabilities & Stack
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.3vw,2.65rem)] font-medium tracking-[-0.025em] text-[#101411] text-balance-heading">
                Technical Foundations
              </h2>
              <p className="mt-3 text-[15px] leading-[1.66] text-[#434D45]">
                Full-stack fluency across distributed Java services, search & streaming data stores, and strict TypeScript frontend architecture.
              </p>

              {/* Education Compact Reference */}
              <div className="mt-8 pt-6 border-t border-[#E2E6DF]">
                <div className="text-[12.5px] font-medium text-[#69756B]">Education</div>
                <div className="mt-2 font-serif text-[18px] font-medium text-[#101411]">
                  Delhi Technological University (DCE)
                </div>
                <div className="mt-1 text-[14px] text-[#434D45]">
                  B.Tech in Software Engineering
                </div>
                <div className="mt-1.5 font-mono text-[12.5px] font-medium text-[#14532D] tabular-nums">
                  GPA 9.00 / 10 · 2020 – 2024
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Clean Hairline Matrix with Smooth Sliding Row Highlight */}
          <div
            className="lg:col-span-8 divide-y divide-[#E2E6DF] border-t border-b border-[#E2E6DF]"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {SKILL_GROUPS.map((group, index) => {
              const isHovered = hoveredIndex === index;
              const isDimmed = hoveredIndex !== null && !isHovered;
              return (
                <motion.div
                  key={group.category}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(index * 0.05, 0.2),
                    ease: EASE_LUXURY,
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  className={`relative py-6 px-3 -mx-3 rounded-xl grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 transition-opacity duration-200 ${
                    isDimmed ? 'opacity-45' : 'opacity-100'
                  }`}
                >
                  {isHovered && !shouldReduceMotion && (
                    <motion.div
                      layoutId="skill-row-hover"
                      transition={SPRING_TACTILE}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-xl bg-white border border-[#E2E6DF] -z-10"
                    />
                  )}
                  <div className="sm:col-span-4">
                    <h3 className="font-display text-[15.5px] font-semibold text-[#101411]">
                      {group.category}
                    </h3>
                    <p className="mt-1 text-[12.5px] text-[#69756B] leading-snug">
                      {group.focusNote}
                    </p>
                  </div>
                  <div className="sm:col-span-8 flex items-center">
                    <p className="text-[15px] leading-[1.72] text-[#353E37]">
                      {group.items.map((item, i) => (
                        <span key={item}>
                          <span className="font-medium text-[#101411]">{item}</span>
                          {i < group.items.length - 1 && (
                            <span aria-hidden="true" className="mx-2 text-[#C7CFC4]">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
