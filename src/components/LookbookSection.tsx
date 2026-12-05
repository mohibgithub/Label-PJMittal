import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LOOKBOOK_SLIDES } from '../data/kavraData';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const LookbookSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mainFrameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sideFrameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headingRefs = useRef<(HTMLHeadingElement | null)[]>([]);

  const splitHeadingsRef = useRef<SplitText[]>([]);
  const currentIndexRef = useRef<number>(-1);

  const [activeSlide, setActiveSlide] = useState(0);

  const gotoSection = useCallback((index: number, direction: number) => {
    const slides = slideRefs.current.filter(Boolean) as HTMLDivElement[];
    const mainFrames = mainFrameRefs.current.filter(Boolean) as HTMLDivElement[];
    const sideFrames = sideFrameRefs.current.filter(Boolean) as HTMLDivElement[];
    const splitHeadings = splitHeadingsRef.current;

    if (!slides.length) return;
    const total = slides.length;
    const targetIdx = Math.max(0, Math.min(total - 1, index));
    if (targetIdx === currentIndexRef.current && currentIndexRef.current !== -1) return;

    const dFactor = direction === -1 ? -1 : 1;

    const tl = gsap.timeline({
      defaults: { duration: 0.9, ease: 'power3.out' },
      overwrite: 'auto',
    });

    if (currentIndexRef.current >= 0) {
      const prevIdx = currentIndexRef.current;
      gsap.set(slides[prevIdx], { zIndex: 0 });
      tl.to(slides[prevIdx], { autoAlpha: 0, duration: 0.45 }, 0);
    }

    gsap.set(slides[targetIdx], { autoAlpha: 1, zIndex: 1 });
    tl.fromTo(
      slides[targetIdx],
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.45 },
      0
    );

    if (mainFrames[targetIdx]) {
      tl.fromTo(
        mainFrames[targetIdx],
        {
          clipPath:
            dFactor > 0 ? 'inset(12% 0% 0% 0%)' : 'inset(0% 0% 12% 0%)',
          scale: 1.05,
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 0.95,
          ease: 'power4.out',
        },
        0
      );
    }

    if (sideFrames[targetIdx]) {
      tl.fromTo(
        sideFrames[targetIdx],
        {
          clipPath: 'inset(0% 0% 14% 0%)',
          scale: 1.06,
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 1.0,
          ease: 'power4.out',
        },
        0.08
      );
    }

    const activeSplit = splitHeadings[targetIdx];
    if (activeSplit?.chars?.length) {
      tl.fromTo(
        activeSplit.chars,
        { autoAlpha: 0, y: 18 * dFactor },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.015,
        },
        0.1
      );
    }

    currentIndexRef.current = targetIdx;
    setActiveSlide(targetIdx);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const headings = headingRefs.current.filter(Boolean) as HTMLHeadingElement[];

      splitHeadingsRef.current = headings.map(
        (heading) =>
          new SplitText(heading, {
            type: 'chars,words',
          })
      );

      gsap.set(slideRefs.current.filter(Boolean), { autoAlpha: 0 });

      if (reduced) {
        gsap.set(slideRefs.current[0], { autoAlpha: 1, zIndex: 1 });
        currentIndexRef.current = 0;
        return;
      }

      gotoSection(0, 1);

      const total = LOOKBOOK_SLIDES.length;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        pin: true,
        start: 'top top',
        end: `+=${total * 75}%`,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: {
          snapTo: 1 / (total - 1),
          directional: true,
          duration: { min: 0.25, max: 0.5 },
          delay: 0.05,
          ease: 'power2.inOut',
        },
        onUpdate: (self) => {
          const idx = Math.min(total - 1, Math.round(self.progress * (total - 1)));
          if (idx !== currentIndexRef.current) {
            const dir = idx > currentIndexRef.current ? 1 : -1;
            gotoSection(idx, dir);
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [gotoSection]);

  const handleManualStep = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(LOOKBOOK_SLIDES.length - 1, nextIndex));
    const dir = clamped >= currentIndexRef.current ? 1 : -1;
    gotoSection(clamped, dir);
  };

  return (
    <section
      id="section-lookbook"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#EFEEE9] text-[#0F0F0F]"
    >
      {LOOKBOOK_SLIDES.map((slide, idx) => {
        const companionSlide = LOOKBOOK_SLIDES[(idx + 1) % LOOKBOOK_SLIDES.length];

        return (
          <div
            key={slide.id}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            className="absolute inset-0 flex h-full w-full flex-col justify-between pt-24 pb-8 lg:pt-28 lg:pb-12 invisible"
          >
            {/* Top / Main Asymmetrical Editorial Diptych */}
            <div className="kavra-container flex-1 flex items-center">
              <div className="kavra-grid w-full items-start gap-y-6">
                {/* Primary Hero Photograph with Giant Half-Cropped Number Bottom-Left */}
                <div className="col-span-4 lg:col-span-15">
                  <div className="relative h-[48vh] sm:h-[56vh] lg:h-[63vh] w-full overflow-hidden bg-[#E5DFD3]">
                    <div
                      ref={(el) => {
                        mainFrameRefs.current[idx] = el;
                      }}
                      className="h-full w-full will-change-transform"
                    >
                      <EditorialImage
                        src={slide.image}
                        alt={slide.title}
                        loading="eager"
                        className="h-full w-full"
                        imgClassName="object-[center_18%]"
                      />
                    </div>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent"
                    />

                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute bottom-0 left-3 sm:left-5 translate-y-[16%] font-editorial text-[clamp(6rem,13.5vw,12rem)] font-bold leading-[0.88] tracking-[-0.04em] text-[#EFEEE9]/36"
                    >
                      {slide.index}
                    </span>
                  </div>
                </div>

                {/* Companion Offset Portrait on Desktop */}
                <div className="hidden lg:block lg:col-span-6 lg:col-start-19 pt-8">
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#E5DFD3]">
                    <div
                      ref={(el) => {
                        sideFrameRefs.current[idx] = el;
                      }}
                      className="h-full w-full will-change-transform"
                    >
                      <EditorialImage
                        src={companionSlide.image}
                        alt={companionSlide.title}
                        loading="eager"
                        className="h-full w-full"
                        imgClassName="object-[center_18%]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom-Anchored Title, Subtitle & Controls (Not Centered) */}
            <div className="kavra-container pt-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="space-y-1.5">
                  <h2
                    ref={(el) => {
                      headingRefs.current[idx] = el;
                    }}
                    className="section-heading font-editorial text-3xl sm:text-5xl lg:text-[52px] font-medium leading-[1.36] pb-2 tracking-[-0.025em] text-[#0F0F0F]"
                  >
                    {slide.title}
                  </h2>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#161616]/60">
                    {slide.caption}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6">
                  <div className="flex items-center gap-2">
                    {LOOKBOOK_SLIDES.map((s, dotIdx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleManualStep(dotIdx)}
                        aria-label={`View ${s.title}`}
                        className={`h-[3px] transition-all duration-300 ${
                          dotIdx === activeSlide
                            ? 'w-9 bg-[#0F0F0F]'
                            : 'w-4 bg-[#0F0F0F]/20 hover:bg-[#0F0F0F]/50'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleManualStep(activeSlide - 1)}
                      disabled={activeSlide === 0}
                      aria-label="Previous lookbook plate"
                      className="flex h-10 w-10 items-center justify-center bg-[#F1ECE6] text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-[#EFEEE9] disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleManualStep(activeSlide + 1)}
                      disabled={activeSlide === LOOKBOOK_SLIDES.length - 1}
                      aria-label="Next lookbook plate"
                      className="flex h-10 w-10 items-center justify-center bg-[#F1ECE6] text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-[#EFEEE9] disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
};
