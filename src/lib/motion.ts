export const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;
export const EASE_SNAPPY = [0.16, 1, 0.3, 1] as const;

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.7,
};

export const SPRING_RAIL = {
  stiffness: 110,
  damping: 26,
  restDelta: 0.001,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.16,
  margin: '0px 0px -48px 0px',
} as const;
