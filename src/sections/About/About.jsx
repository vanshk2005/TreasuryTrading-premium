import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { EASE, DURATION, STAGGER, IMAGES, LOREM } from '../../utils/constants';
import { useCounter } from '../../hooks/useCounter';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_TERMS = [
  'Fixed Income', 'Foreign Exchange', 'Derivatives', 'Risk Analytics',
  'Treasury Bills', 'Yield Curve', 'Liquidity Management', 'Credit Default',
  'Portfolio Hedging', 'Market Making', 'Sovereign Bonds', 'Repo Markets',
];

const About = () => {
  const sectionRef = useRef(null);

  const counter1 = useCounter({ end: 25, suffix: '+', duration: 2 });
  const counter2 = useCounter({ end: 2.4, decimals: 1, prefix: '$', suffix: 'T', duration: 2 });
  const counter3 = useCounter({ end: 150, suffix: '+', duration: 2 });

  useEffect(() => {
    if (!sectionRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* Heading text reveal */
      const heading = sectionRef.current.querySelector('.about__heading');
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
            },
          }
        );
      }

      /* Label + divider */
      gsap.fromTo('.about__label',
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: DURATION.normal,
          ease: EASE.smooth,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 90%' },
        }
      );

      gsap.fromTo('.about__divider',
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: DURATION.slow,
          ease: EASE.luxuryInOut,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 90%' },
        }
      );

      /* Image clip reveal */
      const imageWrap = sectionRef.current.querySelector('.about__image-wrap');
      if (imageWrap) {
        gsap.to(imageWrap, {
          clipPath: 'inset(0% 0 0 0)',
          duration: DURATION.slower,
          ease: EASE.luxuryInOut,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        });

        /* Parallax on image */
        gsap.to(imageWrap.querySelector('.about__image'), {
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

      /* Text paragraphs fade up */
      const texts = sectionRef.current.querySelectorAll('.about__text');
      if (texts.length > 0) {
        gsap.fromTo(texts,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: DURATION.normal,
            stagger: 0.15,
            ease: EASE.smooth,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              toggleActions: 'play none none none',
            }
          }
        );
      }

      /* Floating elements drift */
      gsap.to('.about__float-circle--1', { y: -20, x: 10, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.about__float-circle--2', { y: 15, x: -8, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.about__float-circle--3', { y: -12, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    }, sectionRef.current);

    return () => {
      ctx.revert();
      if (split) {
        split.revert();
      }
    };
  }, []);

  return (
    <section className="about section" ref={sectionRef} id="about">
      {/* Floating Decorations */}
      <div className="about__float about__float-circle about__float-circle--1" />
      <div className="about__float about__float-circle about__float-circle--2" />
      <div className="about__float about__float-circle about__float-circle--3" />
      <div className="about__float about__float-line about__float-line--1" />
      <div className="about__float about__float-line about__float-line--2" />

      <div className="about__container">
        <span className="about__label">// About</span>
        <div className="about__divider" />
        <h2 className="about__heading">Redefining Treasury Management</h2>

        <div className="about__grid">
          {/* Left — Image */}
          <div className="about__image-wrap">
            <img
              className="about__image"
              src={IMAGES.trading1}
              alt="Treasury trading floor"
              loading="lazy"
            />
            <div className="about__image-accent" />
          </div>

          {/* Right — Content */}
          <div className="about__content">
            <p className="about__text about__text--highlight">
              {LOREM.long}
            </p>
            <p className="about__text">
              {LOREM.long}
            </p>
            <p className="about__text">
              {LOREM.medium}
            </p>

            {/* Metrics */}
            <div className="about__metrics">
              <div className="about__metric">
                <span className="about__metric-value" ref={counter1.ref}>
                  {counter1.displayValue}
                </span>
                <span className="about__metric-label">Years Experience</span>
              </div>
              <div className="about__metric">
                <span className="about__metric-value" ref={counter2.ref}>
                  {counter2.displayValue}
                </span>
                <span className="about__metric-label">Assets Under Management</span>
              </div>
              <div className="about__metric">
                <span className="about__metric-value" ref={counter3.ref}>
                  {counter3.displayValue}
                </span>
                <span className="about__metric-label">Global Offices</span>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="about__marquee">
          <div className="about__marquee-track">
            {[...MARQUEE_TERMS, ...MARQUEE_TERMS].map((term, i) => (
              <React.Fragment key={i}>
                <span className="about__marquee-item">{term}</span>
                <span className="about__marquee-dot" />
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
