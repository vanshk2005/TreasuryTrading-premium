import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { EASE, DURATION, STAGGER, LOREM } from '../../utils/constants';
import MagneticButton from '../../components/MagneticButton/MagneticButton';
import SectionReveal from '../../components/SectionReveal/SectionReveal';
import './CTA.css';

gsap.registerPlugin(ScrollTrigger);

const CTA = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* Heading letter reveal */
      const heading = containerRef.current.querySelector('.cta__heading');
      if (heading) {
        split = new SplitType(heading, { types: 'chars,words' });
        gsap.fromTo(
          split.chars,
          { y: 60, opacity: 0, rotateX: 10 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: DURATION.normal,
            stagger: STAGGER.letters,
            ease: EASE.luxury,
            scrollTrigger: {
              trigger: heading,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      /* Animate subtext and button container */
      gsap.fromTo(
        ['.cta__text', '.cta__buttons'],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION.slow,
          stagger: 0.15,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: '.cta__text',
            start: 'top 90%',
          },
        }
      );

      /* Gentle floating background blobs */
      gsap.to('.cta__blob--1', {
        y: -25,
        x: 15,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.cta__blob--2', {
        y: 20,
        x: -15,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, containerRef.current);

    return () => {
      ctx.revert();
      if (split) {
        split.revert();
      }
    };
  }, []);

  return (
    <SectionReveal id="cta" className="cta">
      {/* Cinematic Glowing Background Blobs */}
      <div className="cta__bg">
        <div className="cta__blob cta__blob--1" />
        <div className="cta__blob cta__blob--2" />
        <div className="cta__grid-pattern" />
      </div>

      <div className="cta__container" ref={containerRef}>
        <div className="cta__content">
          <h2 className="cta__heading">Ready to Transform Your Treasury?</h2>
          <p className="cta__text">
            {LOREM.medium} Discover how global enterprise-grade treasury platforms streamline volume liquidity offsets.
          </p>

          <div className="cta__buttons">
            <MagneticButton variant="primary" size="lg" href="#demo">
              Schedule Private Demo
            </MagneticButton>
            <MagneticButton variant="outline" size="lg" href="#solutions" showArrow={false}>
              Explore Solutions
            </MagneticButton>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
};

export default React.memo(CTA);
