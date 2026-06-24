import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
  const { contact } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    startDate: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('[data-reveal]');
            elements.forEach((el, idx) => {
              setTimeout(() => {
                el.classList.add('revealed');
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would submit to a backend
    console.log('Form submitted:', formData);
    alert('Thanks for your interest! We\'ll be in touch soon.');
    setFormData({ name: '', email: '', phone: '', startDate: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-16 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-16" data-reveal>
          <h2 className="font-display text-4xl md:text-6xl text-text mb-6 uppercase tracking-wide opacity-0 translate-y-8 transition-all duration-700">
            {contact.heading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted leading-relaxed opacity-0 translate-y-8 transition-all duration-700">
            {contact.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Contact Info & Map */}
          <div className="space-y-8">
            <div data-reveal className="bg-surface p-8 border border-border opacity-0 translate-y-8 transition-all duration-700">
              <h3 className="font-display text-2xl text-text mb-6 uppercase tracking-wide">
                Visit Us
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="text-primary mr-4 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="text-text font-medium mb-1">Location</p>
                    <p className="text-text-muted text-sm">{contact.info.address}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="text-primary mr-4 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="text-text font-medium mb-1">Phone</p>
                    <a href={`tel:${contact.info.phone}`} className="text-text-muted text-sm hover:text-primary transition-colors">
                      {contact.info.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="text-primary mr-4 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="text-text font-medium mb-1">Email</p>
                    <a href={`mailto:${contact.info.email}`} className="text-text-muted text-sm hover:text-primary transition-colors">
                      {contact.info.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="text-primary mr-4 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="text-text font-medium mb-2">Hours</p>
                    <div className="space-y-1">
                      {contact.hours.map((hour, idx) => (
                        <div key={idx} className="flex justify-between text-text-muted text-sm">
                          <span>{hour.day}</span>
                          <span className="ml-4">{hour.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full bg-accent text-white px-6 py-3 text-sm font-medium uppercase tracking-wider rounded-sm hover:scale-105 hover:brightness-110 transition-all duration-200 flex items-center justify-center"
              >
                <MessageCircle size={18} className="mr-2" />
                Message on WhatsApp
              </a>
            </div>

            {/* Map Embed */}
            <div data-reveal className="aspect-video bg-surface border border-border opacity-0 translate-y-8 transition-all duration-700">
              <iframe
                src={contact.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Raw Power Location"
              />
            </div>
          </div>

          {/* Right - Free Week Form */}
          <div data-reveal className="bg-surface p-8 md:p-10 border border-border opacity-0 translate-y-8 transition-all duration-700">
            <h3 className="font-display text-3xl md:text-4xl text-text mb-4 uppercase tracking-wide">
              Start Your Free Week
            </h3>
            <p className="text-text-muted mb-8">
              Fill out the form below and we'll get you started. No credit card required.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm text-text-muted uppercase tracking-wider mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-text-muted uppercase tracking-wider mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm text-text-muted uppercase tracking-wider mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="startDate" className="block text-sm text-text-muted uppercase tracking-wider mb-2">
                  Preferred Start Date
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full bg-background border border-border px-4 py-3 text-text focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white px-8 py-4 text-sm font-medium uppercase tracking-wider rounded-sm hover:scale-105 hover:brightness-110 transition-all duration-200"
              >
                {contact.cta}
              </button>

              <p className="text-xs text-text-muted text-center">
                By submitting, you agree to receive communications from Raw Power.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
