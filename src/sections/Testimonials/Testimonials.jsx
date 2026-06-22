import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';
import InfiniteCarousel from '../../components/InfiniteCarousel/InfiniteCarousel';
import { EASE, DURATION, STAGGER, IMAGES, LOREM } from '../../utils/constants';
import './Testimonials.css';

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    author: 'Alexander Rothschild',
    title: 'Chief Investment Officer',
    company: 'Meridian Capital Group',
    avatar: IMAGES.testimonial1,
    stars: 5,
  },
  {
    quote: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
    author: 'Victoria Chen',
    title: 'Head of Treasury',
    company: 'Pacific Sovereign Fund',
    avatar: IMAGES.testimonial2,
    stars: 5,
  },
  {
    quote: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet.',
    author: 'Marcus Webb',
    title: 'Managing Director',
    company: 'Atlas Financial Holdings',
    avatar: IMAGES.testimonial3,
    stars: 5,
  },
];

const CLIENT_LOGOS = [
  'MERIDIAN', 'ATLAS FIN', 'PACIFIC SWF', 'CROWN CAPITAL',
  'VERTEX', 'STERLING', 'NOVA INVEST', 'APEX PARTNERS',
  'BASTION', 'PINNACLE', 'AEGIS FUND', 'TITAN GROUP',
];

const StarRating = ({ count = 5 }) => (
  <div className="testimonials__stars">
    {[...Array(count)].map((_, i) => (
      <span key={i} className="testimonials__star">★</span>
    ))}
  </div>
);

const Testimonials = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    let split;

    const ctx = gsap.context(() => {
      /* Heading */
      split = new SplitType(headingRef.current, { types: 'chars,words' });
      gsap.set(split.chars, { y: 80, opacity: 0, rotateX: 8 });
      gsap.to(split.chars, {
        y: 0, opacity: 1, rotateX: 0,
        duration: DURATION.normal,
        stagger: STAGGER.letters,
        ease: EASE.luxury,
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      /* Label fade up */
      const label = sectionRef.current.querySelector('.testimonials__label');
      gsap.fromTo(label, { y: 30, opacity: 0 }, {
        y: 0, opacity: 1,
        duration: DURATION.normal,
        ease: EASE.smooth,
        scrollTrigger: { trigger: headingRef.current, start: 'top 90%', toggleActions: 'play none none none' },
      });

      /* Cards stagger fade up */
      const cards = sectionRef.current.querySelectorAll('.testimonials__card');
      gsap.set(cards, { y: 60, opacity: 0 });
      gsap.to(cards, {
        y: 0, opacity: 1,
        duration: DURATION.slow,
        stagger: STAGGER.sections,
        ease: EASE.luxury,
        scrollTrigger: {
          trigger: '.testimonials__grid',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      /* Star animation */
      const stars = sectionRef.current.querySelectorAll('.testimonials__star');
      if (stars.length > 0) {
        gsap.set(stars, { scale: 0, opacity: 0 });
        gsap.to(stars, {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'back.out(2.5)',
          scrollTrigger: {
            trigger: '.testimonials__grid',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }

      /* Floating decorative */
      const floats = sectionRef.current.querySelectorAll('.testimonials__float');
      floats.forEach((el, i) => {
        gsap.to(el, {
          y: -20 + i * 8,
          x: 8 - i * 4,
          duration: 5 + i * 0.8,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      });
    }, sectionRef.current);

    return () => {
      ctx.revert();
      if (split) {
        split.revert();
      }
    };
  }, []);

  const logoItems = CLIENT_LOGOS.map((name, i) => (
    <div key={i} className="testimonials__logo-box">
      <span className="testimonials__logo-text">{name}</span>
    </div>
  ));

  return (
    <section ref={sectionRef} className="testimonials section" id="testimonials">
      {/* Decorative */}
      <div className="testimonials__float testimonials__float--1" />
      <div className="testimonials__float testimonials__float--2" />

      <div className="container">
        <div className="testimonials__header">
          <span className="testimonials__label section__label">// TESTIMONIALS</span>
          <div className="section__divider" />
          <h2 ref={headingRef} className="testimonials__heading heading-2">
            Trusted by Leaders
          </h2>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testimonials__card">
              <div className="testimonials__quote-mark">"</div>
              <p className="testimonials__quote">{t.quote}</p>
              <StarRating count={t.stars} />
              <div className="testimonials__author-row">
                <img src={t.avatar} alt="" className="testimonials__avatar" loading="lazy" />
                <div className="testimonials__author-info">
                  <span className="testimonials__author-name">{t.author}</span>
                  <span className="testimonials__author-title">{t.title}</span>
                  <span className="testimonials__author-company">{t.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Client logos carousel */}
      <div className="testimonials__logos">
        <InfiniteCarousel items={logoItems} speed={0.8} direction="left" />
      </div>
    </section>
  );
};

export default Testimonials;
