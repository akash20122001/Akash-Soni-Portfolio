import { useRef, useState } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import {
  PROFILE,
  TIMELINE_ENTRIES,
  type DisciplineFilter,
  type ExperienceInitiative,
  type ImpactPoint,
  type TimelineEntry,
} from '../data/portfolioData';
import {
  EASE_LUXURY,
  EASE_SNAPPY,
  SPRING_RAIL,
  SPRING_TACTILE,
  VIEWPORT_CONFIG,
} from '../lib/motion';
import { SpotlightCard } from './MotionPrimitives';

const FILTER_OPTIONS: { id: DisciplineFilter; label: string }[] = [
  { id: 'all', label: 'All Experience' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'frontend', label: 'Frontend & AI' },
];

interface ImpactPointsGridProps {
  points: ImpactPoint[];
  shouldReduceMotion: boolean | null;
}

function ImpactPointsGrid({ points, shouldReduceMotion }: ImpactPointsGridProps) {
  return (
    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-5">
      {points.map((point, idx) => (
        <motion.div
          key={point.title}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{
            duration: 0.45,
            delay: Math.min(0.04 + idx * 0.05, 0.22),
            ease: EASE_LUXURY,
          }}
          className="pt-3.5 border-t border-[#E2E6DF]/90"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h5 className="font-display text-[14.5px] font-semibold tracking-[-0.01em] text-[#101411]">
              {point.title}
            </h5>
            <span className="font-mono text-[12px] font-medium text-[#14532D] tabular-nums whitespace-nowrap">
              {point.metric}
            </span>
          </div>
          <p className="mt-1.5 text-[14px] leading-[1.6] text-[#2D352E]">
            {point.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

interface InitiativeBlockProps {
  initiative: ExperienceInitiative;
  index: number;
  shouldReduceMotion: boolean | null;
}

function InitiativeBlock({
  initiative,
  index,
  shouldReduceMotion,
}: InitiativeBlockProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.08, 0.2),
        ease: EASE_LUXURY,
      }}
      className="pt-7 first:pt-0 first:border-t-0 border-t border-[#E2E6DF]"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <h4 className="font-serif text-[19px] font-medium tracking-[-0.015em] text-[#101411]">
          {initiative.name}
        </h4>
        <span className="font-mono text-[12px] text-[#5C685E] leading-snug">
          {initiative.stack.join(' · ')}
        </span>
      </div>

      <p className="mt-1 text-[13.5px] font-medium text-[#14532D] tabular-nums">
        {initiative.summaryMetric}
      </p>

      <ImpactPointsGrid
        points={initiative.impactPoints}
        shouldReduceMotion={shouldReduceMotion}
      />

      {/* Interactive Engineering Brief Toggle */}
      <div className="mt-5">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="group inline-flex items-center gap-1.5 py-1.5 text-[13px] font-medium text-[#434D45] hover:text-[#14532D] transition-colors duration-150 cursor-pointer"
        >
          <span>{expanded ? 'Hide architecture note' : 'Read architecture note'}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              expanded
                ? 'rotate-180 text-[#14532D]'
                : 'text-[#69756B] group-hover:text-[#14532D]'
            }`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_SNAPPY }}
              className="mt-3 p-5 rounded-xl bg-[#F8F9F7] border border-[#E2E6DF]"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <div className="font-mono text-[11.5px] font-medium text-[#69756B]">Problem</div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#2D352E]">
                    {initiative.architectureNote.challenge}
                  </p>
                </div>
                <div>
                  <div className="font-mono text-[11.5px] font-medium text-[#69756B]">
                    Architecture
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#2D352E]">
                    {initiative.architectureNote.solution}
                  </p>
                </div>
                <div>
                  <div className="font-mono text-[11.5px] font-medium text-[#14532D]">
                    Measured Outcome
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#101411] font-medium">
                    {initiative.architectureNote.impact}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

interface TimelineItemCardProps {
  entry: TimelineEntry;
  entryIndex: number;
  activeFilter: DisciplineFilter;
  shouldReduceMotion: boolean | null;
}

function TimelineItemCard({
  entry,
  entryIndex,
  activeFilter,
  shouldReduceMotion,
}: TimelineItemCardProps) {
  const rowRef = useRef<HTMLElement>(null);
  const isActiveInView = useInView(rowRef, { margin: '-28% 0px -45% 0px' });

  const visibleInitiatives =
    entry.initiatives?.filter((init) =>
      activeFilter === 'all'
        ? true
        : init.discipline === activeFilter || activeFilter === 'fullstack'
    ) ?? [];

  return (
    <article
      ref={rowRef}
      className="relative grid grid-cols-1 md:grid-cols-[196px_1fr] gap-4 md:gap-10 pl-8 md:pl-0"
    >
      {/* Left Date Column — Subtle horizontal glide-in */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{
          duration: 0.6,
          delay: Math.min(entryIndex * 0.04, 0.12),
          ease: EASE_LUXURY,
        }}
        className="md:text-right md:pr-9 pt-1"
      >
        <div
          className={`font-mono text-[13px] font-medium tabular-nums transition-colors duration-300 ${
            isActiveInView ? 'text-[#14532D]' : 'text-[#101411]'
          }`}
        >
          {entry.period}
        </div>
        <div className="mt-1 text-[12.5px] text-[#5C685E] flex md:justify-end items-center gap-1.5 flex-wrap">
          <span>{entry.durationTag}</span>
          <span aria-hidden="true" className="text-[#C7CFC4]">
            ·
          </span>
          <span>{entry.location}</span>
        </div>
      </motion.div>

      {/* Precision Spine Node Marker — Crisp illumination when active in viewport */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.45, ease: EASE_SNAPPY }}
        className={`absolute left-[5px] md:left-[189px] top-[7px] w-[14px] h-[14px] rounded-full bg-[#F8F9F7] border-[2px] flex items-center justify-center z-10 transition-all duration-300 ${
          isActiveInView
            ? 'border-[#14532D] shadow-[0_0_0_4px_rgba(20,83,45,0.12)]'
            : 'border-[#14532D]/55'
        }`}
      >
        <span
          className={`w-[5px] h-[5px] rounded-full transition-colors duration-300 ${
            isActiveInView || entryIndex === 0 ? 'bg-[#14532D]' : 'bg-[#14532D]/35'
          }`}
        />
      </motion.div>

      {/* Right Spotlight Content Card — Smooth vertical glide-in */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{
          duration: 0.68,
          delay: Math.min(entryIndex * 0.05, 0.14),
          ease: EASE_LUXURY,
        }}
      >
        <SpotlightCard className="bg-white border border-[#E2E6DF] rounded-2xl p-6 sm:p-8 transition-[border-color,box-shadow] duration-200 hover:border-[#14532D]/30 hover:shadow-[0_12px_32px_-18px_rgba(16,20,17,0.12)]">
          {/* Role & Organization Header */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-[#E2E6DF]">
            <div>
              <h3 className="font-display text-[20px] sm:text-[21px] font-semibold tracking-[-0.02em] text-[#101411]">
                {entry.role}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 text-[14px] text-[#434D45]">
                <span className="font-semibold text-[#101411]">{entry.organization}</span>
                <span aria-hidden="true" className="text-[#C7CFC4]">
                  ·
                </span>
                <span>
                  {entry.kind === 'education'
                    ? 'Undergraduate Degree'
                    : 'Enterprise Security SaaS'}
                </span>
              </div>
            </div>

            {entry.stack && !entry.initiatives && (
              <span className="font-mono text-[12px] text-[#5C685E] leading-snug sm:text-right">
                {entry.stack.join(' · ')}
              </span>
            )}
          </div>

          {/* Concise Role Summary */}
          <p className="mt-4 text-[14.5px] leading-[1.65] text-[#434D45] max-w-[68ch]">
            {entry.overview}
          </p>

          {/* Initiatives (for full-time roles) */}
          {visibleInitiatives.length > 0 && (
            <div className="mt-7 space-y-7">
              {visibleInitiatives.map((initiative, idx) => (
                <InitiativeBlock
                  key={initiative.id}
                  initiative={initiative}
                  index={idx}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </div>
          )}

          {/* Structured 2-column Impact Grid (for Internship & Education) */}
          {entry.impactPoints && entry.impactPoints.length > 0 && (
            <ImpactPointsGrid
              points={entry.impactPoints}
              shouldReduceMotion={shouldReduceMotion}
            />
          )}
        </SpotlightCard>
      </motion.div>
    </article>
  );
}

export function ExperienceTimeline() {
  const [activeFilter, setActiveFilter] = useState<DisciplineFilter>('all');
  const timelineContainerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineContainerRef,
    offset: ['start 72%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_RAIL);

  const filteredEntries = TIMELINE_ENTRIES.filter((entry) => {
    if (activeFilter === 'all') return true;
    return entry.disciplines.includes(activeFilter);
  });

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-8">
        {/* Section Header + Filter Segmented Control */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, ease: EASE_LUXURY }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#14532D]">
              01. Career Progression
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.3vw,2.65rem)] font-medium tracking-[-0.025em] text-[#101411] text-balance-heading">
              Experience Timeline
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.66] text-[#434D45]">
              From internship conversion to owning full-stack AI governance and backend patch compliance systems across enterprise security workloads.
            </p>
          </div>

          {/* Functional Segmented Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter experience by discipline"
            className="inline-flex items-center gap-1 p-1 bg-[#EFF2ED] rounded-xl self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  className={`relative px-3.5 py-2 text-[13px] font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'text-[#101411]'
                      : 'text-[#434D45] hover:text-[#101411]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="timeline-filter-active"
                      transition={SPRING_TACTILE}
                      className="absolute inset-0 bg-white rounded-lg shadow-[0_1px_3px_rgba(16,20,17,0.08)]"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Vertical Timeline Spine & Milestones */}
        <div ref={timelineContainerRef} className="relative mt-12 sm:mt-14">
          {/* Static Background Track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] md:left-[195px] w-[1.5px] bg-[#E2E6DF]"
          />

          {/* Scroll-Driven Smooth Progress Line (GPU transform: scaleY only) */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: shouldReduceMotion ? 1 : smoothProgress,
              transformOrigin: 'top',
            }}
            className="absolute top-2 bottom-2 left-[11px] md:left-[195px] w-[1.5px] bg-[#14532D]"
          />

          <div className="space-y-10 sm:space-y-12">
            {filteredEntries.map((entry, idx) => (
              <TimelineItemCard
                key={`${entry.id}-${activeFilter}`}
                entry={entry}
                entryIndex={idx}
                activeFilter={activeFilter}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>
        </div>

        {/* Quiet Bottom Action Bar linking directly to Resume PDF */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.5, ease: EASE_LUXURY }}
          className="mt-12 md:pl-[236px] flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E2E6DF]"
        >
          <p className="text-[14px] text-[#434D45]">
            Prefer a single-page print format for your hiring committee or ATS?
          </p>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#14532D] hover:text-[#0F3F22] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Open full Resume PDF</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
