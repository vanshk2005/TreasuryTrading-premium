import gsap from 'gsap';
import { EASE, DURATION, STAGGER } from './constants';

/**
 * Fade up animation preset
 */
export const fadeUp = (targets, options = {}) => {
  const {
    y = 60,
    duration = DURATION.normal,
    stagger = STAGGER.normal,
    ease = EASE.smooth,
    delay = 0,
  } = options;

  return gsap.fromTo(
    targets,
    { y, opacity: 0, visibility: 'hidden' },
    {
      y: 0,
      opacity: 1,
      visibility: 'visible',
      duration,
      stagger,
      ease,
      delay,
    }
  );
};

/**
 * Fade in animation
 */
export const fadeIn = (targets, options = {}) => {
  const {
    duration = DURATION.normal,
    stagger = STAGGER.normal,
    ease = EASE.smooth,
    delay = 0,
  } = options;

  return gsap.fromTo(
    targets,
    { opacity: 0, visibility: 'hidden' },
    {
      opacity: 1,
      visibility: 'visible',
      duration,
      stagger,
      ease,
      delay,
    }
  );
};

/**
 * Scale in animation
 */
export const scaleIn = (targets, options = {}) => {
  const {
    scale = 0.85,
    duration = DURATION.slow,
    stagger = STAGGER.normal,
    ease = EASE.luxury,
    delay = 0,
  } = options;

  return gsap.fromTo(
    targets,
    { scale, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration,
      stagger,
      ease,
      delay,
    }
  );
};

/**
 * Reveal with clip-path (luxury wipe)
 */
export const clipReveal = (targets, options = {}) => {
  const {
    direction = 'up', // up, down, left, right
    duration = DURATION.slower,
    stagger = STAGGER.slow,
    ease = EASE.luxuryInOut,
    delay = 0,
  } = options;

  const clips = {
    up: { from: 'inset(100% 0 0 0)', to: 'inset(0% 0 0 0)' },
    down: { from: 'inset(0 0 100% 0)', to: 'inset(0 0 0% 0)' },
    left: { from: 'inset(0 100% 0 0)', to: 'inset(0 0% 0 0)' },
    right: { from: 'inset(0 0 0 100%)', to: 'inset(0 0 0 0%)' },
  };

  return gsap.fromTo(
    targets,
    { clipPath: clips[direction].from },
    {
      clipPath: clips[direction].to,
      duration,
      stagger,
      ease,
      delay,
    }
  );
};

/**
 * Stagger letters animation (for SplitType results)
 */
export const staggerLetters = (chars, options = {}) => {
  const {
    y = 80,
    rotation = 8,
    duration = DURATION.normal,
    stagger = STAGGER.letters,
    ease = EASE.luxury,
    delay = 0,
  } = options;

  return gsap.fromTo(
    chars,
    {
      y,
      opacity: 0,
      rotateX: rotation,
      transformOrigin: 'left bottom',
    },
    {
      y: 0,
      opacity: 1,
      rotateX: 0,
      duration,
      stagger,
      ease,
      delay,
    }
  );
};

/**
 * Parallax scroll animation (returns ScrollTrigger-ready config)
 */
export const createParallaxConfig = (speed = 100) => ({
  y: -speed,
  ease: 'none',
  scrollTrigger: {
    scrub: 1.5,
  },
});

/**
 * Draw SVG line animation
 */
export const drawLine = (target, options = {}) => {
  const {
    duration = DURATION.slower,
    ease = EASE.luxuryInOut,
    delay = 0,
  } = options;

  const length = target.getTotalLength ? target.getTotalLength() : 1000;

  gsap.set(target, {
    strokeDasharray: length,
    strokeDashoffset: length,
  });

  return gsap.to(target, {
    strokeDashoffset: 0,
    duration,
    ease,
    delay,
  });
};

/**
 * Counter animation (returns tweened object)
 */
export const animateCounter = (options = {}) => {
  const {
    from = 0,
    to = 100,
    duration = DURATION.slower,
    ease = EASE.luxuryInOut,
    onUpdate,
  } = options;

  const obj = { value: from };

  return gsap.to(obj, {
    value: to,
    duration,
    ease,
    onUpdate: () => onUpdate?.(obj.value),
  });
};

/**
 * Magnetic effect calculation
 */
export const calculateMagnetic = (e, element, strength = 0.3) => {
  const rect = element.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;

  return {
    x: x * strength,
    y: y * strength,
  };
};

/**
 * Create a ripple effect at click position
 */
export const createRipple = (e, container) => {
  const rect = container.getBoundingClientRect();
  const ripple = document.createElement('span');
  const size = Math.max(rect.width, rect.height);

  ripple.style.cssText = `
    position: absolute;
    width: ${size}px;
    height: ${size}px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(74, 0, 31, 0.4), transparent);
    transform: scale(0);
    left: ${e.clientX - rect.left - size / 2}px;
    top: ${e.clientY - rect.top - size / 2}px;
    pointer-events: none;
  `;

  container.appendChild(ripple);

  gsap.to(ripple, {
    scale: 2.5,
    opacity: 0,
    duration: 0.8,
    ease: EASE.smooth,
    onComplete: () => ripple.remove(),
  });
};
