import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EASE, DURATION } from '../../utils/constants';
import MagneticButton from '../../components/MagneticButton/MagneticButton';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (!footerRef.current) return;

    const ctx = gsap.context(() => {
      /* Fade-up footer columns on entry */
      gsap.fromTo(
        '.footer__col',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION.slow,
          stagger: 0.1,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, footerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="footer" id="footer">
      <div className="footer__container">
        <div className="footer__grid">
          {/* Col 1: Brand details */}
          <div className="footer__col footer__col--brand">
            <h3 className="footer__logo">TREASURY</h3>
            <p className="footer__desc">
              Institutional-grade sovereign debt & treasury derivatives trading. Engineered for global asset desks and market making liquidity offsets.
            </p>
            <div className="footer__socials">
              <a href="#social" className="footer__social-link" aria-label="LinkedIn">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="#social" className="footer__social-link" aria-label="Twitter">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Products */}
          <div className="footer__col">
            <h4 className="footer__title">Markets</h4>
            <ul className="footer__links">
              <li><a href="#fixed-income">Fixed Income</a></li>
              <li><a href="#rates">Sovereign Rates</a></li>
              <li><a href="#derivatives">Derivatives</a></li>
              <li><a href="#structured">Structured Finance</a></li>
              <li><a href="#credit">Credit Swaps</a></li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="footer__col">
            <h4 className="footer__title">Intelligence</h4>
            <ul className="footer__links">
              <li><a href="#analytics">Analytics</a></li>
              <li><a href="#risk">Risk Matrix</a></li>
              <li><a href="#research">Desks Research</a></li>
              <li><a href="#insights">Insights</a></li>
              <li><a href="#security">Vault Security</a></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="footer__col footer__col--newsletter">
            <h4 className="footer__title">Newsletter</h4>
            <p className="footer__newsletter-desc">
              Subscribe to our bi-weekly Macro Intelligence briefing.
            </p>
            <form className="footer__form" onSubmit={(e) => e.preventDefault()}>
              <div className="footer__input-wrap">
                <input
                  type="email"
                  placeholder="name@institution.com"
                  className="footer__input"
                  required
                />
                <button type="submit" className="footer__submit-btn" aria-label="Subscribe">
                  →
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="footer__divider-line" />

        {/* Bottom */}
        <div className="footer__bottom">
          <div className="footer__meta">
            <span className="footer__copy">
              © {new Date().getFullYear()} TREASURY Trading Technologies Inc. All rights reserved.
            </span>
            <div className="footer__legal">
              <a href="#legal">SDR Disclosure</a>
              <span className="footer__meta-dot">•</span>
              <a href="#legal">Clearing Rules</a>
              <span className="footer__meta-dot">•</span>
              <a href="#legal">Privacy Policy</a>
            </div>
          </div>

          {/* Circular back-to-top button */}
          <div className="footer__top-btn-wrap">
            <MagneticButton
              variant="outline"
              size="md"
              showArrow={false}
              onClick={scrollToTop}
              className="footer__top-btn"
            >
              ↑
            </MagneticButton>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default React.memo(Footer);
