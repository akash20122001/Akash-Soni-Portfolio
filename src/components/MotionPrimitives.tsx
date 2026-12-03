import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { SPRING_TACTILE } from '../lib/motion';

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({ children, strength = 0.22, className = '' }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, SPRING_TACTILE);
  const springY = useSpring(y, SPRING_TACTILE);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  asButton?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  onClick,
  asButton = false,
}: SpotlightCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, rgba(20, 83, 45, 0.065), transparent 72%)`;

  if (asButton) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={shouldReduceMotion ? undefined : { y: -3 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.992 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`relative overflow-hidden text-left ${className}`}
      >
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0 z-0"
          />
        )}
        <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
      </motion.button>
    );
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden ${className}`}
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute inset-0 z-0"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  decimals?: number;
  fallbackText: string;
}

export function AnimatedCounter({
  target,
  suffix = '',
  decimals = 0,
  fallbackText,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    shouldReduceMotion ? fallbackText : `${(0).toFixed(decimals)}${suffix}`
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(fallbackText);
      return;
    }
    if (!isInView) return;

    const duration = 1050;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth exponential ease-out
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = target * eased;
      setDisplayValue(`${current.toFixed(decimals)}${suffix}`);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(fallbackText);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, target, suffix, decimals, fallbackText, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
    </span>
  );
}
