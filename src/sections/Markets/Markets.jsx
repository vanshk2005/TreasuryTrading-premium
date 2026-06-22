import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { EASE, DURATION, STAGGER } from '../../utils/constants';
import { useCounter } from '../../hooks/useCounter';
import './Markets.css';

gsap.registerPlugin(ScrollTrigger);

const TICKER_DATA = [
  { symbol: 'US10Y', price: '4.287%', change: '+0.034', up: true },
  { symbol: 'EUR/USD', price: '1.0892', change: '-0.0021', up: false },
  { symbol: 'SPX', price: '5,321.41', change: '+18.27', up: true },
  { symbol: 'GBP/USD', price: '1.2714', change: '+0.0048', up: true },
  { symbol: 'GOLD', price: '2,341.80', change: '-12.40', up: false },
  { symbol: 'US2Y', price: '4.721%', change: '+0.018', up: true },
  { symbol: 'JPY/USD', price: '157.42', change: '+0.83', up: true },
  { symbol: 'BRENT', price: '82.47', change: '-0.93', up: false },
  { symbol: 'VIX', price: '13.24', change: '-0.18', up: false },
  { symbol: 'DXY', price: '105.72', change: '+0.34', up: true },
];

/* Fake chart paths for each market */
const CHART_PATHS = {
  up: [
    'M0,70 C20,65 30,50 50,55 C70,60 80,30 100,35 C120,40 130,20 150,25 C170,30 180,10 200,15',
    'M0,60 C25,55 40,65 60,45 C80,25 90,35 110,20 C130,5 150,25 170,10 C185,5 195,15 200,8',
  ],
  down: [
    'M0,20 C20,25 30,40 50,35 C70,30 80,60 100,55 C120,50 130,70 150,65 C170,60 180,80 200,75',
    'M0,30 C25,35 40,25 60,45 C80,65 90,55 110,70 C130,85 150,65 170,80 C185,85 195,75 200,82',
  ],
};

const MARKETS = [
  { name: 'Fixed Income', change: '+1.24%', up: true, volume: '$4.2B', open: '98.72', chartIdx: 0 },
  { name: 'Equities', change: '+0.87%', up: true, volume: '$12.8B', open: '5,302.14', chartIdx: 1 },
  { name: 'Foreign Exchange', change: '-0.32%', up: false, volume: '$6.9T', open: '1.0913', chartIdx: 0 },
  { name: 'Commodities', change: '-0.91%', up: false, volume: '$890M', open: '2,354.20', chartIdx: 1 },
  { name: 'Derivatives', change: '+2.14%', up: true, volume: '$1.4T', open: '342.80', chartIdx: 0 },
  { name: 'Structured Products', change: '+0.53%', up: true, volume: '$620M', open: '104.35', chartIdx: 1 },
];

const MiniChart = ({ up, pathIdx }) => {
  const paths = up ? CHART_PATHS.up : CHART_PATHS.down;
  const d = paths[pathIdx] || paths[0];
  const gradientId = up ? 'greenGradient' : 'redGradient';
  /* Create an area by closing the path to the bottom */
  const areaD = `${d} L200,90 L0,90 Z`;

  return (
    <svg viewBox="0 0 200 90" preserveAspectRatio="none">
      <defs>
        <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(34,197,94,0.2)" />
          <stop offset="100%" stopColor="rgba(34,197,94,0)" />
        </linearGradient>
        <linearGradient id="redGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(239,68,68,0.2)" />
          <stop offset="100%" stopColor="rgba(239,68,68,0)" />
        </linearGradient>
      </defs>
      <path d={areaD} className={`markets__card-chart-area--${up ? 'up' : 'down'}`} />
      <path d={d} className={`markets__card-chart-line markets__card-chart-line--${up ? 'up' : 'down'}`} />
    </svg>
  );
};

