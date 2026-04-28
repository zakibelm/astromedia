
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Logo from './Logo';
import { useTranslation } from '../i18n/useTranslation';

interface HeroProps {
  onStart?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  const { t } = useTranslation();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.set(['.hero-logo', '.hero-title', '.hero-subtitle', '.hero-cta'], {
        autoAlpha: 0,
        y: 40,
      });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });

      tl.to('.hero-logo', { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power4.out' })
        .to('.hero-title', { autoAlpha: 1, y: 0 }, '-=0.6')
        .to('.hero-subtitle', { autoAlpha: 1, y: 0 }, '-=0.7')
        .to('.hero-cta', { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.6)' }, '-=0.5');

      gsap.to('.hero-blob-amber', {
        x: 30,
        y: -25,
        scale: 1.08,
        duration: 7,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      gsap.to('.hero-blob-cyan', {
        x: -40,
        y: 20,
        scale: 1.12,
        duration: 9,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="relative h-[100dvh] w-full flex flex-col justify-between items-center py-4 md:py-8 px-4 text-center overflow-hidden bg-gradient-to-b from-dark-space via-dark-space-mid to-dark-space"
    >
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-5xl">

        <div className="hero-logo flex-shrink-0 mb-4 scale-75 md:scale-100 transition-transform">
          <Logo />
        </div>

        <div className="flex flex-col items-center justify-center space-y-4 md:space-y-6">
          <h2 className="hero-title text-3xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight tracking-tighter">
            {t('hero.title')}
          </h2>
          <p className="hero-subtitle text-sm md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed px-4">
            {t('hero.subtitle')}
          </p>
        </div>

        <div className="hero-cta mt-8 md:mt-12">
          <button
            onClick={onStart}
            className="px-6 py-3 md:px-10 md:py-5 bg-gradient-to-r from-astro-amber-500 to-orange-600 text-white text-lg md:text-xl font-bold rounded-full shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:shadow-[0_0_50px_rgba(245,158,11,0.7)] hover:scale-105 transform transition-all duration-300 flex items-center group"
          >
            {t('common.launchApp') || "Lancer la console"}
            <svg className="w-5 h-5 ml-2 md:ml-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="hero-blob-amber absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-astro-amber-500/10 rounded-full blur-3xl opacity-50"></div>
        <div className="hero-blob-cyan absolute bottom-1/4 right-1/4 w-80 h-80 md:w-[500px] md:h-[500px] bg-astro-cyan-500/10 rounded-full blur-3xl opacity-30"></div>
      </div>
    </section>
  );
};

export default Hero;
