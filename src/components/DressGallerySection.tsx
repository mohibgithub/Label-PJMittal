import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ShoppingBag, X } from 'lucide-react';
import { DRESS_GALLERY_ITEMS, DressGalleryItem, formatInr } from '../data/kavraData';
import { useStorefront } from '../context/StorefrontContext';
import { DressGalleryWall } from './ui/dress-gallery-wall';
import { EditorialImage } from './EditorialImage';

interface PopupState {
  item: DressGalleryItem;
  rect?: DOMRect;
}

const SIZES = ['XS', 'S', 'M', 'L'];

export const DressGallerySection: React.FC = () => {
  const { addToCart } = useStorefront();
  const [popupState, setPopupState] = useState<PopupState | null>(null);
  const [selectedSize, setSelectedSize] = useState('M');

  const wallWrapRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const popupCardRef = useRef<HTMLDivElement | null>(null);
  const isClosingRef = useRef(false);

  const handleSelectDress = (_idx: number, item: DressGalleryItem, rect?: DOMRect) => {
    isClosingRef.current = false;
    setSelectedSize('M');
    setPopupState({ item, rect });
  };

  const handleClose = useCallback(() => {
    if (!popupState || isClosingRef.current) return;
    isClosingRef.current = true;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      if (wallWrapRef.current) {
        gsap.set(wallWrapRef.current, { filter: 'blur(0px)', scale: 1, opacity: 1 });
      }
      setPopupState(null);
      isClosingRef.current = false;
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setPopupState(null);
        isClosingRef.current = false;
      },
    });

    if (wallWrapRef.current) {
      tl.to(
        wallWrapRef.current,
        {
          filter: 'blur(0px)',
          scale: 1,
          opacity: 1,
          duration: 0.45,
          ease: 'power3.out',
        },
        0
      );
    }

    if (popupCardRef.current) {
      tl.to(
        popupCardRef.current,
        {
          scale: 0.9,
          y: 28,
          opacity: 0,
          duration: 0.35,
          ease: 'power3.in',
        },
        0
      );
    }

    if (backdropRef.current) {
      tl.to(
        backdropRef.current,
        {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.out',
        },
        0.05
      );
    }
  }, [popupState]);

  // GSAP rise-from-card popup & background blur choreography
  useEffect(() => {
    if (!popupState) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);

    if (reduced) {
      if (wallWrapRef.current) {
        gsap.set(wallWrapRef.current, { filter: 'blur(16px)', opacity: 0.65 });
      }
      return () => window.removeEventListener('keydown', onKeyDown);
    }

    const rect = popupState.rect;
    let fromX = 0;
    let fromY = 54;
    let startScale = 0.82;

    if (rect) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const cardCenterX = rect.left + rect.width / 2;
      const cardCenterY = rect.top + rect.height / 2;
      fromX = Math.max(-vw * 0.35, Math.min(vw * 0.35, cardCenterX - vw / 2));
      fromY = Math.max(-vh * 0.3, Math.min(vh * 0.3, cardCenterY - vh / 2 + 24));
      startScale = Math.max(0.42, Math.min(0.84, rect.width / 420));
    }

    const ctx = gsap.context(() => {
      if (wallWrapRef.current) {
        gsap.to(wallWrapRef.current, {
          filter: 'blur(18px)',
          scale: 0.975,
          opacity: 0.65,
          duration: 0.58,
          ease: 'power3.out',
        });
      }

      if (backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.45, ease: 'power2.out' }
        );
      }

      if (popupCardRef.current) {
        gsap.fromTo(
          popupCardRef.current,
          {
            x: fromX,
            y: fromY,
            scale: startScale,
            opacity: 0,
            clipPath: 'inset(6% 4% 6% 4%)',
          },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.7,
            ease: 'power4.out',
          }
        );
      }
    });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      ctx.revert();
    };
  }, [popupState, handleClose]);

  const handleAddFromPopup = () => {
    if (!popupState) return;
    addToCart(
      {
        productId: popupState.item.id,
        name: popupState.item.title,
        image: popupState.item.image,
        variantLabel: popupState.item.subtitle,
        size: selectedSize,
        unitPriceInr: popupState.item.priceInr,
      },
      true
    );
    handleClose();
  };

  return (
    <section
      id="section-dress-gallery"
      data-snap-section
      aria-label="Couture Dress Photography Gallery"
      className="relative w-full bg-[#EFEEE9] py-28 lg:py-44 overflow-hidden"
    >
      <div
        ref={wallWrapRef}
        className="h-[74vh] min-h-[520px] w-full will-change-[filter,transform]"
      >
        <DressGalleryWall
          items={DRESS_GALLERY_ITEMS}
          interval={3.2}
          speed={1.08}
          paused={Boolean(popupState)}
          background="#EFEEE9"
          glow="#E6DCC8"
          haze="#F1ECE6"
          onSelect={handleSelectDress}
        />
      </div>

      {/* GSAP Lift Popup with Blurred Background */}
      {popupState && (
        <div
          ref={backdropRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#EFEEE9]/55 p-4 sm:p-8 backdrop-blur-md"
        >
          <div
            className="absolute inset-0"
            onClick={handleClose}
            aria-hidden="true"
          />

          <div
            ref={popupCardRef}
            role="dialog"
            aria-modal="true"
            aria-label={popupState.item.title}
            className="relative z-10 grid w-full max-w-3xl grid-cols-1 overflow-hidden bg-[#EFEEE9] text-[#0F0F0F] shadow-2xl md:grid-cols-12 will-change-transform"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close dress preview"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center bg-[#EFEEE9]/90 text-[#0F0F0F] transition-colors hover:bg-[#0F0F0F] hover:text-[#EFEEE9]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="md:col-span-6 bg-[#E5DFD3]">
              <EditorialImage
                src={popupState.item.image}
                alt={popupState.item.title}
                loading="eager"
                className="aspect-[3/4] h-full w-full"
                imgClassName="object-[center_18%]"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9 md:col-span-6">
              <div className="space-y-5">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#B16F31]">
                  Couture Silhouette
                </p>

                <div>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-medium leading-[1.36]">
                    {popupState.item.title}
                  </h3>
                  <p className="mt-2 text-xs tracking-[0.12em] uppercase text-[#161616]/65">
                    {popupState.item.subtitle}
                  </p>
                </div>

                <p className="tabular-nums font-editorial text-2xl font-medium">
                  {formatInr(popupState.item.priceInr)}
                </p>

                <div className="space-y-2.5 pt-2">
                  <span className="block text-[11px] tracking-[0.16em] uppercase text-[#161616]/65">
                    Size
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map((sz) => {
                      const active = sz === selectedSize;
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`min-h-[40px] min-w-[44px] px-3 text-xs font-medium transition-colors ${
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
              </div>

              <button
                type="button"
                onClick={handleAddFromPopup}
                className="mt-8 flex w-full min-h-[48px] items-center justify-center gap-2.5 bg-[#0F0F0F] px-6 py-3.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#EFEEE9] transition-colors hover:bg-[#B16F31]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Add Dress to Bag</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
