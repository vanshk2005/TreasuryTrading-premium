import { useEffect, useRef, useState, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

/* Core components */
import Preloader from './components/Preloader/Preloader';
import Background from './components/Background/Background';
import Navbar from './components/Navbar/Navbar';

import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import TradingSolutions from './sections/TradingSolutions/TradingSolutions';
import Markets from './sections/Markets/Markets';
import Analytics from './sections/Analytics/Analytics';
import RiskManagement from './sections/RiskManagement/RiskManagement';
import GlobalReach from './sections/GlobalReach/GlobalReach';
import Performance from './sections/Performance/Performance';
import CaseStudies from './sections/CaseStudies/CaseStudies';
import Testimonials from './sections/Testimonials/Testimonials';
import Insights from './sections/Insights/Insights';
import FAQ from './sections/FAQ/FAQ';
import CTA from './sections/CTA/CTA';
import Footer from './sections/Footer/Footer';

import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const lenisRef = useRef(null);
  const rafRef = useRef(null);

  /* Initialize Lenis smooth scroll */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;
    window.lenis = lenis;

    if (isLoading) {
      lenis.stop();
    }

    /* Connect Lenis to GSAP ScrollTrigger */
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      window.lenis = null;
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  /* Disable browser automatic scroll restoration and force scroll to top on mount */
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  /* Stop scroll during preloader */
  useEffect(() => {
    if (isLoading && lenisRef.current) {
      lenisRef.current.stop();
    }
  }, [isLoading]);

  const handlePreloaderTransitionStart = () => {
    window.scrollTo(0, 0);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  };

  const handlePreloaderComplete = () => {
    setIsLoading(false);
    
    // Reset scroll position to top immediately
    window.scrollTo(0, 0);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.start();
    }
    
    /* Wait for fonts to be ready before refreshing ScrollTrigger to prevent layout shifts */
    if (document.fonts) {
      document.fonts.ready.then(() => {
        setTimeout(() => {
          ScrollTrigger.refresh();
        }, 150);
      });
    } else {
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 200);
    }
  };

  return (
    <div className="app">
      {/* Noise texture overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Animated background */}
      <Background />

      {/* Preloader */}
      {isLoading && (
        <Preloader
          onComplete={handlePreloaderComplete}
          onTransitionStart={handlePreloaderTransitionStart}
        />
      )}

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="app__main">
        <Hero />
        <About />
        <TradingSolutions />
        <Markets />
        <Analytics />
        <RiskManagement />
        <GlobalReach />
        <Performance />
        <CaseStudies />
        <Testimonials />
        <Insights />
        <FAQ />
        <CTA />
        <Footer />
      </main>
    </div>
  );
}

export default App;
