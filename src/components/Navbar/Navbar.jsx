import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EASE } from '../../utils/constants';
import './Navbar.css';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = ['Markets', 'Solutions', 'Analytics', 'Insights', 'About'];
const SCROLL_THRESHOLD = 50;
const HIDE_DELTA = 8;

const Navbar = () => {
  const navRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const lastScrollY = useRef(0);
  const isProgrammaticScroll = useRef(false);
  const lastProgrammaticScrollTime = useRef(0);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;

    /* Glass morphism on scroll */
    setIsScrolled(currentScrollY > SCROLL_THRESHOLD);

    if (isProgrammaticScroll.current) {
      lastScrollY.current = currentScrollY;
      return;
    }

    const timeSinceProgrammatic = Date.now() - lastProgrammaticScrollTime.current;
    const isSettling = timeSinceProgrammatic < 400;

    const delta = currentScrollY - lastScrollY.current;

    /* Get the Hero horizontal pin end point */
    const heroTrigger = ScrollTrigger.getById('hero-pin');
    const heroEnd = heroTrigger ? heroTrigger.end : window.innerHeight;
    const scrollThresholdLimit = heroEnd - 100;

    /* Hide/show on scroll direction */
    if (currentScrollY > scrollThresholdLimit) {
      if (delta > HIDE_DELTA) {
        setIsHidden(true);
      } else if (delta < -HIDE_DELTA && !isSettling) {
        setIsHidden(false);
      }
    } else {
      if (!isSettling) {
        setIsHidden(false);
      }
    }

    lastScrollY.current = currentScrollY;
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  /* GSAP show/hide animation */
  useEffect(() => {
    if (!navRef.current) return;

    gsap.to(navRef.current, {
      y: isHidden ? '-100%' : '0%',
      duration: 0.4,
      ease: EASE.smooth,
    });
  }, [isHidden]);

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileOpen(false);
  }, []);

  const handleNavLinkClick = useCallback((e, link) => {
    e.preventDefault();
    closeMobileMenu();

    const targetId = `#${link.toLowerCase()}`;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const navHeight = navRef.current ? navRef.current.offsetHeight : 80;
      
      // Temporarily mark scroll as programmatic and hide navbar
      isProgrammaticScroll.current = true;
      setIsHidden(true);

      if (window.lenis) {
        window.lenis.scrollTo(targetElement, {
          offset: 0,
          duration: 1.2,
          immediate: false,
          onComplete: () => {
            // Wait slightly for scroll events to settle before releasing lock
            setTimeout(() => {
              lastProgrammaticScrollTime.current = Date.now();
              isProgrammaticScroll.current = false;
            }, 50);
          }
        });
      } else {
        const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        });
        setTimeout(() => {
          lastProgrammaticScrollTime.current = Date.now();
          isProgrammaticScroll.current = false;
        }, 1200);
      }
    }
  }, [closeMobileMenu]);

  const navbarClasses = [
    'navbar',
    isScrolled ? 'navbar--scrolled' : '',
  ].filter(Boolean).join(' ');

  return (
    <nav ref={navRef} className={navbarClasses}>
      <div className="navbar__inner">
        {/* Logo */}
        <div className="navbar__logo">
          TREASURY<span className="navbar__logo-accent">.</span>
        </div>

        {/* Desktop Links */}
        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                className="navbar__link"
                href={`#${link.toLowerCase()}`}
                onClick={(e) => handleNavLinkClick(e, link)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <button className="navbar__cta">
          Get Started
        </button>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${isMobileOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileOpen}
        >
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile-menu ${isMobileOpen ? 'navbar__mobile-menu--open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            className="navbar__mobile-link"
            href={`#${link.toLowerCase()}`}
            onClick={(e) => handleNavLinkClick(e, link)}
          >
            {link}
          </a>
        ))}
        <button className="navbar__cta navbar__mobile-cta" onClick={closeMobileMenu}>
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
