import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND } from '../data/kavraData';
import { useStorefront } from '../context/StorefrontContext';

export const FooterSection: React.FC = () => {
  const { scrollToSection } = useStorefront();
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [joined, setJoined] = useState(false);
  const [activeInfoPanel, setActiveInfoPanel] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setJoined(true);
    setEmail('');
  };

  const infoCopy: Record<string, { title: string; body: string }> = {
    contact: {
      title: 'Atelier Appointments',
      body: `Private showroom viewings in ${BRAND.address} via ${BRAND.email}.`,
    },
    support: {
      title: 'Garment Care',
      body: 'Complimentary tailoring adjustments and courier care for every numbered piece.',
    },
    privacy: {
      title: 'Client Privacy',
      body: 'Measurements and correspondence are held exclusively for private atelier fittings.',
    },
  };

  return (
    <footer
      id="section-footer"
      data-snap-section
      className="bg-[#0F0F0F] text-[#EFEEE9] pt-28 lg:pt-40 pb-12"
    >
      <div className="kavra-container">
        {/* Top Architectural Band */}
        <div className="kavra-grid gap-y-16 pb-20 lg:pb-24">
          {/* Left: Private Dispatch Newsletter */}
          <div className="col-span-4 lg:col-span-11 space-y-8">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#B16F31]">
              Private Dispatch
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.04]">
              Private Atelier Releases.
            </h2>

            {joined ? (
              <div className="inline-flex items-center gap-3 border border-[#B16F31] px-5 py-3.5 text-xs tracking-[0.12em] uppercase text-[#EFEEE9]">
                <Check className="h-4 w-4 text-[#B16F31]" />
                <span>You are on the {BRAND.name} dispatch list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="max-w-md space-y-3 pt-2">
                <div className="flex items-center gap-3 border border-white/20 bg-[#161616] px-4 py-1.5 focus-within:border-[#EFEEE9] transition-colors">
                  <label htmlFor="kavra-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="kavra-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Enter your email address"
                    className="w-full bg-transparent py-2.5 text-sm text-[#EFEEE9] placeholder:text-[#EFEEE9]/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#EFEEE9] px-5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#0F0F0F] hover:bg-[#B16F31] hover:text-[#EFEEE9] whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>Join</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                {errorMsg && (
                  <p role="alert" className="text-xs text-[#B16F31]">
                    {errorMsg}
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Right: Structured Atelier Navigation & Studio Details */}
          <div className="col-span-4 lg:col-span-11 lg:col-start-14 flex flex-col justify-between gap-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
              <div className="space-y-4">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#EFEEE9]/45">
                  House
                </p>
                <ul className="space-y-3 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('section-collection')}
                      className="hover:text-[#B16F31] transition-colors"
                    >
                      Collection
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('section-intro')}
                      className="hover:text-[#B16F31] transition-colors"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('section-sketch')}
                      className="hover:text-[#B16F31] transition-colors"
                    >
                      The Atelier
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#EFEEE9]/45">
                  Client Care
                </p>
                <ul className="space-y-3 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveInfoPanel(activeInfoPanel === 'contact' ? null : 'contact')
                      }
                      className="hover:text-[#B16F31] transition-colors"
                    >
                      Contact
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveInfoPanel(activeInfoPanel === 'support' ? null : 'support')
                      }
                      className="hover:text-[#B16F31] transition-colors"
                    >
                      Support
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveInfoPanel(activeInfoPanel === 'privacy' ? null : 'privacy')
                      }
                      className="hover:text-[#B16F31] transition-colors"
                    >
                      Privacy
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#EFEEE9]/45">
                  Follow
                </p>
                <ul className="space-y-3 text-sm">
                  <li>
                    <a
                      href="#section-lookbook"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('section-lookbook');
                      }}
                      className="hover:text-[#B16F31] transition-colors"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('section-configurator')}
                      className="hover:text-[#B16F31] transition-colors"
                    >
                      Atelier Studio
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {activeInfoPanel && infoCopy[activeInfoPanel] && (
              <div className="border border-white/15 bg-[#161616] p-5 text-xs text-[#EFEEE9]/80">
                <p className="font-medium text-[#EFEEE9]">
                  {infoCopy[activeInfoPanel].title}
                </p>
                <p className="mt-1.5 leading-relaxed">{infoCopy[activeInfoPanel].body}</p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 text-xs text-[#EFEEE9]/55">
              <span>{BRAND.address}</span>
              <span>{BRAND.email}</span>
              <span>By Appointment · Mon to Sat</span>
            </div>
          </div>
        </div>

        {/* Sculptural Wordmark Band */}
        <div className="pt-8 lg:pt-12">
          <p
            aria-hidden="true"
            className="font-logo text-[10.8vw] lg:text-[9.6vw] font-medium leading-[0.88] tracking-[0.02em] text-[#EFEEE9] text-center select-none"
          >
            {BRAND.name}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#EFEEE9]/45">
            <span>© {new Date().getFullYear()} {BRAND.fullName}. All rights reserved.</span>
            <span>{BRAND.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
