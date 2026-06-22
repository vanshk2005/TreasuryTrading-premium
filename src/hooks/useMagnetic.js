import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';

/**
 * useMagnetic — Makes an element follow the cursor with magnetic attraction.
 * 
 * @param {Object} options
 * @param {number} options.strength - How much the element moves (default: 0.3)
 * @param {number} options.ease - Snap-back ease duration (default: 0.4)
 */
export const useMagnetic = (options = {}) => {
  const ref = useRef(null);
  const { strength = 0.3, ease = 0.4 } = options;

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(ref.current, {
      x: x * strength,
      y: y * strength,
      duration: ease,
      ease: 'power3.out',
    });
  }, [strength, ease]);

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return ref;
};

export default useMagnetic;
