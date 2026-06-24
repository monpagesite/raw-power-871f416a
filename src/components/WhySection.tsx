import React, { useEffect, useRef } from 'react';
import { Dumbbell, Award, TrendingUp, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Dumbbell,
  Award,
  TrendingUp,
};

export const WhySection: React.FC = () => {
  const { why } = siteContent;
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why"
      ref={sectionRef}
      className="py-16 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="font-display text-4xl md:text-5xl text-center text-text mb-16 uppercase tracking-wide">
          {why.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {why.cards.map((card, idx) => {
            const Icon = iconMap[card.icon];
            return (
              <div
                key={idx}
                data-card
                className="bg-surface p-8 border border-border text-center opacity-0 translate-y-8 transition-all duration-700 hover:-translate-y-1 hover:border-primary/30"
              >
                <Icon size={40} className="text-primary mx-auto mb-6" strokeWidth={1.5} />
                <h3 className="font-display text-2xl md:text-3xl text-text mb-4 tracking-wide">
                  {card.headline}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {card.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
