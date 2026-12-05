/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { StorefrontProvider } from './context/StorefrontContext';
import { Header } from './components/Header';
import {
  AccountDrawer,
  CartDrawer,
  NavigationDrawer,
  QuickViewModal,
} from './components/Drawers';
import { HeroSection } from './components/HeroSection';
import { BrandIntroSection } from './components/BrandIntroSection';
import { CollectionSection } from './components/CollectionSection';
import { LookbookSection } from './components/LookbookSection';
import { DressGallerySection } from './components/DressGallerySection';
import { SketchToSilhouetteSection } from './components/SketchToSilhouetteSection';
import { ConfiguratorSection } from './components/ConfiguratorSection';
import { FooterSection } from './components/FooterSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const mm = gsap.matchMedia();
    mm.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {
        const snapSections = gsap.utils.toArray<HTMLElement>('[data-snap-section]');
        snapSections.forEach((sec) => {
          // Skip sections that control their own pinning or observer scrolling
          if (
            sec.id === 'section-hero' ||
            sec.id === 'section-intro' ||
            sec.id === 'section-lookbook' ||
            sec.id === 'section-sketch'
          ) {
            return;
          }

          ScrollTrigger.create({
            trigger: sec,
            start: 'top 86%',
            end: 'top top',
            snap: {
              snapTo: [0, 1],
              directional: true,
              duration: { min: 0.45, max: 0.8 },
              delay: 0.08,
              ease: 'power3.inOut',
            },
          });
        });

        document.fonts?.ready?.then(() => {
          ScrollTrigger.refresh();
        });
      }
    );

    return () => {
      mm.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <StorefrontProvider>
      <div className="min-h-screen bg-[#EFEEE9] text-[#0F0F0F]">
        <Header />
        <NavigationDrawer />
        <CartDrawer />
        <AccountDrawer />
        <QuickViewModal />

        <main>
          <HeroSection />
          <BrandIntroSection />
          <CollectionSection />
          <LookbookSection />
          <DressGallerySection />
          <SketchToSilhouetteSection />
          <ConfiguratorSection />
        </main>

        <FooterSection />
      </div>
    </StorefrontProvider>
  );
}
