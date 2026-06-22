import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { EASE, DURATION, STAGGER } from '../utils/constants';

gsap.registerPlugin(ScrollTrigger);

/**
 * useTextReveal — Splits text into chars/words/lines and animates them.
 * 
 * @param {Object} options
 * @param {string} options.type - Split type: 'chars', 'words', 'lines' (default: 'chars')
 * @param {number} options.y - Starting Y offset (default: 60)
 * @param {number} options.duration - Animation duration (default: 0.8)
 * @param {number} options.stagger - Stagger delay (default: 0.03)
 * @param {boolean} options.scroll - Whether to trigger on scroll (default: true)
 * @param {string} options.start - ScrollTrigger start (default: 'top 85%')
 */
export const useTextReveal = (options = {}) => {
  const ref = useRef(null);
  const {
    type = 'chars',
    y = 60,
    duration = DURATION.normal,
    stagger = STAGGER.letters,
    scroll = true,
    start = 'top 85%',
  } = options;

  useEffect(() => {
    if (!ref.current) return;

    const split = new SplitType(ref.current, {
      types: type === 'chars' ? 'chars,words' : type,
    });

    const targets = split[type] || split.chars;

    if (!targets || targets.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.set(targets, { y, opacity: 0 });

      const animConfig = {
        y: 0,
        opacity: 1,
        duration,
        stagger,
        ease: EASE.luxury,
      };

      if (scroll) {
        animConfig.scrollTrigger = {
          trigger: ref.current,
          start,
          toggleActions: 'play none none none',
        };
      }

      gsap.to(targets, animConfig);
    });

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [type, y, duration, stagger, scroll, start]);

  return ref;
};

export default useTextReveal;
