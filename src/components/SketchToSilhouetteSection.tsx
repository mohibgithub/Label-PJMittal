import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SKETCH_TO_SILHOUETTE_STAGES } from '../data/kavraData';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

export const SketchToSilhouetteSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const insetRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const totalStages = SKETCH_TO_SILHOUETTE_STAGES.length;

  useEffect(() => {
    if (!sectionRef.current) return;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        pin: true,
        start: 'top top',
        end: `+=${totalStages * 65}%`,
        scrub: 0.45,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: {
          snapTo: 1 / (totalStages - 1),
          directional: true,
          duration: { min: 0.3, max: 0.6 },
          delay: 0.05,
          ease: 'power2.inOut',
        },
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          const idx = Math.min(
            totalStages - 1,
            Math.floor(self.progress * totalStages)
          );
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });
    });

    return () => mm.revert();
  }, [totalStages]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    if (imageWrapRef.current) {
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.06 },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.85, ease: 'power3.out' }
      );
    }
    if (insetRef.current) {
      gsap.fromTo(
        insetRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, delay: 0.12, ease: 'power3.out' }
      );
    }
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );
    }
  }, [activeIndex]);

  const currentStage = SKETCH_TO_SILHOUETTE_STAGES[activeIndex];
  const nextStage = SKETCH_TO_SILHOUETTE_STAGES[(activeIndex + 1) % totalStages];

  const handleStep = (next: number) => {
    setActiveIndex(Math.max(0, Math.min(totalStages - 1, next)));
  };

  const visualProgress = Math.max(
    ((activeIndex + 1) / totalStages) * 100,
    scrollProgress * 100
  );

  return (
    <section
      id="section-sketch"
      ref={sectionRef}
      className="relative min-h-screen lg:h-screen w-full overflow-hidden bg-[#F1ECE6] text-[#0F0F0F]"
    >
      <div className="kavra-container flex h-full flex-col justify-between pt-24 pb-10 lg:py-24">
        {/* Top Editorial Masthead */}
        <div className="kavra-grid items-end gap-y-4 border-b border-[#0F0F0F]/12 pb-6">
          <div className="col-span-4 lg:col-span-14">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#B16F31] mb-2">
              Atelier Craft
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-[54px] font-medium leading-[1.02]">
              From Sketch to Silhouette
            </h2>
          </div>

          <div className="col-span-4 lg:col-span-8 lg:col-start-17 flex items-center lg:justify-end gap-3">
            <div className="hidden sm:block h-[1px] w-28 bg-[#0F0F0F]/15 overflow-hidden">
              <div
                className="h-full bg-[#B16F31] transition-all duration-300"
                style={{ width: `${visualProgress}%` }}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStep(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous craft stage"
                className="flex h-10 w-10 items-center justify-center bg-[#EFEEE9] text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-[#EFEEE9] disabled:opacity-30 disabled:pointer-events-none"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(activeIndex + 1)}
                disabled={activeIndex === totalStages - 1}
                aria-label="Next craft stage"
                className="flex h-10 w-10 items-center justify-center bg-[#EFEEE9] text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-[#EFEEE9] disabled:opacity-30 disabled:pointer-events-none"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Center-Focused Asymmetrical Monograph Layout */}
        <div className="kavra-grid my-auto items-center gap-y-10 py-6">
          {/* Left: Layered Editorial Visual Stage */}
          <div className="col-span-4 lg:col-span-13 relative">
            <div className="relative h-[44vh] sm:h-[52vh] lg:h-[62vh] w-full overflow-hidden bg-[#E5DFD3]">
              <div ref={imageWrapRef} className="h-full w-full will-change-transform">
                <EditorialImage
                  src={currentStage.image}
                  alt={`${currentStage.title} · ${currentStage.subtitle}`}
                  className="h-full w-full"
                />
              </div>
              <div className="absolute left-5 bottom-5 bg-[#0F0F0F]/82 px-4 py-2 text-[11px] tracking-[0.16em] uppercase text-[#EFEEE9]">
                {currentStage.detailNote}
              </div>
            </div>

            {/* Subtle Floating Secondary Atelier Inset */}
            <div
              ref={insetRef}
              className="hidden sm:block absolute -right-4 -bottom-5 lg:right-6 lg:-bottom-6 w-36 lg:w-44 bg-[#EFEEE9] p-2 shadow-xl will-change-transform"
            >
              <EditorialImage
                src={nextStage.image}
                alt={nextStage.title}
                className="aspect-[4/3] w-full"
              />
              <span className="mt-1.5 block text-[10px] tracking-[0.14em] uppercase text-[#161616]/70 truncate">
                {nextStage.detailNote}
              </span>
            </div>
          </div>

          {/* Right: Editorial Chapter Copy & Clean Stage Selector */}
          <div className="col-span-4 lg:col-span-9 lg:col-start-16 flex flex-col justify-between gap-10">
            <div ref={contentRef} className="space-y-5">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B16F31]">
                {currentStage.subtitle}
              </p>

              <h3 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] font-medium leading-[1.04] tracking-[-0.02em] text-[#0F0F0F]">
                {currentStage.title}
              </h3>

              <div className="h-[1px] w-12 bg-[#0F0F0F]/25" aria-hidden="true" />

              <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#161616]/78">
                {currentStage.description}
              </p>
            </div>

            {/* Interactive Stage Selector Bar */}
            <div className="pt-4">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {SKETCH_TO_SILHOUETTE_STAGES.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className="group flex flex-col items-start gap-2 text-left pt-1"
                    >
                      <span
                        className={`h-[2px] w-full transition-colors duration-300 ${
                          isActive
                            ? 'bg-[#B16F31]'
                            : 'bg-[#0F0F0F]/15 group-hover:bg-[#0F0F0F]/45'
                        }`}
                      />
                      <span
                        className={`text-[11px] leading-snug transition-colors ${
                          isActive
                            ? 'text-[#0F0F0F] font-medium'
                            : 'text-[#161616]/55 group-hover:text-[#0F0F0F]'
                        }`}
                      >
                        {stage.detailNote}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
