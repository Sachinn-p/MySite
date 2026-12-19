import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function useRevealOnScroll() {
  useEffect(() => {
    const targets = [...document.querySelectorAll('.reveal:not(.is-visible)')];

    if (targets.length === 0) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      targets.forEach((target) => target.classList.add('is-visible'));
      return undefined;
    }

    const ctx = gsap.context(() => {
      targets.forEach((target) => {
        gsap.fromTo(
          target,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            onComplete: () => target.classList.add('is-visible'),
            scrollTrigger: {
              trigger: target,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });
    });

    const refreshOnLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshOnLoad);

    return () => {
      window.removeEventListener('load', refreshOnLoad);
      ctx.revert();
    };
  }, []);
}

export default useRevealOnScroll;
