import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

// Lenis smooth scroll driven by GSAP's ticker, per the Lenis docs.
// Anchor links (#hero, #skills, ...) are routed through lenis.scrollTo.
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const lenis = new Lenis({ autoRaf: false });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');

      if (!link) {
        return;
      }

      const hash = link.getAttribute('href');

      if (!hash || hash.length < 2) {
        return;
      }

      const target = document.querySelector(hash);

      if (!target) {
        return;
      }

      event.preventDefault();
      lenis.scrollTo(target, { offset: -90, duration: 1.2 });

      if (link.classList.contains('skip-link')) {
        target.focus?.({ preventScroll: true });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}

export default useSmoothScroll;
