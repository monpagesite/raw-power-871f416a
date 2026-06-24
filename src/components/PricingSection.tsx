import React, { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const PricingSection: React.FC = () => {
  const { pricing } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('[data-card]');
            cards.forEach((card, idx) => {
              setTimeout(() => {
                card.classList.add('revealed');
              }, idx * 100);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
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
      id="pricing"
      ref={sectionRef}
      className="py-16 md:py-32 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-16">
          <h2 className="font-display text-4xl md:text-6xl text-text mb-6 uppercase tracking-wide">
            {pricing.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted leading-relaxed">
            {pricing.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {pricing.tiers.map((tier, idx) => (
            <div
              key={idx}
              data-card
              className={`bg-background p-8 border ${
                tier.featured ? 'border-primary/60 ring-2 ring-primary/20' : 'border-border'
              } relative opacity-0 translate-y-8 transition-all duration-700 hover:-translate-y-1 ${
                tier.featured ? 'md:-mt-4 md:mb-4 md:py-12' : ''
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 text-xs uppercase tracking-wide">
                  Most Popular
                </span>
              )}

              <div className="mb-8">
                <h3 className="font-display text-2xl md:text-3xl text-text mb-2 tracking-wide uppercase">
                  {tier.name}
                </h3>
                <p className="text-text-muted text-sm mb-4">
                  {tier.description}
                </p>
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-text">{tier.price}</span>
                  <span className="text-text-muted ml-2">/{tier.period.split(' ')[1]}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIdx) => (
                  <li key={featureIdx} className="flex items-start text-text-muted">
                    <Check size={20} className="text-primary mr-3 mt-0.5 flex-shrink-0" strokeWidth={2} />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className={`w-full py-3 text-sm font-medium uppercase tracking-wider rounded-sm transition-all duration-200 ${
                  tier.featured
                    ? 'bg-primary text-white hover:scale-105 hover:brightness-110'
                    : 'bg-surface border border-border text-text hover:border-primary/40'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-text-muted text-sm max-w-2xl mx-auto">
          {pricing.note}
        </p>
      </div>
    </section>
  );
};