const Markets = () => {
  const sectionRef = useRef(null);

  const metricTraded = useCounter({ end: 8.4, decimals: 1, prefix: '$', suffix: 'T', duration: 2 });
  const metricInstruments = useCounter({ end: 12000, suffix: '+', duration: 2 });
  const metricLatency = useCounter({ end: 0.3, decimals: 1, suffix: 'ms', duration: 2 });
  const metricUptime = useCounter({ end: 99.99, decimals: 2, suffix: '%', duration: 2 });

  useEffect(() => {
    if (!sectionRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* Heading reveal */
      const heading = sectionRef.current.querySelector('.markets__heading');
      if (heading) {
        split = new SplitType(heading, { types: 'chars,words' });
        gsap.fromTo(split.chars,
          { y: 60, opacity: 0, rotateX: 8 },
          {
            y: 0, opacity: 1, rotateX: 0,
            duration: DURATION.normal,
            stagger: STAGGER.letters,
            ease: EASE.luxury,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
          }
        );
      }

      /* Label + divider */
      gsap.fromTo('.markets__label',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: DURATION.normal, ease: EASE.smooth, scrollTrigger: { trigger: sectionRef.current, start: 'top 90%' } }
      );

      gsap.fromTo('.markets__divider',
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: DURATION.slow, ease: EASE.luxuryInOut, scrollTrigger: { trigger: sectionRef.current, start: 'top 90%' } }
      );

      /* Grid and Cards stagger reveal */
      const grid = sectionRef.current.querySelector('.markets__grid');
      const cards = sectionRef.current.querySelectorAll('.markets__card');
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
    }, sectionRef.current);

    return () => {
      ctx.revert();
      if (split) {
        split.revert();
      }
    };
  }, []);

  return (
    <section className="markets section" ref={sectionRef} id="markets">
      <div className="markets__float-circle markets__float-circle--1" />

      <div className="markets__container">
        <span className="markets__label">// Markets</span>
        <div className="markets__divider" />
        <h2 className="markets__heading">Global Market Access</h2>

        {/* Ticker Marquee */}
        <div className="markets__ticker">
          <div className="markets__ticker-track">
            {[...TICKER_DATA, ...TICKER_DATA].map((item, i) => (
              <React.Fragment key={i}>
                <div className="markets__ticker-item">
                  <span className="markets__ticker-symbol">{item.symbol}</span>
                  <span className="markets__ticker-price">{item.price}</span>
                  <span className={`markets__ticker-change markets__ticker-change--${item.up ? 'up' : 'down'}`}>
                    {item.change}
                  </span>
                </div>
                <span className="markets__ticker-sep" />
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Market Cards */}
        <div className="markets__grid-wrapper">
          <div className="markets__grid">
            {MARKETS.map((market, i) => (
              <div className="markets__card" key={i}>
                <div className="markets__card-header">
                  <span className="markets__card-name">{market.name}</span>
                  <span className={`markets__card-change markets__card-change--${market.up ? 'up' : 'down'}`}>
                    {market.change}
                  </span>
                </div>

                <div className="markets__card-chart">
                  <MiniChart up={market.up} pathIdx={market.chartIdx} />
                </div>

                <div className="markets__card-footer">
                  <div className="markets__card-stat">
                    <span className="markets__card-stat-label">Volume</span>
                    <span className="markets__card-stat-value">{market.volume}</span>
                  </div>
                  <div className="markets__card-stat">
                    <span className="markets__card-stat-label">Open</span>
                    <span className="markets__card-stat-value">{market.open}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="markets__metrics">
          <div className="markets__metric">
            <span className="markets__metric-value" ref={metricTraded.ref}>{metricTraded.displayValue}</span>
            <span className="markets__metric-label">Daily Traded</span>
          </div>
          <div className="markets__metric">
            <span className="markets__metric-value" ref={metricInstruments.ref}>{metricInstruments.displayValue}</span>
            <span className="markets__metric-label">Instruments</span>
          </div>
          <div className="markets__metric">
            <span className="markets__metric-value" ref={metricLatency.ref}>{metricLatency.displayValue}</span>
            <span className="markets__metric-label">Avg Latency</span>
          </div>
          <div className="markets__metric">
            <span className="markets__metric-value" ref={metricUptime.ref}>{metricUptime.displayValue}</span>
            <span className="markets__metric-label">Uptime</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Markets;
