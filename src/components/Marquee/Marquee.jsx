import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import './Marquee.css';

const Marquee = React.memo(({ text = '', speed = 60, className = '' }) => {
  const trackRef = useRef(null);

  useEffect(() => {
    if (!trackRef.current) return;
    const track = trackRef.current;

    const ctx = gsap.context(() => {
      const totalWidth = track.scrollWidth / 2;
      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        duration: totalWidth / speed,
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, [text, speed]);

  const content = (
    <>
      <span className="marquee__text">{text}</span>
      <span className="marquee__separator">✦</span>
    </>
  );

  return (
    <div className={`marquee ${className}`}>
      <div ref={trackRef} className="marquee__track">
        {[...Array(6)].map((_, i) => (
          <React.Fragment key={i}>{content}</React.Fragment>
        ))}
      </div>
    </div>
  );
});

Marquee.displayName = 'Marquee';
export default Marquee;
