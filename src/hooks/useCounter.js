import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EASE, DURATION } from '../utils/constants';

gsap.registerPlugin(ScrollTrigger);

/**
 * useCounter — Animated number counter triggered on scroll.
 * 
 * @param {Object} options
 * @param {number} options.end - Target number (required)
 * @param {number} options.start - Starting number (default: 0)
 * @param {number} options.duration - Animation duration (default: 2)
 * @param {number} options.decimals - Decimal places (default: 0)
 * @param {string} options.prefix - Text before number (default: '')
 * @param {string} options.suffix - Text after number (default: '')
 */
export const useCounter = (options = {}) => {
  const ref = useRef(null);
  const [displayValue, setDisplayValue] = useState(options.prefix || '');
  const {
    end = 100,
    start = 0,
    duration = DURATION.slower,
    decimals = 0,
    prefix = '',
    suffix = '',
  } = options;

  useEffect(() => {
    if (!ref.current) return;

    const obj = { value: start };

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        value: end,
        duration,
        ease: EASE.luxuryInOut,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          const formatted = decimals > 0
            ? obj.value.toFixed(decimals)
            : Math.round(obj.value).toLocaleString();
          setDisplayValue(`${prefix}${formatted}${suffix}`);
        },
      });
    });

    return () => ctx.revert();
  }, [end, start, duration, decimals, prefix, suffix]);

  return { ref, displayValue };
};

export default useCounter;
