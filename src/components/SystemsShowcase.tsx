import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import {
  ARCHITECTURE_SPECIMENS,
  CASE_STUDIES,
  type CaseStudy,
} from '../data/portfolioData';
import {
  EASE_LUXURY,
  EASE_SNAPPY,
  SPRING_TACTILE,
  VIEWPORT_CONFIG,
} from '../lib/motion';
import { SpotlightCard } from './MotionPrimitives';

export function SystemsShowcase() {
  const [activeSpecimenId, setActiveSpecimenId] = useState(ARCHITECTURE_SPECIMENS[0].id);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeSpecimen =
    ARCHITECTURE_SPECIMENS.find((item) => item.id === activeSpecimenId) ??
    ARCHITECTURE_SPECIMENS[0];

  useEffect(() => {
    if (!selectedStudy) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedStudy(null);
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedStudy]);

  const openMatchingStudy = (specimenId: string) => {
    const map: Record<string, string> = {
      patch: 'cs-patch',
      aiem: 'cs-aiem',
      anya: 'cs-anya',
    };
    const found = CASE_STUDIES.find((c) => c.id === map[specimenId]);
    if (found) setSelectedStudy(found);
  };

  return (
    <section
      id="systems"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#E2E6DF] bg-white/60"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, ease: EASE_LUXURY }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#14532D]">
              02. Selected Engineering Systems
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.3vw,2.65rem)] font-medium tracking-[-0.025em] text-[#101411] text-balance-heading">
              Production Architecture & Impact
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.66] text-[#434D45]">
              Explore interactive architecture flows and before-vs-after performance benchmarks from enterprise systems I built at ArmorCode.
            </p>
          </div>
        </motion.div>

        {/* Asymmetric Bento Stage: 7-col Interactive Architecture Visualizer + 5-col Case Study List */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Cols: Interactive Architecture & Latency Lab */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: EASE_LUXURY }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="flex-1 flex flex-col justify-between bg-white border border-[#E2E6DF] rounded-2xl p-6 sm:p-8 hairline-grid">
              {/* Segmented System Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div
                  role="tablist"
                  aria-label="Inspect architecture pipeline"
                  className="inline-flex items-center gap-1 p-1 bg-[#EFF2ED] rounded-xl"
                >
                  {ARCHITECTURE_SPECIMENS.map((item) => {
                    const isActive = item.id === activeSpecimen.id;
                    return (
                      <button
                        key={item.id}
                        role="tab"
                        aria-selected={isActive}
                        type="button"
                        onClick={() => setActiveSpecimenId(item.id)}
                        className={`relative px-3.5 py-2 text-[12.5px] font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'text-[#101411]'
                            : 'text-[#434D45] hover:text-[#101411]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="bento-specimen-tab"
                            transition={SPRING_TACTILE}
                            className="absolute inset-0 bg-white rounded-lg shadow-[0_1px_3px_rgba(16,20,17,0.08)]"
                          />
                        )}
                        <span className="relative z-10">{item.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="font-mono text-[12px] text-[#69756B] tabular-nums">
                  {activeSpecimen.period}
                </span>
              </div>

              {/* Animated Specimen Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpecimen.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: EASE_SNAPPY }}
                  className="mt-7 flex-1 flex flex-col justify-between bg-white/95 rounded-xl p-1"
                >
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-[#E2E6DF]">
                      <div>
                        <h3 className="font-serif text-[23px] font-medium tracking-[-0.02em] text-[#101411]">
                          {activeSpecimen.moduleName}
                        </h3>
                        <p className="mt-1 text-[14px] text-[#434D45]">
                          {activeSpecimen.headlineContext}
                        </p>
                      </div>
                      <div className="font-mono text-[22px] font-medium text-[#14532D] tabular-nums shrink-0">
                        {activeSpecimen.headlineMetric}
                      </div>
                    </div>

                    {/* Interactive 3-Stage Data Flow Schematic with Animated Signal Rail */}
                    <div className="mt-6">
                      <div className="text-[12px] font-medium text-[#69756B]">
                        System Pipeline Topology
                      </div>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 relative">
                        {activeSpecimen.flowStages.map((step, idx) => (
                          <motion.div
                            key={step.stage}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.35,
                              delay: idx * 0.07,
                              ease: EASE_LUXURY,
                            }}
                            className="relative p-4 rounded-xl bg-[#F8F9F7] border border-[#E2E6DF]"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[11px] font-medium text-[#14532D] tabular-nums">
                                0{idx + 1}
                              </span>
                              {idx < activeSpecimen.flowStages.length - 1 && (
                                <ArrowRight
                                  className="hidden sm:block w-3.5 h-3.5 text-[#9CA79E]"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                            <div className="mt-2 text-[13.5px] font-semibold text-[#101411]">
                              {step.stage}
                            </div>
                            <div className="mt-1 text-[12.5px] leading-snug text-[#69756B]">
                              {step.detail}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Animated Before-vs-After Benchmark Bars */}
                    <div className="mt-6 space-y-4">
                      {activeSpecimen.deltas.map((delta, dIdx) => (
                        <div key={delta.label}>
                          <div className="flex items-baseline justify-between gap-3 text-[13px]">
                            <span className="font-medium text-[#101411]">{delta.label}</span>
                            <span className="font-mono text-[12.5px] tabular-nums">
                              <span className="text-[#69756B] line-through mr-2">
                                {delta.before}
                              </span>
                              <span className="font-medium text-[#14532D]">{delta.after}</span>
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full bg-[#EFF2ED] rounded-full overflow-hidden">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: delta.improvementPct / 100 }}
                              transition={{
                                duration: 0.7,
                                delay: 0.1 + dIdx * 0.1,
                                ease: EASE_LUXURY,
                              }}
                              style={{ transformOrigin: 'left' }}
                              className="h-full w-full bg-[#14532D] rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Stack + Deep Dive Trigger */}
                  <div className="mt-7 pt-5 border-t border-[#E2E6DF] flex flex-wrap items-center justify-between gap-4">
                    <div className="font-mono text-[12px] text-[#69756B]">
                      {activeSpecimen.stack.join(' · ')}
                    </div>
                    <button
                      type="button"
                      onClick={() => openMatchingStudy(activeSpecimen.id)}
                      className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#14532D] hover:text-[#0F3F22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Open full case study</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right 5 Cols: Stacked Interactive Case Study Spotlight Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {CASE_STUDIES.map((study, index) => (
              <motion.div
                key={study.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: EASE_LUXURY,
                }}
                className="flex-1 flex"
              >
                <SpotlightCard
                  asButton
                  onClick={() => setSelectedStudy(study)}
                  className="group w-full bg-white border border-[#E2E6DF] hover:border-[#14532D]/40 rounded-2xl p-6 transition-[border-color,box-shadow] duration-200 hover:shadow-[0_14px_32px_-18px_rgba(16,20,17,0.14)] cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[12px] font-medium text-[#69756B] tabular-nums">
                        {study.index} · {study.period}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#9CA79E] transition-all duration-150 group-hover:text-[#14532D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-2.5 font-display text-[17.5px] font-semibold tracking-[-0.015em] leading-snug text-[#101411] group-hover:text-[#14532D] transition-colors duration-150">
                      {study.title}
                    </h3>

                    <p className="mt-1 text-[13px] text-[#69756B]">{study.roleScope}</p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#EFF2ED] flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[16px] font-medium text-[#14532D] tabular-nums">
                      {study.primaryMetric}
                    </span>
                    <span className="text-[12.5px] text-[#434D45] text-right">
                      {study.primaryMetricLabel}
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedStudy(null)}
            className="fixed inset-0 z-50 bg-[#101411]/45 backdrop-blur-[3px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18, scale: 0.985 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.985 }
              }
              transition={{ duration: 0.24, ease: EASE_SNAPPY }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white border border-[#E2E6DF] rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[88vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-5 border-b border-[#E2E6DF]">
                <div>
                  <div className="font-mono text-[12px] text-[#69756B] tabular-nums">
                    {selectedStudy.index} · {selectedStudy.organization} · {selectedStudy.period}
                  </div>
                  <h3
                    id="case-study-modal-title"
                    className="mt-1.5 font-serif text-[24px] font-medium tracking-[-0.02em] text-[#101411]"
                  >
                    {selectedStudy.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#434D45]">{selectedStudy.roleScope}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  aria-label="Close case study details"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#434D45] hover:text-[#101411] hover:bg-[#EFF2ED] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Modal Body */}
              <div className="px-6 sm:px-8 py-6 overflow-y-auto space-y-6">
                {/* Key Outcomes Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pb-6 border-b border-[#E2E6DF]">
                  {selectedStudy.outcomes.map((outcome) => (
                    <div key={outcome.figure}>
                      <div className="font-mono text-[20px] font-medium text-[#14532D] tabular-nums">
                        {outcome.figure}
                      </div>
                      <p className="mt-1 text-[13px] leading-snug text-[#434D45]">
                        {outcome.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="text-[13px] font-semibold text-[#101411]">Problem Context</h4>
                  <p className="mt-2 text-[15px] leading-[1.68] text-[#434D45]">
                    {selectedStudy.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[12px] font-medium text-[#69756B]">
                    Engineering Execution
                  </h4>
                  <div className="mt-3 divide-y divide-[#E2E6DF] border-t border-b border-[#E2E6DF]">
                    {selectedStudy.engineeringApproach.map((point, idx) => (
                      <div key={point.heading} className="py-3.5 flex items-start gap-3.5">
                        <span
                          aria-hidden="true"
                          className="font-mono text-[12px] font-medium text-[#14532D] pt-0.5 tabular-nums shrink-0"
                        >
                          0{idx + 1}
                        </span>
                        <div>
                          <div className="font-display text-[14.5px] font-semibold text-[#101411]">
                            {point.heading}
                          </div>
                          <p className="mt-1 text-[14px] leading-[1.6] text-[#2D352E]">
                            {point.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E6DF]">
                  <div className="text-[12px] font-medium text-[#69756B]">Technologies Used</div>
                  <div className="mt-1.5 font-mono text-[13px] text-[#101411] leading-relaxed">
                    {selectedStudy.stack.join(' · ')}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
