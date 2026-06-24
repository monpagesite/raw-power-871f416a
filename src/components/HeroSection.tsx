import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const { hero } = siteContent;
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = contentRef.current?.querySelectorAll('[data-reveal]');
    if (elements) {
      elements.forEach((el, idx) => {
        setTimeout(() => {
          el.classList.add('revealed');
        }, idx * 150);
      });
    }
  }, []);

  const scrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-background overflow-hidden"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.02' /%3E%3C/svg%3E")`,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-0 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div ref={contentRef} className="space-y-8">
            <span
              data-reveal
              className="inline-block border border-primary/40 px-4 py-1.5 text-xs uppercase tracking-widest text-primary rounded-sm opacity-0 translate-y-8 transition-all duration-700"
            >
              {hero.badge}
            </span>

            <h1
              data-reveal
              className="font-display text-6xl md:text-7xl lg:text-8xl text-text leading-none tracking-tight opacity-0 translate-y-8 transition-all duration-700"
            >
              {hero.headline.line1}
              <br />
              {hero.headline.line2}
            </h1>

            <p
              data-reveal
              className="text-lg md:text-xl text-text-muted max-w-xl leading-relaxed opacity-0 translate-y-8 transition-all duration-700"
            >
              {hero.subtext}
            </p>

            <button
              data-reveal
              onClick={scrollToContact}
              className="bg-primary text-white px-10 py-4 text-sm font-medium uppercase tracking-wider rounded-sm hover:scale-105 hover:brightness-110 transition-all duration-200 opacity-0 translate-y-8"
            >
              {hero.cta}
            </button>
          </div>

          {/* Right Image */}
          <div className="relative h-[500px] lg:h-[600px]">
            <div className="absolute inset-0 rounded-none border border-border overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,107,53,0.15), transparent)',
                  zIndex: 1,
                }}
              />
              <img
                src={hero.image}
                alt={hero.imageAlt}
                className="w-full h-full object-cover"
                style={{ filter: 'grayscale(20%)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
