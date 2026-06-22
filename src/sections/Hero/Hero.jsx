import React, { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import { EASE, DURATION, STAGGER, IMAGES, LOREM } from '../../utils/constants';
import { fadeUp, staggerLetters } from '../../utils/animations';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    label: 'Fixed Income',
    title: 'Government Bonds',
    desc: LOREM.medium,
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80',
  },
  {
    label: 'Equities',
    title: 'Equity Markets',
    desc: LOREM.medium,
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=600&q=80',
  },
  {
    label: 'Derivatives',
    title: 'Options & Futures',
    desc: LOREM.medium,
    image: 'https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=600&q=80',
  },
  {
    label: 'FX Trading',
    title: 'Foreign Exchange',
    desc: LOREM.medium,
    image: 'https://images.unsplash.com/photo-1620228885847-9eab2a1adddc?w=600&q=80',
  },
  {
    label: 'Commodities',
    title: 'Raw Materials',
    desc: LOREM.medium,
    image: 'https://images.unsplash.com/photo-1535320903710-d993d3d77d29?w=600&q=80',
  },
  {
    label: 'Structured',
    title: 'Structured Products',
    desc: LOREM.medium,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
  },
  {
    label: 'Credit',
    title: 'Credit Trading',
    desc: LOREM.medium,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
  },
];

const LEFT_IMAGES = [
  { src: IMAGES.hero1, caption: 'Market Floor', size: 'large' },
  { src: IMAGES.hero2, caption: 'Global Operations', size: 'medium' },
  { src: IMAGES.hero3, caption: 'Analytics Suite', size: 'small' },
];

const TYPEWRITER_TEXTS = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
];

