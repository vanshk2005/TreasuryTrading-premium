import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { EASE, DURATION, STAGGER, LOREM } from '../../utils/constants';
import SectionReveal from '../../components/SectionReveal/SectionReveal';
import './FAQ.css';

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  {
    q: 'How does your treasury platform guarantee microsecond execution times?',
    a: LOREM.long + ' By placing our trading instances directly within NY4, LD4, and TY3 data centers, we reduce fiber transit delay to absolute physical limits.',
  },
  {
    q: 'Can we integrate custom automated risk parameters into the system?',
    a: LOREM.long + ' Our API enables real-time injection of capital compliance checks, ensuring custom limits can be programmed via Python, C++, or Go endpoints.',
  },
  {
    q: 'What regulatory reporting frameworks are supported out-of-the-box?',
    a: LOREM.medium + ' We offer seamless automation for Dodd-Frank, EMIR, MiFID II, and Basel III liquidity ratio declarations.',
  },
  {
    q: 'How is liquidity sourced during extreme market volatility events?',
    a: LOREM.long + ' Through multi-lateral banking channels and non-bank market making pools, we dynamically aggregate secondary spreads to guarantee top-of-book depth.',
  },
  {
    q: 'What is the implementation timeline for Fortune 500 integrations?',
    a: LOREM.medium + ' Typical enterprise provisioning, sandbox validation, and regulatory dry-runs are fully certified within 4 to 6 business weeks.',
  },
  {
    q: 'Do you offer offline cold-vault asset protection for capital reserves?',
    a: LOREM.long + ' Yes, institutional capital reserves can be isolated in multi-signature offline custodian vaults utilizing cold custody protocols.',
  },
];

const FAQ = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const answerRefs = useRef([]);

  const toggleAccordion = (idx) => {
    const isCurrentlyActive = activeIndex === idx;
    
    // Close current if open, or open new one
    if (isCurrentlyActive) {
      // Close
      gsap.to(answerRefs.current[idx], {
        height: 0,
        opacity: 0,
        duration: DURATION.fast,
        ease: EASE.smooth,
      });
      setActiveIndex(null);
    } else {
      // Close existing open one if any
      if (activeIndex !== null) {
        gsap.to(answerRefs.current[activeIndex], {
          height: 0,
          opacity: 0,
          duration: DURATION.fast,
          ease: EASE.smooth,
        });
      }
      
      // Open new one
      gsap.set(answerRefs.current[idx], { height: 'auto' });
      const targetHeight = answerRefs.current[idx].offsetHeight;
      gsap.fromTo(answerRefs.current[idx],
        { height: 0, opacity: 0 },
        {
          height: targetHeight,
          opacity: 1,
          duration: DURATION.normal,
          ease: EASE.luxury,
        }
      );
      setActiveIndex(idx);
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* Heading text reveal */
      const heading = containerRef.current.querySelector('.faq__heading');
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

      /* Accordion items stagger reveal on scroll */
      gsap.fromTo(
        '.faq__item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION.slow,
          stagger: 0.1,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: '.faq__accordion',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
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
    <SectionReveal id="faq" className="faq">
      <div className="faq__container" ref={containerRef}>
        <div className="faq__header">
          <span className="faq__label">// FAQ</span>
          <div className="faq__divider" />
          <h2 className="faq__heading">Frequently Asked Questions</h2>
        </div>

        <div className="faq__accordion">
          {FAQS.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}
              >
                <button
                  className="faq__question"
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="faq__question-text">{faq.q}</span>
                  <span className="faq__icon">
                    <span className="faq__icon-line faq__icon-line--h" />
                    <span className="faq__icon-line faq__icon-line--v" />
                  </span>
                </button>
                <div
                  ref={(el) => (answerRefs.current[idx] = el)}
                  className="faq__answer-wrap"
                  style={{ height: 0, opacity: 0, overflow: 'hidden' }}
                >
                  <div className="faq__answer-content">
                    <p className="faq__answer-text">{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionReveal>
  );
};

export default React.memo(FAQ);
