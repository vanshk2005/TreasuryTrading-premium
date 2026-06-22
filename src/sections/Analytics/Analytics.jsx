import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { EASE, DURATION, STAGGER } from '../../utils/constants';
import { useCounter } from '../../hooks/useCounter';
import StockChart from '../../components/StockChart/StockChart';
import SectionReveal from '../../components/SectionReveal/SectionReveal';
import './Analytics.css';

gsap.registerPlugin(ScrollTrigger);

const Analytics = () => {
  const containerRef = useRef(null);
  const chartPanelRef = useRef(null);
  const barPanelRef = useRef(null);
  const statsPanelRef = useRef(null);
  const tablePanelRef = useRef(null);

  const counter1 = useCounter({ end: 99.8, decimals: 1, suffix: '%', duration: 1.5 });
  const counter2 = useCounter({ end: 12.4, decimals: 1, suffix: 'ms', duration: 1.5 });
  const counter3 = useCounter({ end: 999.9, decimals: 1, prefix: '$', suffix: 'B', duration: 2 });

  useEffect(() => {
    if (!containerRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* Heading text reveal */
      const heading = containerRef.current.querySelector('.analytics__heading');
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

      /* Grid panels stagger animation on scroll */
      const panels = [
        chartPanelRef.current,
        barPanelRef.current,
        statsPanelRef.current,
        tablePanelRef.current,
      ];

      gsap.fromTo(
        panels,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION.slow,
          stagger: 0.15,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: '.analytics__grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      /* CSS-based bar chart growing animation on scroll */
      const bars = containerRef.current.querySelectorAll('.analytics__bar-fill');
      bars.forEach((bar) => {
        const targetWidth = bar.getAttribute('data-width');
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: targetWidth,
            duration: 1.5,
            ease: EASE.luxuryInOut,
            scrollTrigger: {
              trigger: bar,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      /* Floating data points moving gently */
      gsap.to('.analytics__dot--1', {
        y: -15,
        x: 10,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.analytics__dot--2', {
        y: 20,
        x: -12,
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
    <SectionReveal id="analytics" className="analytics">
      {/* Decorative Dots */}
      <div className="analytics__dot analytics__dot--1" />
      <div className="analytics__dot analytics__dot--2" />

      <div className="analytics__container" ref={containerRef}>
        <div className="analytics__header">
          <span className="analytics__label">// ANALYTICS</span>
          <div className="analytics__divider" />
          <h2 className="analytics__heading">Real-Time Intelligence</h2>
        </div>

        <div className="analytics__grid">
          {/* Panel 1: Large line chart */}
          <div ref={chartPanelRef} className="analytics__panel analytics__panel--chart">
            <div className="analytics__panel-header">
              <div className="analytics__panel-title">Yield Curve Analytics</div>
              <div className="analytics__panel-badge">LIVE</div>
            </div>
            <div className="analytics__chart-wrap">
              <StockChart height={220} />
            </div>
          </div>

          {/* Panel 2: CSS growing bar charts */}
          <div ref={barPanelRef} className="analytics__panel analytics__panel--bars">
            <div className="analytics__panel-header">
              <div className="analytics__panel-title">Asset Allocation</div>
            </div>
            <div className="analytics__bars-wrap">
              <div className="analytics__bar-item">
                <div className="analytics__bar-label">
                  <span>US Treasuries</span>
                  <span>45%</span>
                </div>
                <div className="analytics__bar-bg">
                  <div className="analytics__bar-fill" data-width="45%" />
                </div>
              </div>
              <div className="analytics__bar-item">
                <div className="analytics__bar-label">
                  <span>Corporate Bonds</span>
                  <span>30%</span>
                </div>
                <div className="analytics__bar-bg">
                  <div className="analytics__bar-fill" data-width="30%" />
                </div>
              </div>
              <div className="analytics__bar-item">
                <div className="analytics__bar-label">
                  <span>Sovereign Debt</span>
                  <span>15%</span>
                </div>
                <div className="analytics__bar-bg">
                  <div className="analytics__bar-fill" data-width="15%" />
                </div>
              </div>
              <div className="analytics__bar-item">
                <div className="analytics__bar-label">
                  <span>Cash Equivalents</span>
                  <span>10%</span>
                </div>
                <div className="analytics__bar-bg">
                  <div className="analytics__bar-fill" data-width="10%" />
                </div>
              </div>
            </div>
          </div>

          {/* Panel 3: Key metrics with animated counters */}
          <div ref={statsPanelRef} className="analytics__panel analytics__panel--stats">
            <div className="analytics__panel-header">
              <div className="analytics__panel-title">Performance Summary</div>
            </div>
            <div className="analytics__stats-grid">
              <div className="analytics__stat-card">
                <div className="analytics__stat-value" ref={counter1.ref}>
                  {counter1.displayValue}
                </div>
                <div className="analytics__stat-label">Model Accuracy</div>
              </div>
              <div className="analytics__stat-card">
                <div className="analytics__stat-value" ref={counter2.ref}>
                  {counter2.displayValue}
                </div>
                <div className="analytics__stat-label">Avg Execution Latency</div>
              </div>
              <div className="analytics__stat-card">
                <div className="analytics__stat-value" ref={counter3.ref}>
                  {counter3.displayValue}
                </div>
                <div className="analytics__stat-label">Volume Cleared YTD</div>
              </div>
            </div>
          </div>

          {/* Panel 4: Data table preview */}
          <div ref={tablePanelRef} className="analytics__panel analytics__panel--table">
            <div className="analytics__panel-header">
              <div className="analytics__panel-title">Recent Transactions</div>
            </div>
            <div className="analytics__table-wrap">
              <table className="analytics__table">
                <thead>
                  <tr>
                    <th>Security</th>
                    <th>Type</th>
                    <th>Size</th>
                    <th>Yield</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>US10Y</td>
                    <td>Treasury</td>
                    <td>$45.0M</td>
                    <td>4.21%</td>
                    <td className="status-success">Settled</td>
                  </tr>
                  <tr>
                    <td>UK10Y</td>
                    <td>Gilt</td>
                    <td>£28.5M</td>
                    <td>4.08%</td>
                    <td className="status-success">Settled</td>
                  </tr>
                  <tr>
                    <td>GER10Y</td>
                    <td>Bund</td>
                    <td>€35.0M</td>
                    <td>2.45%</td>
                    <td className="status-pending">Pending</td>
                  </tr>
                  <tr>
                    <td>US30Y</td>
                    <td>Treasury</td>
                    <td>$12.0M</td>
                    <td>4.35%</td>
                    <td className="status-success">Settled</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
};

export default React.memo(Analytics);
