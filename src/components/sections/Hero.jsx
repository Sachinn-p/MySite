'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { heroContent, siteMeta } from '../../content/siteContent';
import profileImage from '../../assets/img/my-profile-img.webp';
import useHeroScene from '../../hooks/useHeroScene';

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const mountRef = useRef(null);
  const sectionRef = useRef(null);
  useHeroScene(mountRef);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.from(
        ['.hero-text-block > *', '.hero-profile-card', '.hero-pill', '.cta-button'],
        {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.07,
        },
      );

      gsap.to('.hero-background', {
        yPercent: 10,
        opacity: 0.45,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="hero reveal is-visible">
      <div className="hero-background" aria-hidden="true">
        <div className="hero-visual-shell" />
        <div id="three-container" ref={mountRef} />
      </div>
      <div className="hero-grid">
        <div className="hero-text-block">
          <div className="eyebrow">{heroContent.eyebrow}</div>
          <h1>
            {heroContent.heading[0]}
            <br />
            <span className="accent-line">{heroContent.heading[1]}</span>
            <br />
            {heroContent.heading[2]}
          </h1>
          <p className="hero-description">
            {siteMeta.name}. {heroContent.description}
          </p>
        </div>

        <aside className="hero-profile-card" aria-label={`${siteMeta.name} profile card`}>
          <div className="hero-profile-media">
            <div className="hero-photo-frame">
              <Image
                className="hero-photo"
                src={profileImage}
                alt={`${siteMeta.name} portrait`}
                priority
                sizes="(max-width: 760px) 280px, 420px"
              />
            </div>
          </div>
          <div className="hero-profile-copy">
            <span className="hero-profile-label">{heroContent.profile.label}</span>
            <div className="hero-profile-name">{siteMeta.name}</div>
            <p>{heroContent.profile.blurb}</p>
          </div>
        </aside>

        <div className="hero-meta">
          {heroContent.pills.map((pill) => (
            <div key={pill} className="hero-pill">
              {pill}
            </div>
          ))}
        </div>

        <div className="cta-row">
          <a className="cta-button" href={heroContent.primaryCta.href}>
            <span>{heroContent.primaryCta.label}</span>
          </a>
          <a className="cta-button" href={heroContent.secondaryCta.href}>
            <span>{heroContent.secondaryCta.label}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;