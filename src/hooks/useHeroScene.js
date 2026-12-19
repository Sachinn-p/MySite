import { useEffect } from 'react';

// Vanta NET background (needs the THREE + VANTA globals loaded in src/app/layout.jsx).
// Falls back to the CSS gradients in .hero-visual-shell if either is missing.
function useHeroScene(mountRef) {
  useEffect(() => {
    const mount = mountRef.current;
    const { VANTA } = window;

    if (!mount || !VANTA?.NET) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const effect = VANTA.NET({
      el: mount,
      mouseControls: !prefersReducedMotion,
      touchControls: !prefersReducedMotion,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      color: 0xff9f43,
      backgroundColor: 0x0a0705,
      points: 9.0,
      maxDistance: 22.0,
      spacing: 17.0,
      showDots: true,
    });

    return () => {
      effect?.destroy?.();
    };
  }, [mountRef]);
}

export default useHeroScene;
