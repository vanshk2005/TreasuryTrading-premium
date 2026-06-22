import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { EASE, DURATION, STAGGER, IMAGES, LOREM } from '../../utils/constants';
import ParallaxImage from '../../components/ParallaxImage/ParallaxImage';
import StockChart from '../../components/StockChart/StockChart';
import SectionReveal from '../../components/SectionReveal/SectionReveal';
import './RiskManagement.css';

gsap.registerPlugin(ScrollTrigger);

const RiskManagement = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* Heading text reveal */
      const heading = containerRef.current.querySelector('.risk__heading');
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
              trigger: heading,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      /* Stagger reveal content paragraphs and list items */
      gsap.fromTo(
        '.risk__animate-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION.slow,
          stagger: 0.12,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: '.risk__content',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      /* Animate progress bars */
      const progressBars = containerRef.current.querySelectorAll('.risk__progress-fill');
      progressBars.forEach((bar) => {
        const targetPercent = bar.getAttribute('data-percent');
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: targetPercent,
            duration: 1.6,
            ease: EASE.luxuryInOut,
            scrollTrigger: {
              trigger: bar,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      /* Floating shield icon animation */
      gsap.to('.risk__shield-float', {
        y: -12,
        rotation: 4,
        duration: 5,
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
    <SectionReveal id="risk-management" className="risk">
      <div className="container" ref={containerRef}>
        {/* Floating Shield Background Accent */}
        <div className="risk__shield-float" aria-hidden="true">
          <svg
            width="180"
            height="180"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-primary-glow)"
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>

        <div className="risk__grid">
          {/* Left Column — Large Parallax Image + Stock Chart overlay */}
          <div className="risk__visuals">
            <ParallaxImage
              src={IMAGES.risk1}
              alt="Secured server terminal representing risk mitigation"
              speed={100}
              className="risk__image"
            />
            <div className="risk__chart-card">
              <div className="risk__chart-label">
                <span>Value at Risk (VaR) Trend</span>
                <span className="risk__chart-value">-12.4% MoM</span>
              </div>
              <StockChart height={130} />
            </div>
          </div>

          {/* Right Column — Headings & Progress stats */}
          <div className="risk__content">
            <span className="risk__label risk__animate-item">// RISK</span>
            <div className="risk__divider risk__animate-item" />
            <h2 className="risk__heading">Enterprise Risk Framework</h2>

            <p className="risk__text risk__animate-item">
              {LOREM.long}
            </p>

            {/* Progress Metrics */}
            <div className="risk__metrics">
              <div className="risk__metric risk__animate-item">
                <div className="risk__metric-header">
                  <span className="risk__metric-name">VaR Compliance</span>
                  <span className="risk__metric-percentage">98.4%</span>
                </div>
                <div className="risk__progress-bg">
                  <div className="risk__progress-fill" data-percent="98.4%" />
                </div>
              </div>

              <div className="risk__metric risk__animate-item">
                <div className="risk__metric-header">
                  <span className="risk__metric-name">Regulatory Liquidity Ratio (LCR)</span>
                  <span className="risk__metric-percentage">142.5%</span>
                </div>
                <div className="risk__progress-bg">
                  <div className="risk__progress-fill" data-percent="85%" /> {/* scaled visually to fit scale */}
                </div>
              </div>

              <div className="risk__metric risk__animate-item">
                <div className="risk__metric-header">
                  <span className="risk__metric-name">Stress Test Resiliency</span>
                  <span className="risk__metric-percentage">99.9%</span>
                </div>
                <div className="risk__progress-bg">
                  <div className="risk__progress-fill" data-percent="99.9%" />
                </div>
              </div>
            </div>

            {/* Risk Tier Badges */}
            <div className="risk__tiers risk__animate-item">
              <div className="risk__tier-item">
                <div className="risk__tier-indicator status-active" />
                <div className="risk__tier-info">
                  <span className="risk__tier-title">Tier 1 Capital</span>
                  <span className="risk__tier-desc">Fully optimized, low volatility risk model</span>
                </div>
              </div>
              <div className="risk__tier-item">
                <div className="risk__tier-indicator status-active" />
                <div className="risk__tier-info">
                  <span className="risk__tier-title">Hedging Efficiency</span>
                  <span className="risk__tier-desc">Dynamic automated delta-neutral offsets</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
};

export default React.memo(RiskManagement);
