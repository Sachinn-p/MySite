'use client';

import useRevealOnScroll from '../../hooks/useRevealOnScroll';
import useSmoothScroll from '../../hooks/useSmoothScroll';

function ScrollEffects() {
  useSmoothScroll();
  useRevealOnScroll();
  return null;
}

export default ScrollEffects;