const Hero = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  /* Mouse-follow parallax on cards */
  const handleCardMouseMove = useCallback((e, index) => {
    const card = cardRefs.current[index];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(card, {
      rotateY: x * 8,
      rotateX: -y * 6,
      transformPerspective: 800,
      duration: 0.4,
      ease: 'power2.out',
    });
  }, []);

  const handleCardMouseLeave = useCallback((index) => {
    const card = cardRefs.current[index];
    if (!card) return;
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
    });
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* ---- Text Split & Reveal ---- */
      const heading = sectionRef.current.querySelector('.hero__heading');
      if (heading) {
        split = new SplitType(heading, { types: 'chars,words' });
        gsap.set(split.chars, { y: 100, opacity: 0, rotateX: 10 });
        gsap.to(split.chars, {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: DURATION.slow,
          stagger: STAGGER.letters,
          ease: EASE.luxury,
          delay: 0.3,
        });
      }

      /* Subheading, Label, Description, CTA fade-up sequence */
      const tl = gsap.timeline({ delay: 0.6 });

      tl.to('.hero__label', {
        y: 0,
        opacity: 1,
        duration: DURATION.normal,
        ease: EASE.smooth,
      }, 0);

      tl.to('.hero__subheading', {
        y: 0,
        opacity: 1,
        duration: DURATION.normal,
        ease: EASE.smooth,
      }, 0.15);

      tl.to('.hero__description', {
        y: 0,
        opacity: 1,
        duration: DURATION.normal,
        ease: EASE.smooth,
      }, 0.3);

      tl.to('.hero__cta', {
        y: 0,
        opacity: 1,
        duration: DURATION.normal,
        ease: EASE.smooth,
      }, 0.45);

      /* Set initial transforms for animated elements */
      gsap.set('.hero__label', { y: 30 });
      gsap.set('.hero__subheading', { y: 30 });
      gsap.set('.hero__description', { y: 40 });
      gsap.set('.hero__cta', { y: 30 });

      /* ---- Left Image Rows Stagger & Typewriter ---- */
      const imageRows = sectionRef.current.querySelectorAll('.hero__image-row');
      imageRows.forEach((row, i) => {
        gsap.fromTo(row,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: DURATION.slow,
            ease: EASE.luxury,
            scrollTrigger: {
              trigger: row,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.12,
          }
        );

        /* Parallax on each image */
        gsap.to(row.querySelector('.hero__image'), {
          yPercent: -15,
          ease: 'none',
          scrollTrigger: {
            trigger: row,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });

        /* Typewriter text animation */
        const typewriterEl = row.querySelector('.hero__typewriter-text');
        if (typewriterEl) {
          const textVal = { charCount: 0 };
          const fullText = TYPEWRITER_TEXTS[i] || LOREM.medium;
          
          gsap.to(textVal, {
            charCount: fullText.length,
            duration: 2.2,
            ease: 'none',
            scrollTrigger: {
              trigger: row,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            onUpdate: () => {
              typewriterEl.textContent = fullText.slice(0, Math.ceil(textVal.charCount));
            }
          });
        }
      });

      /* ---- Horizontal Scroll Pin ---- */
      const track = trackRef.current;
      if (track && window.innerWidth > 1024) {
        const cards = track.querySelectorAll('.hero__card');
        const cardWidth = 380;
        const overlap = 30;
        const totalTrackWidth = cards.length * (cardWidth - overlap) + overlap + window.innerWidth * 0.15;
        const scrollDistance = totalTrackWidth - window.innerWidth * 0.55;

        gsap.to(track, {
          x: -scrollDistance,
          ease: 'none',
          scrollTrigger: {
            id: 'hero-pin',
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${scrollDistance}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        /* Card entrance stagger */
        cards.forEach((card, i) => {
          gsap.fromTo(card,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: DURATION.normal,
              ease: EASE.luxury,
              delay: 0.8 + i * 0.08,
            }
          );
        });
      }

      /* ---- Scroll Indicator ---- */
      const scrollIndicator = sectionRef.current.querySelector('.hero__scroll-indicator');
      if (scrollIndicator) {
        gsap.to(scrollIndicator, {
          opacity: 1,
          y: 0,
          duration: DURATION.normal,
          delay: 1.8,
          ease: EASE.smooth,
        });
        gsap.set(scrollIndicator, { y: 20 });

        /* Pulsing line animation */
        gsap.to('.hero__scroll-line', {
          scaleX: 1.3,
          opacity: 0.5,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      /* ---- Floating Elements ---- */
      gsap.to('.hero__float-circle--1', {
        y: -40,
        x: 20,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero__float-circle--2', {
        y: 30,
        x: -15,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef.current);

    return () => {
      ctx.revert();
      if (split) {
        split.revert();
      }
    };
  }, []);

  return (
    <section className="hero" ref={sectionRef}>
      {/* Floating Decorations */}
      <div className="hero__float-circle hero__float-circle--1" />
      <div className="hero__float-circle hero__float-circle--2" />
      <div className="hero__float-line hero__float-line--1" />
      <div className="hero__float-line hero__float-line--2" />

      <div className="hero__pin-wrapper">
        {/* LEFT COLUMN */}
        <div className="hero__left">
          <span className="hero__label">// Institutional Excellence</span>
          <h1 className="hero__heading">
            <span className="hero__heading-line">Treasury</span>
            <span className="hero__heading-line">Trading</span>
          </h1>
          <p className="hero__subheading">Institutional Excellence</p>
          <p className="hero__description">{LOREM.long}</p>
          <button className="hero__cta" type="button">
            <span className="hero__cta-text">Explore Platform</span>
            <svg className="hero__cta-arrow" viewBox="0 0 16 16" fill="none">
              <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Image Stack */}
          <div className="hero__images">
            {LEFT_IMAGES.map((img, i) => (
              <div
                className={`hero__image-row hero__image-row--${img.size}`}
                key={i}
              >
                <div className={`hero__image-block hero__image-block--${img.size}`}>
                  <div className="hero__image-inner">
                    <img className="hero__image" src={img.src} alt={img.caption} loading="eager" />
                  </div>
                  <div className="hero__image-overlay" />
                  <span className="hero__image-caption">{img.caption}</span>
                </div>
                
                {/* Typewriter text beside the image */}
                <div className="hero__typewriter-container">
                  <span className="hero__typewriter-text"></span>
                  <span className="hero__typewriter-cursor">|</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN — Horizontal Catalogue */}
        <div className="hero__right">
          <div className="hero__scroll-track" ref={trackRef}>
            {CARDS.map((card, i) => (
              <div
                className="hero__card"
                key={i}
                ref={(el) => (cardRefs.current[i] = el)}
                onMouseMove={(e) => handleCardMouseMove(e, i)}
                onMouseLeave={() => handleCardMouseLeave(i)}
              >
                <div className="hero__card-image-wrap">
                  <img className="hero__card-image" src={card.image} alt={card.title} loading="lazy" />
                </div>
                <div className="hero__card-content">
                  <span className="hero__card-label">{card.label}</span>
                  <h3 className="hero__card-title">{card.title}</h3>
                  <p className="hero__card-desc">{card.desc}</p>
                </div>
                <div className="hero__card-wine-glow" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero__scroll-indicator">
        <div className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll to Explore</span>
      </div>
    </section>
  );
};

export default Hero;
