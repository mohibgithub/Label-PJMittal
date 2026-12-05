import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { IMAGES } from '../data/kavraData';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const BrandIntroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const mainImageRef = useRef<HTMLDivElement | null>(null);
  const insetImageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !headlineRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const split = new SplitText(headlineRef.current!, {
        type: 'words,chars',
      });

      gsap.set(split.chars, { color: 'rgba(15, 15, 15, 0.16)' });

      // Pin section while user scrolls and fill text smoothly character by character
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          start: 'top top',
          end: '+=135%',
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });

      tl.to(split.chars, {
        color: '#0F0F0F',
        stagger: 0.03,
        ease: 'none',
      });

      // Image reveal + subtle depth scrub
      gsap.fromTo(
        mainImageRef.current,
        { clipPath: 'inset(14% 0% 14% 0%)', scale: 1.06 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        insetImageRef.current,
        { clipPath: 'inset(0% 18% 0% 0%)', scale: 1.08 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 1.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const marqueeItems = [
    'Sculptural Tailoring',
    'Natural Fibers',
    'Architectural Proportion',
    'Quiet Permanence',
    'Mulberry Silk & Raw Flax',
  ];

  return (
    <section
      id="section-intro"
      ref={sectionRef}
      className="bg-[#EFEEE9] text-[#0F0F0F] min-h-screen flex flex-col justify-between pt-24 pb-8 lg:pt-28 lg:pb-10 overflow-hidden"
    >
      <div className="kavra-container flex-1 flex items-center">
        <div className="kavra-grid w-full items-center gap-y-12">
          {/* Asymmetrical Portrait Column */}
          <div
            ref={mainImageRef}
            className="order-2 lg:order-1 col-span-4 lg:col-span-7 will-change-transform"
          >
            <EditorialImage
              src={IMAGES.introPortrait}
              alt="Draped raw cream mulberry silk tunic portrait"
              className="aspect-[3/4] w-full max-h-[62vh]"
            />
            <div className="mt-3 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#161616]/55">
              <span>Draped Mulberry Silk</span>
              <span>Atelier Study</span>
            </div>
          </div>

          {/* Pinned Scroll-Fill Poppins Statement */}
          <div className="order-1 lg:order-2 col-span-4 lg:col-span-15 lg:col-start-10 flex flex-col justify-between">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B16F31] mb-8">
              House Manifesto
            </p>

            <h2
              ref={headlineRef}
              className="font-editorial text-[clamp(2.1rem,4.3vw,4.25rem)] font-medium leading-[1.06] tracking-[-0.025em]"
            >
              Fashion is not simply
              <br />
              what you wear.
              <br />
              It is how you express
              <br />
              who you are.
            </h2>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-12 items-end gap-8 pt-6 max-w-3xl">
              <div className="sm:col-span-6 space-y-2">
                <p className="text-sm leading-relaxed text-[#161616]/75">
                  Cut around posture and proportion. Small-batch garments shaped by{' '}
                  <span className="text-[#0F0F0F] font-medium">Label PJMittal</span>.
                </p>
              </div>
              <div ref={insetImageRef} className="sm:col-span-6 will-change-transform">
                <EditorialImage
                  src={IMAGES.atelierTextiles}
                  alt="Raw mulberry silk, Belgian linen, and merino wool swatch showcase"
                  className="aspect-[16/9] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Editorial Marquee */}
      <div className="mt-10 bg-[#F1ECE6] py-5 overflow-hidden">
        <div className="animate-kavra-marquee items-center">
          {[...marqueeItems, ...marqueeItems].map((phrase, index) => (
            <div key={index} className="flex items-center shrink-0">
              <span className="font-editorial text-xl sm:text-2xl font-medium tracking-tight text-[#0F0F0F] px-8 sm:px-12">
                {phrase}
              </span>
              <span className="text-xs text-[#B16F31]" aria-hidden="true">
                /
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
