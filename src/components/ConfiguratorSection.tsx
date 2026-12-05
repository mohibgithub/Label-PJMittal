import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import {
  CONFIGURATOR_BASE_PRICE,
  CONFIGURATOR_CUTS,
  CONFIGURATOR_SILHOUETTES,
  CONFIGURATOR_SIZES,
  IMAGES,
  formatInr,
} from '../data/kavraData';
import { useStorefront } from '../context/StorefrontContext';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

export const ConfiguratorSection: React.FC = () => {
  const { addToCart } = useStorefront();
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [selectedCutId, setSelectedCutId] = useState(CONFIGURATOR_CUTS[0].id);
  const [selectedSize, setSelectedSize] = useState('M');

  // Bespoke Couture Proportion Sliders
  const [hemOffsetCm, setHemOffsetCm] = useState(0); // -4 to +12 cm
  const [structureLevel, setStructureLevel] = useState(70); // 10 to 100 %

  const sectionRef = useRef<HTMLElement | null>(null);
  const previewFrameRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef<number | null>(null);

  const totalEditions = CONFIGURATOR_SILHOUETTES.length;
  const edition = CONFIGURATOR_SILHOUETTES[activeSlideIdx] || CONFIGURATOR_SILHOUETTES[0];
  const cut =
    CONFIGURATOR_CUTS.find((c) => c.id === selectedCutId) || CONFIGURATOR_CUTS[0];

  const hemAdjustmentFee = hemOffsetCm > 4 ? 1500 : 0;
  const computedPrice =
    CONFIGURATOR_BASE_PRICE + edition.priceDelta + cut.priceDelta + hemAdjustmentFee;

  const selectEditionByIndex = (nextIdx: number) => {
    const wrapped = (nextIdx + totalEditions) % totalEditions;
    setSlideDirection(nextIdx >= activeSlideIdx ? 1 : -1);
    setActiveSlideIdx(wrapped);
  };

  // GSAP entrance curtain reveal on scroll
  useEffect(() => {
    if (!sectionRef.current || !previewFrameRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        previewFrameRef.current,
        { clipPath: 'inset(12% 0% 12% 0%)', scale: 1.06 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 1.15,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // GSAP directional wipe transition when sliding between silhouettes
  useEffect(() => {
    if (!previewFrameRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.fromTo(
      previewFrameRef.current,
      {
        clipPath:
          slideDirection >= 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
        scale: 1.05,
      },
      { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.75, ease: 'power3.out' }
    );
  }, [activeSlideIdx, slideDirection]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(deltaX) > 40) {
      selectEditionByIndex(deltaX < 0 ? activeSlideIdx + 1 : activeSlideIdx - 1);
    }
  };

  const hemLabel =
    hemOffsetCm === 0
      ? 'Standard Atelier Length'
      : hemOffsetCm < 0
      ? `${hemOffsetCm} cm Cropped`
      : `+${hemOffsetCm} cm Elongated`;

  const structureLabel =
    structureLevel <= 35
      ? `${structureLevel}% Soft Fluid`
      : structureLevel <= 70
      ? `${structureLevel}% Balanced Hold`
      : `${structureLevel}% Sculpted Canvas`;

  const handleAddConfigured = () => {
    addToCart(
      {
        productId: `atelier-custom-${edition.id}`,
        name: `${edition.garmentLabel} · Atelier`,
        image: edition.image || IMAGES.blazerObsidian,
        variantLabel: `${edition.label} · ${cut.label} · ${hemLabel} · ${structureLabel}`,
        size: selectedSize,
        unitPriceInr: computedPrice,
      },
      true
    );
  };

  return (
    <section
      id="section-configurator"
      data-snap-section
      ref={sectionRef}
      className="bg-[#EFEEE9] text-[#0F0F0F] py-28 lg:py-44"
    >
      <div className="kavra-container">
        <div className="kavra-grid items-start gap-y-14">
          {/* Left: Interactive Swipeable Garment Slider & Thumbnail Strip */}
          <div className="col-span-4 lg:col-span-11 space-y-4">
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              className="relative aspect-[3/4] w-full overflow-hidden bg-[#E5DFD3] select-none cursor-grab active:cursor-grabbing"
            >
              <div ref={previewFrameRef} className="h-full w-full will-change-transform">
                <EditorialImage
                  src={edition.image || IMAGES.blazerObsidian}
                  alt={`${edition.garmentLabel} in ${edition.label}`}
                  loading="eager"
                  className="h-full w-full"
                  imgClassName="object-[center_18%]"
                />
              </div>

              {/* Clean Bottom Overlay Strip & Slider Controls */}
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 bg-[#0F0F0F]/82 px-4 py-3 text-xs text-[#EFEEE9]">
                <div className="min-w-0">
                  <p className="truncate font-medium">{edition.fabricDefault}</p>
                  <p className="text-[11px] text-[#EFEEE9]/70 tabular-nums">
                    {hemLabel} · Size {selectedSize}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => selectEditionByIndex(activeSlideIdx - 1)}
                    aria-label="Previous garment silhouette"
                    className="flex h-9 w-9 items-center justify-center bg-[#161616] text-[#EFEEE9] transition-colors hover:bg-[#B16F31]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => selectEditionByIndex(activeSlideIdx + 1)}
                    aria-label="Next garment silhouette"
                    className="flex h-9 w-9 items-center justify-center bg-[#161616] text-[#EFEEE9] transition-colors hover:bg-[#B16F31]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* 6-Slide Interactive Thumbnail Filmstrip */}
            <div className="grid grid-cols-6 gap-2.5">
              {CONFIGURATOR_SILHOUETTES.map((item, idx) => {
                const isActive = idx === activeSlideIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectEditionByIndex(idx)}
                    aria-label={`Select ${item.garmentLabel} in ${item.label}`}
                    className="group flex flex-col gap-1.5 text-left"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#E5DFD3]">
                      <EditorialImage
                        src={item.image || IMAGES.blazerObsidian}
                        alt={item.label}
                        className="h-full w-full"
                        imgClassName={`object-[center_18%] transition-all duration-300 ${
                          isActive
                            ? 'opacity-100 scale-100'
                            : 'opacity-55 group-hover:opacity-90 group-hover:scale-105'
                        }`}
                      />
                    </div>
                    <span
                      className={`h-[2px] w-full transition-colors ${
                        isActive ? 'bg-[#B16F31]' : 'bg-transparent group-hover:bg-[#0F0F0F]/20'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Couture Proportion Studio & Sliders */}
          <div className="col-span-4 lg:col-span-10 lg:col-start-14 flex flex-col justify-center space-y-9">
            <div className="space-y-4">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B16F31]">
                Bespoke Commission
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium leading-[1.04]">
                Atelier Silhouette Studio
              </h2>
              <div className="flex items-baseline justify-between pt-4 border-b border-[#0F0F0F]/12 pb-5">
                <span className="text-sm text-[#161616]/75">{edition.garmentLabel}</span>
                <span className="tabular-nums font-editorial text-3xl font-medium">
                  {formatInr(computedPrice)}
                </span>
              </div>
            </div>

            {/* Cloth & Tone */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#161616]/65">
                <span>Cloth & Tone</span>
                <span className="text-[#0F0F0F]">{edition.label}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {CONFIGURATOR_SILHOUETTES.map((item, idx) => {
                  const active = idx === activeSlideIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectEditionByIndex(idx)}
                      className={`inline-flex min-h-[42px] items-center gap-2.5 px-3.5 py-2 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#0F0F0F] text-[#EFEEE9]'
                          : 'bg-[#F1ECE6] text-[#0F0F0F] hover:bg-[#0F0F0F]/10'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0"
                        style={{ backgroundColor: item.hex }}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tailoring Proportion Range Sliders */}
            <div className="space-y-6 bg-[#F1ECE6] p-5 sm:p-6">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px] tracking-[0.15em] uppercase">
                  <label htmlFor="slider-hem-length" className="text-[#161616]/70">
                    Hem Fall & Length
                  </label>
                  <span className="tabular-nums font-medium text-[#0F0F0F]">{hemLabel}</span>
                </div>
                <input
                  id="slider-hem-length"
                  type="range"
                  min={-4}
                  max={12}
                  step={2}
                  value={hemOffsetCm}
                  onChange={(e) => setHemOffsetCm(Number(e.target.value))}
                  className="w-full h-1 appearance-none bg-[#0F0F0F]/20 accent-[#0F0F0F] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] tracking-[0.12em] uppercase text-[#161616]/45">
                  <span>Cropped</span>
                  <span>Standard</span>
                  <span>Elongated</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px] tracking-[0.15em] uppercase">
                  <label htmlFor="slider-structure" className="text-[#161616]/70">
                    Canvas & Shoulder Hold
                  </label>
                  <span className="tabular-nums font-medium text-[#0F0F0F]">{structureLabel}</span>
                </div>
                <input
                  id="slider-structure"
                  type="range"
                  min={10}
                  max={100}
                  step={10}
                  value={structureLevel}
                  onChange={(e) => setStructureLevel(Number(e.target.value))}
                  className="w-full h-1 appearance-none bg-[#0F0F0F]/20 accent-[#B16F31] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] tracking-[0.12em] uppercase text-[#161616]/45">
                  <span>Fluid Unfused</span>
                  <span>Balanced</span>
                  <span>Sculpted</span>
                </div>
              </div>
            </div>

            {/* Silhouette Cut */}
            <div className="space-y-3">
              <span className="block text-[11px] tracking-[0.16em] uppercase text-[#161616]/65">
                Silhouette Cut
              </span>
              <div className="divide-y divide-[#0F0F0F]/10">
                {CONFIGURATOR_CUTS.map((item) => {
                  const active = item.id === selectedCutId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedCutId(item.id)}
                      className={`flex w-full items-center justify-between py-3.5 text-left transition-colors ${
                        active
                          ? 'text-[#0F0F0F] font-medium'
                          : 'text-[#161616]/60 hover:text-[#0F0F0F]'
                      }`}
                    >
                      <span className="text-sm">{item.label}</span>
                      <span className="tabular-nums text-xs">
                        {item.priceDelta === 0 ? 'Signature' : `+${formatInr(item.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size */}
            <div className="space-y-3">
              <span className="block text-[11px] tracking-[0.16em] uppercase text-[#161616]/65">
                Size
              </span>
              <div className="flex flex-wrap gap-2">
                {CONFIGURATOR_SIZES.map((sz) => {
                  const active = sz === selectedSize;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`min-h-[42px] min-w-[48px] px-3 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#0F0F0F] text-[#EFEEE9]'
                          : 'bg-[#F1ECE6] text-[#0F0F0F] hover:bg-[#0F0F0F]/10'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddConfigured}
              className="flex w-full min-h-[52px] items-center justify-center gap-3 bg-[#0F0F0F] px-6 py-4 text-[11px] font-medium tracking-[0.18em] uppercase text-[#EFEEE9] transition-colors hover:bg-[#B16F31]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Commission Piece · {formatInr(computedPrice)}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
