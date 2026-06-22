import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ParallaxImage.css';

gsap.registerPlugin(ScrollTrigger);

const ParallaxImage = React.memo(({ src, alt = '', speed = 80, className = '', overlay = true }) => {
  const containerRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !imgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        yPercent: speed > 0 ? -15 : 15,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    });

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={containerRef} className={`parallax-image ${className}`}>
      <img ref={imgRef} src={src} alt={alt} className="parallax-image__img" loading="lazy" />
      {overlay && <div className="parallax-image__overlay" />}
    </div>
  );
});

ParallaxImage.displayName = 'ParallaxImage';
export default ParallaxImage;
