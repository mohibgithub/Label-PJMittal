import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eye, Heart, Plus } from 'lucide-react';
import { PRODUCTS, Product, formatInr } from '../data/kavraData';
import { useStorefront } from '../context/StorefrontContext';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: Array<'All' | Product['category']> = [
  'All',
  'Outerwear',
  'Dresses',
  'Tailoring',
  'Sets',
];

export const CollectionSection: React.FC = () => {
  const { openQuickView, addToCart, savedIds, toggleSaved } = useStorefront();
  const [activeCategory, setActiveCategory] = useState<'All' | Product['category']>('All');
  const [addedId, setAddedId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const isFirstFilterMount = useRef(true);

  const visibleProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!gridRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('.collection-card');
      const frames = gridRef.current?.querySelectorAll('.collection-img-frame');
      if (!cards?.length) return;

      if (isFirstFilterMount.current) {
        isFirstFilterMount.current = false;
        gsap.fromTo(
          cards,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );

        frames?.forEach((frame) => {
          gsap.fromTo(
            frame,
            { clipPath: 'inset(12% 0% 12% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.05,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: frame,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });
      } else {
        gsap.fromTo(
          cards,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.05,
            ease: 'power3.out',
          }
        );
      }
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const handleQuickAdd = (product: Product) => {
    addToCart(
      {
        productId: product.id,
        name: product.name,
        image: product.primaryImage,
        variantLabel: product.category,
        size: product.sizes.includes('M') ? 'M' : product.sizes[0],
        unitPriceInr: product.priceInr,
      },
      true
    );
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1600);
  };

  const getSpanClass = (idx: number): string => {
    const pattern = [
      'col-span-4 lg:col-span-8',
      'col-span-4 lg:col-span-7 lg:col-start-10 lg:mt-20',
      'col-span-4 lg:col-span-6 lg:col-start-19',
      'col-span-4 lg:col-span-7',
      'col-span-4 lg:col-span-8 lg:col-start-10 lg:-mt-8',
      'col-span-4 lg:col-span-6 lg:col-start-19 lg:mt-12',
    ];
    return pattern[idx % pattern.length];
  };

  return (
    <section
      id="section-collection"
      data-snap-section
      className="bg-[#EFEEE9] text-[#0F0F0F] py-28 lg:py-44"
    >
      <div className="kavra-container">
        <div className="kavra-grid items-end gap-y-8 border-b border-[#0F0F0F]/12 pb-10">
          <div className="col-span-4 lg:col-span-12">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B16F31] mb-4">
              Ready-to-Wear Archive
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.0]">
              Architectural Wardrobe
            </h2>
          </div>

          <div className="col-span-4 lg:col-span-12 flex flex-wrap items-center lg:justify-end gap-2.5">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#0F0F0F] text-[#EFEEE9]'
                      : 'bg-[#F1ECE6] text-[#161616] hover:bg-[#0F0F0F]/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={gridRef} className="kavra-grid mt-16 lg:mt-24 gap-y-20 lg:gap-y-32">
          {visibleProducts.map((product, idx) => {
            const isSaved = savedIds.includes(product.id);
            const justAdded = addedId === product.id;

            return (
              <article
                key={product.id}
                className={`collection-card group flex flex-col ${getSpanClass(idx)}`}
              >
                <div className="relative overflow-hidden bg-[#E5E0D6]">
                  <button
                    type="button"
                    onClick={() => openQuickView(product)}
                    aria-label={`Inspect ${product.name}`}
                    className="block w-full text-left focus-visible:outline-offset-0"
                  >
                    <div className="collection-img-frame relative aspect-[3/4] w-full overflow-hidden">
                      <EditorialImage
                        src={product.primaryImage}
                        alt={product.name}
                        className="h-full w-full"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <img
                        src={product.secondaryImage}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
                      />
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleSaved(product.id)}
                    aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-[#EFEEE9]/85 text-[#0F0F0F] backdrop-blur-sm transition-colors hover:bg-[#0F0F0F] hover:text-[#EFEEE9]"
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${isSaved ? 'fill-[#B16F31] text-[#B16F31]' : ''}`}
                    />
                  </button>

                  <div className="flex items-center bg-[#F1ECE6]">
                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      className="flex flex-1 min-h-[44px] items-center justify-center gap-2 border-r border-[#0F0F0F]/10 px-3 text-[11px] font-medium tracking-[0.14em] uppercase text-[#0F0F0F] whitespace-nowrap transition-colors hover:bg-[#0F0F0F] hover:text-[#EFEEE9]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Quick View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className="flex flex-1 min-h-[44px] items-center justify-center gap-2 px-3 text-[11px] font-medium tracking-[0.14em] uppercase text-[#0F0F0F] whitespace-nowrap transition-colors hover:bg-[#161616] hover:text-[#EFEEE9]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{justAdded ? 'Added' : 'Add to Bag'}</span>
                    </button>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4 pb-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#161616]/55">
                      <span>{product.category}</span>
                      {product.tag && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#B16F31]">{product.tag}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-editorial text-xl sm:text-2xl font-medium leading-[1.4] pb-1 text-[#0F0F0F]">
                      <button
                        type="button"
                        onClick={() => openQuickView(product)}
                        className="text-left hover:opacity-70 transition-opacity"
                      >
                        {product.name}
                      </button>
                    </h3>
                  </div>

                  <span className="tabular-nums shrink-0 text-sm font-medium text-[#0F0F0F]">
                    {formatInr(product.priceInr)}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
