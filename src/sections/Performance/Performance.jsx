import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import AnimatedCounter from '../../components/AnimatedCounter/AnimatedCounter';
import StockChart from '../../components/StockChart/StockChart';
import { EASE, DURATION, STAGGER, IMAGES, LOREM } from '../../utils/constants';
import { fadeUp } from '../../utils/animations';
import './Performance.css';

gsap.registerPlugin(ScrollTrigger);

const METRICS = [
  { end: 99.99, decimals: 2, suffix: '%', label: 'Uptime Guarantee' },
  { end: 0.3, decimals: 1, prefix: '<', suffix: 'ms', label: 'Latency' },
  { end: 847, prefix: '$', suffix: 'B', label: 'Daily Volume' },
  { end: 2.4, decimals: 1, suffix: 'M', label: 'Transactions/Day' },
];

const BAR_DATA = [
  { label: 'Order Execution', value: 98, color: 'var(--color-accent)' },
  { label: 'Data Processing', value: 94, color: 'var(--color-primary-light)' },
  { label: 'Risk Analysis', value: 91, color: 'var(--color-primary)' },
  { label: 'Market Coverage', value: 96, color: 'var(--color-accent)' },
  { label: 'API Response', value: 99, color: 'var(--color-primary-light)' },
];

const Performance = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const barsRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* Heading reveal */
      split = new SplitType(headingRef.current, { types: 'chars,words' });
      gsap.set(split.chars, { y: 80, opacity: 0, rotateX: 8 });
      gsap.to(split.chars, {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: DURATION.normal,
        stagger: STAGGER.letters,
        ease: EASE.luxury,
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      /* Label + description fade up */
      const fadeEls = sectionRef.current.querySelectorAll('.performance__label, .performance__description');
      fadeUp(fadeEls, { stagger: STAGGER.cards });
      gsap.fromTo(fadeEls, { y: 40, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: DURATION.normal,
        stagger: STAGGER.cards,
        ease: EASE.smooth,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });

      /* Bar chart animation */
      const bars = barsRef.current?.querySelectorAll('.performance__bar-fill');
      if (bars) {
        gsap.set(bars, { scaleX: 0 });
        gsap.to(bars, {
          scaleX: 1,
          duration: DURATION.slower,
          stagger: STAGGER.cards,
          ease: EASE.luxuryInOut,
          scrollTrigger: {
            trigger: barsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });
      }

      /* Floating decorative elements */
      const floats = sectionRef.current.querySelectorAll('.performance__float');
      floats.forEach((el, i) => {
        gsap.to(el, {
          y: -30 + i * 10,
          x: 10 - i * 5,
          duration: 4 + i,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      });

      /* Parallax background image */
      const bgImg = sectionRef.current.querySelector('.performance__bg-image');
      if (bgImg) {
        gsap.to(bgImg, {
          yPercent: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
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
    <section ref={sectionRef} className="performance section" id="performance">
      {/* Background */}
      <div className="performance__bg">
        <img
          src={IMAGES.analytics1}
          alt=""
          className="performance__bg-image"
          loading="lazy"
        />
        <div className="performance__bg-overlay" />
      </div>

      {/* Floating decorative elements */}
      <div className="performance__float performance__float--1" />
      <div className="performance__float performance__float--2" />
      <div className="performance__float performance__float--3" />

      <div className="container">
        {/* Header */}
        <div className="performance__header">
          <span className="performance__label section__label">// PERFORMANCE</span>
          <div className="section__divider" />
          <h2 ref={headingRef} className="performance__heading heading-2">
            Unmatched Performance
          </h2>
          <p className="performance__description text-body-lg">
            {LOREM.medium}
          </p>
        </div>

        {/* Counter grid */}
        <div className="performance__counters">
          {METRICS.map((metric, i) => (
            <div key={i} className="performance__counter-item">
              <AnimatedCounter
                end={metric.end}
                decimals={metric.decimals || 0}
                prefix={metric.prefix || ''}
                suffix={metric.suffix || ''}
                label={metric.label}
                duration={2.5}
              />
              <div className="performance__counter-line" />
            </div>
          ))}
        </div>

        {/* Bar chart */}
        <div ref={barsRef} className="performance__bars">
          <h3 className="performance__bars-title heading-4">Performance Metrics</h3>
          {BAR_DATA.map((bar, i) => (
            <div key={i} className="performance__bar-row">
              <div className="performance__bar-info">
                <span className="performance__bar-label">{bar.label}</span>
                <span className="performance__bar-value">{bar.value}%</span>
              </div>
              <div className="performance__bar-track">
                <div
                  className="performance__bar-fill"
                  style={{ '--bar-width': `${bar.value}%`, '--bar-color': bar.color }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Stock chart */}
        <div className="performance__chart-container">
          <div className="performance__chart-header">
            <span className="performance__chart-label text-caption">Performance Over Time</span>
            <div className="performance__chart-legend">
              <span className="performance__legend-dot" />
              <span className="text-small">System Performance Index</span>
            </div>
          </div>
          <StockChart height={220} />
        </div>
      </div>
    </section>
  );
};

export default Performance;
