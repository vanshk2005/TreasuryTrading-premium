import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { EASE, DURATION, STAGGER } from '../../utils/constants';
import { useCounter } from '../../hooks/useCounter';
import SectionReveal from '../../components/SectionReveal/SectionReveal';
import './GlobalReach.css';

gsap.registerPlugin(ScrollTrigger);

const REGIONS = [
  {
    name: 'Americas',
    hub: 'New York (HQ)',
    coverage: 'US Treasuries, Canadian Sovereign Debt, LATAM FX Swaps',
    desc: 'Our primary trading floor managing institutional liquidity across Western hemispheres.',
  },
  {
    name: 'EMEA',
    hub: 'London',
    coverage: 'UK Gilts, Euro Bunds, MENA Structured Products',
    desc: 'Deep integration into European Central Bank liquidity pools and Middle East sovereign wealth.',
  },
  {
    name: 'Asia Pacific',
    hub: 'Singapore / Tokyo',
    coverage: 'JGBs, AUD/NZD Fixed Income, Emerging Asia FX',
    desc: 'Strategic desks handling regional currency flows and Asian market opening sessions.',
  },
];

const GlobalReach = () => {
  const containerRef = useRef(null);
  const mapSvgRef = useRef(null);

  const counter1 = useCounter({ end: 45, suffix: '+', duration: 1.5 });
  const counter2 = useCounter({ end: 150, suffix: '+', duration: 1.5 });
  const counter3 = useCounter({ end: 24, suffix: '/7', duration: 1.5 });
  const counter4 = useCounter({ end: 12, duration: 1.5 });

  useEffect(() => {
    if (!containerRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* Heading text reveal */
      const heading = containerRef.current.querySelector('.global__heading');
      if (heading) {
        split = new SplitType(heading, { types: 'chars,words' });
        gsap.fromTo(
          split.chars,
          { y: 60, opacity: 0, rotateX: 8 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: DURATION.normal,
            stagger: STAGGER.letters,
            ease: EASE.luxury,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      /* Stagger city core indicators scale-up */
      const cityCores = containerRef.current.querySelectorAll('.global__map-city-core');
      gsap.fromTo(
        cityCores,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: mapSvgRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      /* Stagger city labels fade-in */
      const cityLabels = containerRef.current.querySelectorAll('.global__map-city-label');
      gsap.fromTo(
        cityLabels,
        { opacity: 0, x: -8 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: mapSvgRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      /* Stagger city code indicators fade-in */
      const cityCodes = containerRef.current.querySelectorAll('.global__map-city-code');
      gsap.fromTo(
        cityCodes,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: mapSvgRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      /* Stagger city lines draw */
      const cityLines = containerRef.current.querySelectorAll('.global__map-city-line');
      cityLines.forEach((line) => {
        const length = line.getTotalLength();
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(line, {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: mapSvgRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        });
      });

      /* Stagger cards and stats */
      gsap.fromTo(
        '.global__stat-item',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION.normal,
          stagger: 0.1,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: '.global__stats',
            start: 'top 85%',
          },
        }
      );

      /* Grid and Cards stagger reveal */
      const grid = containerRef.current.querySelector('.global__grid');
      const cards = containerRef.current.querySelectorAll('.global__card');
      if (grid && cards.length > 0) {
        gsap.fromTo(grid,
          { y: 40 },
          {
            y: 0,
            duration: DURATION.slow,
            ease: EASE.luxury,
            scrollTrigger: {
              trigger: containerRef.current,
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
            stagger: 0.15,
            ease: EASE.smooth,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 65%',
              toggleActions: 'play none none none',
            }
          }
        );
      }

      gsap.fromTo('.global__description',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION.normal,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: '.global__description',
            start: 'top 90%',
            toggleActions: 'play none none none',
          }
        }
      );
    }, containerRef.current);

    return () => {
      ctx.revert();
      if (split) {
        split.revert();
      }
    };
  }, []);

  return (
    <SectionReveal id="global-reach" className="global">
      <div className="global__container" ref={containerRef}>
        <div className="global__header">
          <span className="global__label">// GLOBAL REACH</span>
          <div className="global__divider" />
          <h2 className="global__heading">Worldwide Presence</h2>
          <p className="global__description">
            Access deeper liquidity pools with sub-millisecond execution. Our institutional trading network connects the major financial coordinates, providing continuous coverage across primary regional hubs in the Americas, EMEA, and Asia Pacific.
          </p>
        </div>

        {/* Interactive/Animated SVG Map of Cities and Connections */}
        <div className="global__map">
          <div className="global__map-glow" />
          <svg className="global__map-svg" viewBox="0 0 1000 500" ref={mapSvgRef}>
            {/* World Map Outline Dots */}
            {/* Americas Outline */}
            <circle cx="120" cy="180" r="1.5" className="global__map-dot" />
            <circle cx="150" cy="220" r="1.5" className="global__map-dot" />
            <circle cx="180" cy="160" r="1.5" className="global__map-dot" />
            <circle cx="210" cy="190" r="1.5" className="global__map-dot" /> {/* NY */}
            <circle cx="240" cy="240" r="1.5" className="global__map-dot" />
            <circle cx="200" cy="290" r="1.5" className="global__map-dot" />
            <circle cx="220" cy="340" r="1.5" className="global__map-dot" />
            <circle cx="250" cy="390" r="1.5" className="global__map-dot" />

            {/* EMEA Outline */}
            <circle cx="480" cy="120" r="1.5" className="global__map-dot" />
            <circle cx="500" cy="150" r="1.5" className="global__map-dot" /> {/* London */}
            <circle cx="530" cy="180" r="1.5" className="global__map-dot" />
            <circle cx="560" cy="160" r="1.5" className="global__map-dot" />
            <circle cx="520" cy="220" r="1.5" className="global__map-dot" />
            <circle cx="550" cy="280" r="1.5" className="global__map-dot" />
            <circle cx="580" cy="320" r="1.5" className="global__map-dot" />

            {/* APAC Outline */}
            <circle cx="750" cy="150" r="1.5" className="global__map-dot" />
            <circle cx="780" cy="140" r="1.5" className="global__map-dot" />
            <circle cx="810" cy="180" r="1.5" className="global__map-dot" /> {/* Tokyo */}
            <circle cx="840" cy="210" r="1.5" className="global__map-dot" />
            <circle cx="770" cy="290" r="1.5" className="global__map-dot" /> {/* Singapore */}
            <circle cx="800" cy="340" r="1.5" className="global__map-dot" />
            <circle cx="830" cy="380" r="1.5" className="global__map-dot" />
            <circle cx="860" cy="420" r="1.5" className="global__map-dot" />

            {/* Connection Lines/Curves */}
            {/* NY to London */}
            <path
              d="M 210 190 Q 355 140 500 150"
              className="global__map-connection global__map-city-line"
              stroke="var(--color-primary-light)"
              strokeWidth="1.5"
              fill="none"
            />
            {/* London to Singapore */}
            <path
              d="M 500 150 Q 635 220 770 290"
              className="global__map-connection global__map-city-line"
              stroke="var(--color-primary-light)"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Singapore to Tokyo */}
            <path
              d="M 770 290 Q 790 235 810 180"
              className="global__map-connection global__map-city-line"
              stroke="var(--color-primary-light)"
              strokeWidth="1.5"
              fill="none"
            />
            {/* Tokyo to NY */}
            <path
              d="M 810 180 Q 510 50 210 190"
              className="global__map-connection global__map-city-line"
              stroke="var(--color-primary-light)"
              strokeWidth="1.5"
              fill="none"
            />

            {/* Pulsing connections (dashed overlay) */}
            <path
              d="M 210 190 Q 355 140 500 150"
              className="global__map-connection"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              strokeDasharray="4,4"
            />
            <path
              d="M 500 150 Q 635 220 770 290"
              className="global__map-connection"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              strokeDasharray="4,4"
            />
            <path
              d="M 770 290 Q 790 235 810 180"
              className="global__map-connection"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              strokeDasharray="4,4"
            />
            <path
              d="M 810 180 Q 510 50 210 190"
              className="global__map-connection"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              strokeDasharray="4,4"
            />
          </svg>
        </div>

        {/* Counter Stats below map */}
        <div className="global__stats">
          <div className="global__stat-item">
            <span className="global__stat-number" ref={counter1.ref}>
              {counter1.displayValue}
            </span>
            <span className="global__stat-desc">Countries Covered</span>
          </div>
          <div className="global__stat-item">
            <span className="global__stat-number" ref={counter2.ref}>
              {counter2.displayValue}
            </span>
            <span className="global__stat-desc">Global Offices</span>
          </div>
          <div className="global__stat-item">
            <span className="global__stat-number" ref={counter3.ref}>
              {counter3.displayValue}
            </span>
            <span className="global__stat-desc">Liquidity Support</span>
          </div>
          <div className="global__stat-item">
            <span className="global__stat-number" ref={counter4.ref}>
              {counter4.displayValue}
            </span>
            <span className="global__stat-desc">Active Desk Segments</span>
          </div>
        </div>

        {/* Regional Cards Grid */}
        <div className="global__grid-wrapper">
          <div className="global__grid">
            {REGIONS.map((region, idx) => (
              <div key={idx} className="global__card">
                <h3 className="global__card-title">{region.name}</h3>
                <div className="global__card-hub">
                  <span className="global__card-label">Primary Hub:</span> {region.hub}
                </div>
                <div className="global__card-coverage">
                  <span className="global__card-label">Asset Focus:</span> {region.coverage}
                </div>
                <div className="global__card-divider" />
                <p className="global__card-desc">{region.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
};

export default React.memo(GlobalReach);
