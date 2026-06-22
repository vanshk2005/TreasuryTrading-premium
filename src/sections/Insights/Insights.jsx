import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { EASE, DURATION, STAGGER, IMAGES, LOREM } from '../../utils/constants';
import ParallaxImage from '../../components/ParallaxImage/ParallaxImage';
import SectionReveal from '../../components/SectionReveal/SectionReveal';
import './Insights.css';

gsap.registerPlugin(ScrollTrigger);

const ARTICLES = [
  {
    image: IMAGES.insight1,
    tag: 'Macro Strategy',
    title: 'The Liquidity Paradigm Shift in Sovereign Bond Markets',
    desc: 'An in-depth analysis of changing central bank balance sheets and their direct impact on global yield spreads.',
    date: 'June 20, 2026',
  },
  {
    image: IMAGES.insight2,
    tag: 'Risk Analytics',
    title: 'Algorithmic Arbitrage: Navigating Yield Curve Anomalies',
    desc: 'How real-time execution algorithms detect micro-spread discrepancies across major currency pairings.',
    date: 'June 18, 2026',
  },
  {
    image: IMAGES.insight3,
    tag: 'Market Structure',
    title: 'The Evolution of Decentralized Clearing in Treasury Products',
    desc: 'Evaluating systemic risks and efficiency gains of next-generation distributed settlement protocols.',
    date: 'June 12, 2026',
  },
];

const Insights = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* Heading text reveal */
      const heading = containerRef.current.querySelector('.insights__heading');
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

      /* Grid and Cards stagger reveal */
      const grid = containerRef.current.querySelector('.insights__grid');
      const cards = containerRef.current.querySelectorAll('.insights__card');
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
    }, containerRef.current);

    return () => {
      ctx.revert();
      if (split) {
        split.revert();
      }
    };
  }, []);

  return (
    <SectionReveal id="insights" className="insights">
      <div className="insights__container" ref={containerRef}>
        <div className="insights__header">
          <span className="insights__label">// INSIGHTS</span>
          <div className="insights__divider" />
          <h2 className="insights__heading">Market Intelligence</h2>
        </div>

        <div className="insights__grid-wrapper">
          <div className="insights__grid">
            {ARTICLES.map((article, idx) => (
              <article key={idx} className="insights__card">
                <div className="insights__card-image-wrap">
                  <ParallaxImage
                    src={article.image}
                    alt={article.title}
                    speed={70}
                    className="insights__card-image"
                  />
                  <div className="insights__card-tag">{article.tag}</div>
                </div>
                <div className="insights__card-content">
                  <div className="insights__card-date">{article.date}</div>
                  <h3 className="insights__card-title">{article.title}</h3>
                  <p className="insights__card-desc">{article.desc}</p>
                  <div className="insights__card-footer">
                    <a href="#read" className="insights__card-link">
                      Read Intelligence Report
                      <span className="insights__card-arrow">→</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
};

export default React.memo(Insights);
