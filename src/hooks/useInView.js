import { useEffect, useRef, useState } from 'react';

/**
 * useInView — Intersection Observer hook.
 * 
 * @param {Object} options
 * @param {number} options.threshold - Visibility threshold (default: 0.1)
 * @param {string} options.rootMargin - Root margin (default: '0px')
 * @param {boolean} options.once - Unobserve after first intersection (default: true)
 */
export const useInView = (options = {}) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const {
    threshold = 0.1,
    rootMargin = '0px',
    once = true,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, isInView };
};

export default useInView;
