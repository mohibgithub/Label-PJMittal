import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { X, Plus, Minus, ArrowUpRight, Heart, Check } from 'lucide-react';
import { BRAND, IMAGES, PRODUCTS, formatInr } from '../data/kavraData';
import { useStorefront } from '../context/StorefrontContext';
import { EditorialImage } from './EditorialImage';

const NAV_LINKS = [
  { label: 'Editorial Hero', target: 'section-hero' },
  { label: 'House Manifesto', target: 'section-intro' },
  { label: 'Architectural Wardrobe', target: 'section-collection' },
  { label: 'Campaign Monologue', target: 'section-lookbook' },
  { label: 'Couture Dress Archive', target: 'section-dress-gallery' },
  { label: 'From Sketch to Silhouette', target: 'section-sketch' },
  { label: 'Atelier Silhouette Studio', target: 'section-configurator' },
  { label: 'Private Dispatch', target: 'section-footer' },
];

export const NavigationDrawer: React.FC = () => {
  const { isMenuOpen, closeMenu, scrollToSection } = useStorefront();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const [hoveredPreview, setHoveredPreview] = useState<string>(IMAGES.heroCampaign);

  useEffect(() => {
    if (!isMenuOpen || !overlayRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(overlayRef.current, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        { opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.65, ease: 'power4.out' }
      );
      gsap.fromTo(
        itemsRef.current.filter(Boolean),
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.045, delay: 0.15, ease: 'power3.out' }
      );
    });
    return () => ctx.revert();
  }, [isMenuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) closeMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMenuOpen, closeMenu]);

  if (!isMenuOpen) return null;

  const previewMap = [
    IMAGES.heroCampaign,
    IMAGES.introPortrait,
    IMAGES.blazerObsidian,
    IMAGES.lookbookColonnade,
    IMAGES.dressObsidianDrape,
    IMAGES.atelierSketch,
    IMAGES.blazerTravertine,
    IMAGES.silkDress,
  ];

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Atelier Navigation"
      className="fixed inset-0 z-50 flex flex-col bg-[#0F0F0F] text-[#EFEEE9]"
    >
      <div className="kavra-container flex h-[72px] items-center justify-between border-b border-white/10">
        <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#EFEEE9]/65">
          Atelier Directory
        </span>
        <span className="font-logo text-xl sm:text-2xl font-medium tracking-[0.06em]">
          {BRAND.name}
        </span>
        <button
          type="button"
          onClick={closeMenu}
          aria-label="Close navigation menu"
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#EFEEE9] hover:text-[#B16F31] transition-colors"
        >
          <span>Close</span>
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="kavra-container flex-1 overflow-y-auto py-8 lg:py-12">
        <div className="kavra-grid h-full items-center gap-y-8">
          <nav className="col-span-4 lg:col-span-14 flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((item, idx) => (
              <button
                key={item.target}
                ref={(el) => {
                  itemsRef.current[idx] = el;
                }}
                type="button"
                onMouseEnter={() => setHoveredPreview(previewMap[idx] || IMAGES.heroCampaign)}
                onFocus={() => setHoveredPreview(previewMap[idx] || IMAGES.heroCampaign)}
                onClick={() => scrollToSection(item.target)}
                className="group flex w-full items-baseline justify-between py-3.5 text-left transition-colors hover:text-[#B16F31]"
              >
                <span className="font-editorial text-3xl sm:text-4xl lg:text-[42px] leading-tight">
                  {item.label}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 opacity-35 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex lg:col-span-9 lg:col-start-16 flex-col justify-between gap-6">
            <EditorialImage
              src={hoveredPreview}
              alt="Label PJMittal edition preview"
              className="aspect-[3/4] w-full max-h-[54vh]"
              imgClassName="transition-all duration-700"
            />
            <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#EFEEE9]/65">
              <span>{BRAND.season}</span>
              <span>{BRAND.city}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 lg:hidden">
          <span className="text-xs text-[#EFEEE9]/60">{BRAND.city}</span>
          <AccountShortcutButton />
        </div>
      </div>
    </div>
  );
};

const AccountShortcutButton: React.FC = () => {
  const { openAccount } = useStorefront();
  return (
    <button
      type="button"
      onClick={openAccount}
      className="text-xs font-medium tracking-[0.14em] uppercase text-[#EFEEE9] underline underline-offset-4 hover:text-[#B16F31]"
    >
      Atelier Account & Saved
    </button>
  );
};

