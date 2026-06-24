import React from 'react';
import { Instagram, Facebook, Youtube, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Instagram,
  Facebook,
  Youtube,
};

export const Footer: React.FC = () => {
  const { footer } = siteContent;

  return (
    <footer className="bg-surface border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl text-text mb-2 uppercase tracking-wider">
              Raw <span className="text-primary">Power</span>
            </h3>
            <p className="text-text-muted text-sm">
              {footer.tagline}
            </p>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-text text-sm uppercase tracking-wider mb-4">
              Follow Us
            </h4>
            <div className="flex space-x-4">
              {footer.social.map((item) => {
                const Icon = iconMap[item.icon];
                return (
                  <a
                    key={item.platform}
                    href={item.url}
                    aria-label={item.platform}
                    className="text-text-muted hover:text-primary transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-text text-sm uppercase tracking-wider mb-4">
              Legal
            </h4>
            <ul className="space-y-2">
              {footer.legal.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.url}
                    className="text-text-muted text-sm hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-text-muted text-sm text-center">
            {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
