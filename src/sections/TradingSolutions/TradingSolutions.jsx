import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { EASE, DURATION, STAGGER, IMAGES, LOREM } from '../../utils/constants';
import InfiniteCarousel from '../../components/InfiniteCarousel/InfiniteCarousel';
import './TradingSolutions.css';

gsap.registerPlugin(ScrollTrigger);

const SOLUTIONS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" /><path d="M7 16l4-8 4 4 6-10" />
      </svg>
    ),
    title: 'Algorithmic Trading',
    desc: LOREM.medium,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
      </svg>
    ),
    title: 'Real-Time Execution',
    desc: LOREM.medium,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    title: 'Multi-Asset Platform',
    desc: LOREM.medium,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Compliance Engine',
    desc: LOREM.medium,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
    title: 'Smart Order Routing',
    desc: LOREM.medium,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    title: 'Regulatory Reporting',
    desc: LOREM.medium,
  },
];

const HIGHLIGHTS = [
  {
    image: IMAGES.trading1,
    title: 'FIX Protocol Suite',
    description: 'Ultra-low latency connectivity to major global institutional liquidity hubs.',
  },
  {
    image: IMAGES.trading2,
    title: 'Real-time Execution',
    description: 'Smart order routing algorithms targeting delta-neutral clearing offsets.',
  },
  {
    image: IMAGES.trading3,
    title: 'Post-Trade Automation',
    description: 'Instant clearing, matching, and regulatory compliance reporting.',
  },
  {
    image: IMAGES.trading4,
    title: 'Risk Guard Rails',
    description: 'Multi-layer real-time compliance parameter filters running under 0.1ms.',
  },
];

const TradingSolutions = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* Heading text reveal */
      const heading = sectionRef.current.querySelector('.solutions__heading');
      if (heading) {
        split = new SplitType(heading, { types: 'chars,words' });
        gsap.fromTo(split.chars,
          { y: 60, opacity: 0, rotateX: 8 },
          {
            y: 0, opacity: 1, rotateX: 0,
            duration: DURATION.normal,
            stagger: STAGGER.letters,
            ease: EASE.luxury,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            }
          }
        );
      }

      /* Label + divider */
      gsap.fromTo('.solutions__label',
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: DURATION.normal,
          ease: EASE.smooth,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 90%' },
        }
      );

      gsap.fromTo('.solutions__divider',
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: DURATION.slow,
          ease: EASE.luxuryInOut,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 90%' },
        }
      );

      /* Grid and Cards stagger reveal */
      const grid = sectionRef.current.querySelector('.solutions__grid');
      const cards = sectionRef.current.querySelectorAll('.solutions__card');
      if (grid && cards.length > 0) {
        gsap.fromTo(grid,
          { y: 40 },
          {
            y: 0,
            duration: DURATION.slow,
            ease: EASE.luxury,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              toggleActions: 'play none none none',
            }
          }
        );

        gsap.fromTo(cards,
          { opacity: 0 },
          {
            opacity: 1,
            duration: DURATION.slow,
            stagger: STAGGER.cards,
            ease: EASE.smooth,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              toggleActions: 'play none none none',
            }
          }
        );
      }

      /* Footer text reveal animation via a single timeline triggered by a static container */
      const footerText = sectionRef.current.querySelector('.solutions__footer-text');
      if (footerText) {
        const label = footerText.querySelector('.solutions__footer-label');
        const desc = footerText.querySelector('.solutions__footer-desc');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: footerText,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        });

        if (label) {
          tl.fromTo(label,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: DURATION.normal, ease: EASE.smooth }
          );
        }

        if (desc) {
          tl.fromTo(desc,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: DURATION.normal, ease: EASE.smooth },
            '-=0.25'
          );
        }
      }
    }, sectionRef.current);

    return () => {
      ctx.revert();
      if (split) {
        split.revert();
      }
    };
  }, []);

  return (
    <section className="solutions section" ref={sectionRef} id="solutions">
      {/* Floating Decorations */}
      <div className="solutions__float-circle solutions__float-circle--1" />
      <div className="solutions__float-circle solutions__float-circle--2" />

      <div className="solutions__container">
        <span className="solutions__label">// Solutions</span>
        <div className="solutions__divider" />
        <h2 className="solutions__heading">Trading Solutions Built for Scale</h2>

        {/* Card Grid */}
        <div className="solutions__grid-wrapper">
          <div className="solutions__grid">
            {SOLUTIONS.map((sol, i) => (
              <div className="solutions__card" key={i}>
                <div className="solutions__card-icon">{sol.icon}</div>
                <h3 className="solutions__card-title">{sol.title}</h3>
                <p className="solutions__card-desc">{sol.desc}</p>
                <a className="solutions__card-link" href="#" onClick={(e) => e.preventDefault()}>
                  <span>Learn More</span>
                  <svg className="solutions__card-link-arrow" viewBox="0 0 14 14" fill="none">
                    <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <div className="solutions__card-glow" />
              </div>
            ))}
          </div>
        </div>

        {/* Infinite Carousel */}
        <div className="solutions__carousel">
          <InfiniteCarousel items={HIGHLIGHTS} speed={1.2} direction="left" />
        </div>

        {/* Footer Text Highlight */}
        <div className="solutions__footer-text">
          <span className="solutions__footer-label">// SYSTEM INTEGRITY</span>
          <p className="solutions__footer-desc">
            Designed for zero-trust, high-frequency environments. Supporting over 99.999% system uptime with sub-millisecond routing efficiency.
          </p>
        </div>
      </div>

      {/* Floating chart decoration */}
      <svg className="solutions__float-chart" viewBox="0 0 180 100" fill="none">
        <polyline
          points="0,80 20,60 40,70 60,30 80,50 100,20 120,40 140,15 160,35 180,10"
          stroke="var(--color-primary-light)"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </section>
  );
};

export default TradingSolutions;