export const CartDrawer: React.FC = () => {
  const {
    cart,
    subtotalInr,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    scrollToSection,
  } = useStorefront();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  useEffect(() => {
    if (!isCartOpen || !panelRef.current) return;
    setOrderSubmitted(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.fromTo(
        panelRef.current,
        { x: '100%' },
        { x: '0%', duration: 0.45, ease: 'power3.out' }
      );
    });
    return () => ctx.revert();
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]">
      <div className="flex-1" onClick={closeCart} aria-hidden="true" />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className="flex h-full w-full max-w-[460px] flex-col bg-[#EFEEE9] text-[#0F0F0F] border-l border-[#0F0F0F]/12"
      >
        <div className="flex h-[72px] items-center justify-between border-b border-[#0F0F0F]/12 px-6">
          <div>
            <h2 className="font-editorial text-2xl">Atelier Bag</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center hover:opacity-65 transition-opacity"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {orderSubmitted ? (
            <div className="flex h-full flex-col justify-center space-y-5 py-12">
              <div className="inline-flex h-10 w-10 items-center justify-center border border-[#0F0F0F] text-[#0F0F0F]">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="font-editorial text-3xl">Atelier Reservation Noted</h3>
              <p className="text-sm leading-relaxed text-[#161616]/80">
                Your piece selection has been saved as a prototype reservation preview. No payment has
                been charged in this interactive showcase.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderSubmitted(false);
                  closeCart();
                }}
                className="w-fit border border-[#0F0F0F] px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#0F0F0F] hover:text-[#EFEEE9] transition-colors"
              >
                Return to Showcase
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-start justify-center space-y-5">
              <p className="font-editorial text-3xl text-[#0F0F0F]">
                Your atelier bag is currently empty.
              </p>
              <p className="text-sm text-[#161616]/70">
                Explore seasonal silhouettes or compose a custom piece in the Atelier Studio.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('section-collection')}
                className="border border-[#0F0F0F] px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#0F0F0F] hover:text-[#EFEEE9] transition-colors"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#0F0F0F]/12">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                  <EditorialImage
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-22 shrink-0"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-editorial text-xl leading-[1.36]">{item.name}</h3>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="text-[11px] tracking-[0.1em] uppercase text-[#161616]/55 hover:text-[#0F0F0F]"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-[#161616]/70">
                        {item.variantLabel} · Size {item.size}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#0F0F0F]/20">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center hover:bg-[#0F0F0F]/5"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="tabular-nums w-8 text-center text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center hover:bg-[#0F0F0F]/5"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="tabular-nums text-sm font-medium">
                        {formatInr(item.unitPriceInr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && !orderSubmitted && (
          <div className="border-t border-[#0F0F0F]/12 bg-[#F1ECE6] px-6 py-5 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs tracking-[0.12em] uppercase text-[#161616]/75">
                Subtotal
              </span>
              <span className="tabular-nums font-editorial text-2xl font-medium">
                {formatInr(subtotalInr)}
              </span>
            </div>
            <p className="text-xs text-[#161616]/65">
              Complimentary courier dispatch. Prototype preview · No live payment processed.
            </p>
            <button
              type="button"
              onClick={() => {
                clearCart();
                setOrderSubmitted(true);
              }}
              className="w-full bg-[#0F0F0F] py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#EFEEE9] transition-colors hover:bg-[#161616]"
            >
              Request Atelier Order Preview
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

export const AccountDrawer: React.FC = () => {
  const { isAccountOpen, closeAccount, savedIds, toggleSaved, openQuickView } = useStorefront();
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isAccountOpen || !panelRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.fromTo(
        panelRef.current,
        { x: '100%' },
        { x: '0%', duration: 0.45, ease: 'power3.out' }
      );
    });
    return () => ctx.revert();
  }, [isAccountOpen]);

  if (!isAccountOpen) return null;

  const savedProducts = PRODUCTS.filter((p) => savedIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]">
      <div className="flex-1" onClick={closeAccount} aria-hidden="true" />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Atelier Client Profile"
        className="flex h-full w-full max-w-[420px] flex-col bg-[#EFEEE9] text-[#0F0F0F] border-l border-[#0F0F0F]/12"
      >
        <div className="flex h-[72px] items-center justify-between border-b border-[#0F0F0F]/12 px-6">
          <h2 className="font-editorial text-2xl">Atelier Client</h2>
          <button
            type="button"
            onClick={closeAccount}
            aria-label="Close account panel"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center hover:opacity-65"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          <div className="border-b border-[#0F0F0F]/12 pb-6">
            <p className="text-xs tracking-[0.14em] uppercase text-[#161616]/60">
              Private Viewing Profile
            </p>
            <p className="mt-2 font-editorial text-3xl">Guest Collector</p>
            <p className="mt-1 text-xs text-[#161616]/70">
              Preferred Size: M · {BRAND.city}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-medium tracking-[0.14em] uppercase">
                Saved Silhouettes ({savedProducts.length})
              </h3>
            </div>

            {savedProducts.length === 0 ? (
              <p className="mt-4 text-sm text-[#161616]/70">
                Save any garment from the collection to curate your shortlist.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#0F0F0F]/10">
                {savedProducts.map((product) => (
                  <li key={product.id} className="flex items-center gap-4 py-4">
                    <EditorialImage
                      src={product.primaryImage}
                      alt={product.name}
                      className="h-20 w-16 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-editorial text-lg leading-[1.36]">{product.name}</p>
                      <p className="tabular-nums text-xs text-[#161616]/70">
                        {formatInr(product.priceInr)}
                      </p>
                      <div className="mt-2 flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => {
                            closeAccount();
                            openQuickView(product);
                          }}
                          className="text-[11px] font-medium tracking-[0.12em] uppercase underline underline-offset-4 hover:text-[#B16F31]"
                        >
                          View Piece
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSaved(product.id)}
                          className="text-[11px] tracking-[0.1em] uppercase text-[#161616]/55 hover:text-[#0F0F0F]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, closeQuickView, addToCart, savedIds, toggleSaved } = useStorefront();
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!quickViewProduct) return;
    setSelectedSize(quickViewProduct.sizes.includes('M') ? 'M' : quickViewProduct.sizes[0]);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !modalRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        modalRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }
      );
    });
    return () => ctx.revert();
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const isSaved = savedIds.includes(quickViewProduct.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]">
      <div className="absolute inset-0" onClick={closeQuickView} aria-hidden="true" />
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={quickViewProduct.name}
        className="relative z-10 grid w-full max-w-4xl grid-cols-1 overflow-hidden bg-[#EFEEE9] text-[#0F0F0F] md:grid-cols-12"
      >
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center bg-[#EFEEE9]/90 text-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-[#EFEEE9] transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="md:col-span-6">
          <EditorialImage
            src={quickViewProduct.primaryImage}
            alt={quickViewProduct.name}
            className="aspect-[3/4] h-full w-full"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-[#161616]/65">
              <span>{quickViewProduct.category}</span>
              {quickViewProduct.tag && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#B16F31]">{quickViewProduct.tag}</span>
                </>
              )}
            </div>

            <div>
              <h2 className="font-editorial text-3xl sm:text-4xl leading-[1.34]">
                {quickViewProduct.name}
              </h2>
              <p className="tabular-nums mt-2 text-lg font-medium">
                {formatInr(quickViewProduct.priceInr)}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#161616]/80">
              {quickViewProduct.description}
            </p>

            <div className="border-t border-[#0F0F0F]/12 pt-4 text-xs text-[#161616]/75 space-y-1">
              <p>{quickViewProduct.composition}</p>
              <p className="text-[#161616]/55">{quickViewProduct.careNote}</p>
            </div>

            <div>
              <p className="mb-2.5 text-xs font-medium tracking-[0.12em] uppercase">
                Select Size
              </p>
              <div className="flex flex-wrap gap-2">
                {quickViewProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-h-[40px] min-w-[44px] border px-3 text-xs font-medium transition-colors ${
                      selectedSize === size
                        ? 'border-[#0F0F0F] bg-[#0F0F0F] text-[#EFEEE9]'
                        : 'border-[#0F0F0F]/20 bg-transparent text-[#0F0F0F] hover:border-[#0F0F0F]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                addToCart({
                  productId: quickViewProduct.id,
                  name: quickViewProduct.name,
                  image: quickViewProduct.primaryImage,
                  variantLabel: quickViewProduct.category,
                  size: selectedSize,
                  unitPriceInr: quickViewProduct.priceInr,
                });
                closeQuickView();
              }}
              className="flex-1 bg-[#0F0F0F] py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#EFEEE9] transition-colors hover:bg-[#161616]"
            >
              Add to Bag · {formatInr(quickViewProduct.priceInr)}
            </button>

            <button
              type="button"
              onClick={() => toggleSaved(quickViewProduct.id)}
              aria-label={isSaved ? 'Remove from saved pieces' : 'Save piece'}
              className={`flex h-[44px] w-[44px] items-center justify-center border transition-colors ${
                isSaved
                  ? 'border-[#B16F31] text-[#B16F31]'
                  : 'border-[#0F0F0F]/20 text-[#0F0F0F] hover:border-[#0F0F0F]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
