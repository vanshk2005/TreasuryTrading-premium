import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EASE, DURATION } from '../../utils/constants';
import './SectionReveal.css';

gsap.registerPlugin(ScrollTrigger);

const SectionReveal = ({ children, className = '', id }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: DURATION.slower,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} id={id} className={`section-reveal ${className}`}>
      {children}
    </div>
  );
};

export default React.memo(SectionReveal);
