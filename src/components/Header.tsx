import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, User } from 'lucide-react';
import { BRAND } from '../data/kavraData';
import { useStorefront } from '../context/StorefrontContext';

export const Header: React.FC = () => {
  const { totalItems, openMenu, openCart, openAccount, scrollToSection } = useStorefront();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-[72px] transition-all duration-500 ${
        isScrolled
          ? 'border-b border-[#0F0F0F]/10 bg-[#EFEEE9]/92 text-[#0F0F0F] backdrop-blur-md'
          : 'bg-gradient-to-b from-black/45 to-transparent text-[#EFEEE9]'
      }`}
    >
      <div className="kavra-container flex h-full items-center justify-between gap-4">
        {/* Left Zone: Menu / Shop All */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={openMenu}
            aria-label="Open atelier navigation menu"
            className="group inline-flex min-h-[40px] items-center gap-2.5 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-opacity hover:opacity-70"
          >
            <Menu className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
            <span>Menu</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('section-collection')}
            className="hidden sm:inline-flex min-h-[40px] items-center text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 border-b border-transparent hover:border-current transition-colors"
          >
            Shop All
          </button>
        </div>

        {/* Center Zone: Brand Wordmark */}
        <a
          href="#section-hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('section-hero');
          }}
          className="font-logo text-xl sm:text-2xl font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          {BRAND.name}
        </a>

        {/* Right Zone: Account / Cart */}
        <div className="flex items-center gap-5 sm:gap-6">
          <button
            type="button"
            onClick={openAccount}
            aria-label="Open atelier account"
            className="hidden sm:inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-opacity hover:opacity-70"
          >
            <User className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            <span>Account</span>
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag with ${totalItems} items`}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-opacity hover:opacity-70"
          >
            <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            <span className="tabular-nums">Bag ({totalItems})</span>
          </button>
        </div>
      </div>
    </header>
  );
};
