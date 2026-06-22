import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import AnimatedCounter from '../../components/AnimatedCounter/AnimatedCounter';
import { EASE, DURATION, STAGGER, IMAGES, LOREM } from '../../utils/constants';
import { clipReveal } from '../../utils/animations';
import './CaseStudies.css';

gsap.registerPlugin(ScrollTrigger);

const CASES = [
  {
    image: IMAGES.case1,
    client: 'Global Investment Bank',
    challenge: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    result: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation.',
    metricBefore: 45,
    metricAfter: 98,
    metricLabel: 'Processing Efficiency',
    metricSuffix: '%',
    tag: 'Banking',
  },
  {
    image: IMAGES.case2,
    client: 'Sovereign Wealth Fund',
    challenge: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    result: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    metricBefore: 120,
    metricAfter: 12,
    metricLabel: 'Latency (ms)',
    metricSuffix: 'ms',
    tag: 'Sovereign',
  },
  {
    image: IMAGES.case3,
    client: 'Multi-National Corporation',
    challenge: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    result: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident.',
    metricBefore: 2,
    metricAfter: 47,
    metricLabel: 'ROI Increase',
    metricSuffix: 'x',
    tag: 'Corporate',
  },
];

const CaseStudies = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef(null);
  const gridWrapperRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* Heading split reveal */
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
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      /* Label fade */
      const label = sectionRef.current.querySelector('.case-studies__label');
      gsap.fromTo(label, { y: 30, opacity: 0 }, {
        y: 0, opacity: 1,
        duration: DURATION.normal,
        ease: EASE.smooth,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      });

      /* Cards stagger in */
      const cards = cardsRef.current?.querySelectorAll('.case-studies__card');
      if (cards) {
        gsap.fromTo(cardsRef.current,
          { y: 40 },
          {
            y: 0,
            duration: DURATION.slow,
            ease: EASE.luxury,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              toggleActions: 'play none none none',
            },
          }
        );

        gsap.fromTo(cards,
          { opacity: 0 },
          {
            opacity: 1,
            duration: DURATION.slow,
            stagger: STAGGER.sections,
            ease: EASE.luxury,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      /* Clip-path reveal on images */
      const images = cardsRef.current?.querySelectorAll('.case-studies__image-wrapper');
      if (images) {
        images.forEach((img) => {
          gsap.fromTo(img,
            { clipPath: 'inset(100% 0 0 0)' },
            {
              clipPath: 'inset(0% 0 0 0)',
              duration: DURATION.slower,
              ease: EASE.luxuryInOut,
              scrollTrigger: {
                trigger: img,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            }
          );
        });
      }

      /* Parallax on card images */
      const cardImgs = cardsRef.current?.querySelectorAll('.case-studies__image');
      if (cardImgs) {
        cardImgs.forEach((img) => {
          gsap.to(img, {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.case-studies__card'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          });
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
    <section ref={sectionRef} className="case-studies section" id="case-studies">
      {/* Decorative elements */}
      <div className="case-studies__deco case-studies__deco--1" />
      <div className="case-studies__deco case-studies__deco--2" />

      <div className="container">
        <div className="case-studies__header">
          <span className="case-studies__label section__label">// CASE STUDIES</span>
          <div className="section__divider" />
          <h2 ref={headingRef} className="case-studies__heading heading-2">
            Client Success Stories
          </h2>
        </div>

        <div className="case-studies__grid-wrapper" ref={gridWrapperRef}>
          <div ref={cardsRef} className="case-studies__grid">
            {CASES.map((cs, i) => (
              <article key={i} className="case-studies__card">
                <div className="case-studies__image-wrapper">
                  <img src={cs.image} alt="" className="case-studies__image" loading="lazy" />
                  <div className="case-studies__image-overlay" />
                  <span className="case-studies__tag">{cs.tag}</span>
                </div>
                <div className="case-studies__content">
                  <h3 className="case-studies__client heading-4">{cs.client}</h3>
                  <div className="case-studies__wine-line" />
                  <div className="case-studies__section">
                    <span className="case-studies__section-label">Challenge</span>
                    <p className="text-body">{cs.challenge}</p>
                  </div>
                  <div className="case-studies__section">
                    <span className="case-studies__section-label">Result</span>
                    <p className="text-body">{cs.result}</p>
                  </div>
                  <div className="case-studies__metrics">
                    <div className="case-studies__metric">
                      <span className="case-studies__metric-label">Before</span>
                      <AnimatedCounter
                        end={cs.metricBefore}
                        suffix={cs.metricSuffix}
                        label=""
                        duration={1.8}
                      />
                    </div>
                    <div className="case-studies__metric-arrow">→</div>
                    <div className="case-studies__metric">
                      <span className="case-studies__metric-label">After</span>
                      <AnimatedCounter
                        end={cs.metricAfter}
                        suffix={cs.metricSuffix}
                        label=""
                        duration={2.2}
                      />
                    </div>
                  </div>
                  <span className="case-studies__metric-name text-small">{cs.metricLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
