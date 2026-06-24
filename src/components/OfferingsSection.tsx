import React, { useEffect, useRef } from 'react';
import { Key, Users, Target, Apple, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Key,
  Users,
  Target,
  Apple,
};

export const OfferingsSection: React.FC = () => {
  const { offerings } = siteContent;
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

  return (
    <section
      id="offerings"
      ref={sectionRef}
      className="py-16 md:py-32 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="font-display text-4xl md:text-6xl text-text mb-12 uppercase tracking-wide">
          {offerings.heading}
        </h2>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offerings.cards.map((card) => {
            const Icon = iconMap[card.icon];
            const isFeatured = card.featured;
            
            return (
              <div
                key={card.id}
                data-card
                className={`bg-background p-10 border border-border relative opacity-0 translate-y-8 transition-all duration-700 hover:border-primary/40 ${
                  isFeatured ? 'md:col-span-2 md:row-span-2' : 'md:col-span-2'
                }`}
              >
                {card.badge && (
                  <span className="absolute top-4 right-4 bg-primary text-white px-3 py-1 text-xs uppercase tracking-wide">
                    {card.badge}
                  </span>
                )}
                
                <Icon 
                  size={isFeatured ? 48 : 40} 
                  className="text-accent mb-4" 
                  strokeWidth={1.5} 
                />
                
                <h3 className={`font-display ${isFeatured ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl'} text-text mb-4 tracking-wide`}>
                  {card.headline}
                </h3>
                
                <p className="text-text-muted leading-relaxed mb-6">
                  {card.body}
                </p>
                
                {card.pricing && (
                  <p className="text-3xl font-bold text-primary mt-6 mb-4">
                    {card.pricing}
                  </p>
                )}
                
                <a
                  href="#pricing"
                  className="text-sm uppercase text-accent hover:text-primary transition-colors duration-200 inline-flex items-center group"
                >
                  {card.link}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
