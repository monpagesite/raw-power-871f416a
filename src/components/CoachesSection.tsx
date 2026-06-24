import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const CoachesSection: React.FC = () => {
  const { coaches } = siteContent;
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
              }, idx * 150);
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
      id="coaches"
      ref={sectionRef}
      className="py-16 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-16">
          <h2 className="font-display text-4xl md:text-6xl text-text mb-6 uppercase tracking-wide">
            {coaches.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted leading-relaxed">
            {coaches.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coaches.profiles.map((coach, idx) => (
            <div
              key={idx}
              data-card
              className="bg-surface border border-border overflow-hidden opacity-0 translate-y-8 transition-all duration-700 hover:-translate-y-1 hover:border-primary/30"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={coach.image}
                  alt={coach.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl text-text mb-1 tracking-wide">
                  {coach.name}
                </h3>
                <p className="text-primary text-sm uppercase tracking-wider mb-2">
                  {coach.title}
                </p>
                <p className="text-accent text-xs uppercase tracking-wide mb-4">
                  {coach.credentials}
                </p>
                <p className="text-text-muted text-sm leading-relaxed">
                  {coach.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
