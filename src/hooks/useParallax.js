import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useParallax — Applies parallax movement to an element on scroll.
 * 
 * @param {Object} options
 * @param {number} options.speed - Parallax intensity (default: 100)
 * @param {string} options.direction - 'y' or 'x' (default: 'y')
 * @param {number} options.scrub - Scrub smoothness (default: 1.5)
 */
export const useParallax = (options = {}) => {
  const ref = useRef(null);
  const {
    speed = 100,
    direction = 'y',
    scrub = 1.5,
  } = options;

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        [direction]: -speed,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub,
        },
      });
    });

    return () => ctx.revert();
  }, [speed, direction, scrub]);

  return ref;
};

export default useParallax;
