import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ArrowDownRight } from 'lucide-react';
import { BRAND, IMAGES } from '../data/kavraData';
import { useStorefront } from '../context/StorefrontContext';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const HeroSection: React.FC = () => {
  const { scrollToSection } = useStorefront();
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const insetRef = useRef<HTMLButtonElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduced) return;

      const split = titleRef.current
        ? new SplitText(titleRef.current, { type: 'chars,lines', linesClass: 'clip-text' })
        : null;

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        bgLayerRef.current,
        { clipPath: 'inset(6% 3% 6% 3%)', scale: 1.09 },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.45 }
      );

      if (split?.chars?.length) {
        tl.fromTo(
          split.chars,
          { yPercent: 115, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.9, stagger: 0.018, ease: 'power3.out' },
          '-=0.95'
        );
      }

      tl.fromTo(
        subRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.55'
      ).fromTo(
        insetRef.current,
        { clipPath: 'inset(100% 0% 0% 0%)', y: 26 },
        { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.0 },
        '-=0.75'
      );

      gsap.to(bgLayerRef.current, {
        yPercent: 12,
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
    <section
      id="section-hero"
      data-snap-section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#0F0F0F] text-[#EFEEE9]"
    >
      <div ref={bgLayerRef} className="absolute inset-0 will-change-transform">
        <video
          src="/videos/hero-couture.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Label PJMittal couture designer crafting dress in atelier"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/28 to-black/38"
        />
      </div>

      <div className="kavra-container relative z-10 flex min-h-screen flex-col justify-between pt-[104px] pb-10 lg:pb-14">
        <div className="kavra-grid items-center">
          <div className="col-span-4 lg:col-span-8">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#EFEEE9]/75">
              Couture & Sculpted Form
            </p>
          </div>
          <div className="hidden lg:block lg:col-span-8 lg:col-start-17 text-right">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#EFEEE9]/75">
              {BRAND.city}
            </p>
          </div>
        </div>

        <div className="kavra-grid items-end gap-y-10">
          <div className="col-span-4 lg:col-span-15">
            <h1
              ref={titleRef}
              className="font-editorial text-[clamp(2.75rem,7.4vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[#EFEEE9]"
            >
              Sculpted Silence.
              <br />
              Cut to Move.
            </h1>

            <div ref={subRef} className="mt-8 flex flex-col sm:flex-row sm:items-center gap-6 lg:gap-10">
              <p className="max-w-xs text-xs sm:text-sm leading-relaxed text-[#EFEEE9]/80">
                Architectural tailoring in merino wool, Belgian flax, and mulberry silk.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('section-collection')}
                  className="inline-flex min-h-[46px] items-center gap-3 bg-[#EFEEE9] px-7 py-3 text-[11px] font-medium tracking-[0.16em] uppercase text-[#0F0F0F] whitespace-nowrap shrink-0 transition-colors hover:bg-[#B16F31] hover:text-[#EFEEE9]"
                >
                  <span>Explore Archive</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('section-dress-gallery')}
                  className="inline-flex min-h-[46px] items-center border border-[#EFEEE9]/45 px-6 py-3 text-[11px] font-medium tracking-[0.16em] uppercase text-[#EFEEE9] whitespace-nowrap shrink-0 transition-colors hover:border-[#EFEEE9] hover:bg-white/10"
                >
                  Couture Dresses
                </button>
              </div>
            </div>
          </div>

          <button
            ref={insetRef}
            type="button"
            onClick={() => scrollToSection('section-lookbook')}
            aria-label="View Autumn Winter Lookbook"
            className="hidden lg:block lg:col-span-5 lg:col-start-20 self-end text-left group"
          >
            <div className="bg-[#0F0F0F]/65 p-2.5 backdrop-blur-md transition-colors group-hover:bg-[#0F0F0F]/85">
              <EditorialImage
                src={IMAGES.lookbookColonnade}
                alt="Autumn Winter Colonnade Lookbook preview"
                loading="eager"
                className="aspect-[4/3] w-full"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              <div className="mt-2.5 flex items-center justify-between text-[10px] tracking-[0.16em] uppercase text-[#EFEEE9]/80">
                <span>Campaign Film</span>
                <span className="text-[#B16F31]">View Lookbook</span>
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
