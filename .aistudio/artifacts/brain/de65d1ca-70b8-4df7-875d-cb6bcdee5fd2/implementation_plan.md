# KAVRA Atelier — Cinematic Luxury Fashion E-Commerce Homepage

An editorial, single-page luxury fashion storefront for **KAVRA Atelier**, pairing sunlit travertine minimalism and sculptural garment photography with GSAP ScrollTrigger choreography, Lenis smooth scrolling, and tactile e-commerce interactions.

## User Review & Critical Decisions

> [!IMPORTANT]
> **Inaccessible External Reference Material**: Direct inspection of the two provided Google Drive reference folders (screenshots and source code) is unavailable from this build environment. Proceeding with the specified design system, section architecture, and bespoke GSAP/Lenis engineering patterns tailored to high-contrast luxury editorial storefronts.

- **Confirmed Brand Identity**: **KAVRA Atelier** — Contemporary sculptural luxury fashion house (editable via a centralized brand configuration).
- **Confirmed Photographic Mood**: Sunlit travertine architecture and warm minimalism, captured via custom high-resolution editorial campaign photography generated locally.
- **Confirmed Typography**: **Cormorant Garamond** (high-contrast editorial serif display headlines) paired with **DM Sans** (clean contemporary sans-serif body, UI controls, and navigation).
- **Confirmed Homepage Scope**: Full 12-section cinematic editorial homepage as outlined, preserving single-page focus without separate routes.

---

## 1. Overview & Core Concept

- **What It Does**: Delivers a tactile, art-directed fashion campaign and storefront experience on a single continuous scroll canvas. Visitors move seamlessly from an immersive full-viewport campaign hero through brand philosophy, an interactive asymmetrical shop grid, a 5-stage pinned *Sketch to Silhouette* documentary sequence, a live garment configurator, expandable craftsmanship panels, a draggable editorial lookbook, customer stories, brand values, design process steps, and an editorial newsletter footer.
- **Target Audience / Persona**: Discerning luxury fashion collectors, stylists, and design-conscious shoppers seeking sculptural tailoring, bespoke material transparency, and an unhurried digital atelier atmosphere.
- **Key Value**: Elevates online garment discovery from a transactional catalog into a memorable brand world—combining full working commerce (live cart drawer, variant configurator, quick-view modal, size/fabric selection, INR pricing) with museum-grade editorial pacing.

---

## 2. User Experience & Visual Design

### Key User Flows
1. **First Impression & Navigation**: Visitor lands on a full-viewport campaign composition (`Designed to Move Beyond.`) framed by a transparent `72px` fixed header. Scrolling transitions the header onto a subtle warm-parchment backdrop while revealing staggered editorial typography. Clicking **Menu / Shop All** opens a full-screen slide-over atelier directory; clicking **Account** opens an understated member/wishlist & order-preference panel; clicking **Bag (count)** slides open the cart drawer.
2. **Collection Discovery & Quick View**: In *The Collection / Shop*, visitors browse 6 signature garments in an asymmetrical editorial grid, hover to reveal secondary campaign angles, trigger **Quick View** for sizing/silhouette details, or add directly to the bag with immediate count and drawer feedback.
3. **Interactive Storytelling & Customization**: Scrolling through *From Sketch to Silhouette* pins the viewport on desktop while advancing through 5 garment creation stages (`01 Concept & Inspiration` through `05 Final Design`) with synchronized progress bars and crossfading plates. Below, *Make It Yours* lets visitors customize a flagship garment across **Color**, **Fabric**, **Size**, and **Style Variation** with live visual preview updates, dynamic INR pricing, and direct Add-to-Cart action.
4. **Lookbook, Craftsmanship & Closing**: Visitors expand craftsmanship accordion panels (*The Art of Craftsmanship*), drag or step through mixed-proportion campaign slides (*Editorial Lookbook*), read sculptural portrait stories, inspect numbered material pillars, and subscribe with validated email feedback in the closing footer.

### Visual Identity & Theme
- **Aesthetic Direction**: Warm architectural minimalism inspired by sunlit travertine galleries, asymmetric magazine spreads, and unhurried couture salons—zero generic SaaS pills, zero heavy drop shadows, and zero cluttered badge clusters.
- **Color Palette & Mood**:
  - Primary Canvas (`--bg-primary`): `#EFEEE9` (warm limestone parchment)
  - Secondary Surface (`--bg-secondary`): `#F1ECE6` (soft alabaster stone)
  - Primary Ink (`--text-primary`): `#0F0F0F` (deep obsidian charcoal)
  - Secondary Ink (`--text-secondary`): `#161616` (editorial graphite)
  - Accent Cobalt (`--accent-cobalt`): `#0034DE` (used sparingly for active focal states, primary indicators, and interactive highlights)
  - Warm Bronze (`--accent-bronze`): `#B16F31` (subtle artisanal trim, active progress strokes, and select hover hairlines)
- **Typography & Hierarchy**:
  - *Display Serif*: `Cormorant Garamond` (weights 400, 500, 600, plus italic) with expressive line breaks, tight editorial tracking (`-0.02em`), and `text-wrap: balance` to prevent orphan trailing words.
  - *Body & UI Sans*: `DM Sans` (weights 400, 500, 700) with crisp tabular numerals (`tabular-nums`) for all INR prices (`₹`), quantities, and chapter indices (`01`–`05`).
- **Component Styling & Layout**:
  - *Grid Architecture*: Fluid 24-column CSS grid on desktop with `20px` outer margins and controlled gutters; re-composed 4-column editorial flow on mobile.
  - *Restraint Rules*: Hairline `1px` structural rules in muted stone ink instead of boxed card borders; zero static rounded pill tags (metadata separated cleanly with `·` or `/`); single-line navigation and action labels (`whitespace-nowrap`).

### Section-by-Section Visual & Motion Choreography
- **01 · Cinematic Header**: Fixed `72px` bar (`Menu / Shop All` left, `KAVRA` serif wordmark center, `Account` & `Bag (N)` right). Transparent over hero; transitions smoothly to `#EFEEE9/92` with subtle hairline border on scroll.
- **02 · Full-Screen Editorial Hero**: Edge-to-edge layered campaign imagery with GSAP `clip-path` wipe reveal, subtle scroll-driven parallax depth, staggered `Cormorant Garamond` headline (`Designed to Move Beyond.`), supporting line (`Where craftsmanship meets contemporary expression.`), primary **Explore Collection** and secondary **Discover the Atelier** actions.
- **03 · Brand Introduction**: Oversized editorial statement (*"Fashion is not simply what you wear. It is how you express who you are."*), staggered line reveal, asymmetrical supporting travertine portrait, and continuous slow horizontal editorial marquee.
- **04 · The Collection / Shop**: 6 original KAVRA garments priced in INR (`₹24,500` – `₹68,000`) with category filtering (`All`, `Outerwear`, `Dresses`, `Tailoring`, `Sets`), hover secondary-view crossfade, Quick View modal, and direct Add to Bag.
- **05 · From Sketch to Silhouette**: GSAP ScrollTrigger pinned 5-stage documentary sequence on desktop (`gsap.matchMedia()` degrades gracefully to a clean stacked vertical narrative on mobile/reduced-motion) with stage index, progress gauge, crossfading imagery, and evolving typographic notes.
- **06 · Make It Yours (Garment Configurator)**: Interactive preview of the flagship *Sculpted Tailored Coat / Blazer* with Colorways (*Obsidian*, *Travertine Ivory*, *Bronze Earth*, *Atelier Cobalt*), Fabrics (*Mulberry Silk Twill*, *Raw Belgian Linen*, *Structured Merino Wool*), Sizes (`XS`–`XL`), and Silhouette Cuts (*Architectural Relaxed*, *Waist-Defined Classic*), updating preview visuals, tint/texture overlays, and live INR pricing dynamically.
- **07 · The Art of Craftsmanship**: 5 expandable editorial accordion panels (*Fabric & Texture*, *Modern Tailoring*, *Precision & Construction*, *Signature Silhouettes*, *Design Philosophy*) where selecting a row smoothly expands prose and transitions an adjacent framed photograph.
- **08 · Editorial Campaign / Lookbook**: Mixed-proportion horizontal lookbook carousel supporting pointer drag/swipe, Prev/Next buttons, active slide counter (`01 / 06`), and quiet editorial captions.
- **09 · Customer Stories**: Large-format editorial portraits paired with restrained natural quotes and city attribution—no star-rating widgets or boxed testimonial cards.
- **10 · Product Details / Brand Values**: Oversized sculptural numerals (`01`–`04`) paired with *Signature Design*, *Premium Fabrics*, *Refined Construction*, and *Thoughtful Details*—grounded without fabricated certifications.
- **11 · The Design Process**: Scroll-triggered 5-step cadence (`01 Inspiration` through `05 Collection`) with synchronized active-row highlighting and image mask reveals.
- **12 · Newsletter & Footer**: Editorial closing (*"Be part of what comes next."*), validated email signup with confirmation state, curated link matrix (*Collection*, *About*, *The Atelier*, *Contact*, *Support*, *Privacy*, *Instagram*), and full-width sculptural `KAVRA` wordmark.

---

## 3. Key Product Decisions & Trade-Offs

- **GSAP + ScrollTrigger + Lenis Integration**:
  - *Chosen Approach*: Install `gsap` and `lenis`, synchronizing Lenis scroll events with `ScrollTrigger.update` and using `gsap.context()` + `gsap.matchMedia()` for responsive cleanup and `prefers-reduced-motion` support.
  - *Why*: Delivers frame-accurate pinned storytelling, `clip-path` image wipes, and scrub-driven parallax while safely disabling heavy pinning on mobile viewports (`< 1024px`) and reduced-motion preferences.
  - *Alternatives Considered*: Pure CSS/Motion scroll animations alone, which lack synchronized multi-stage ScrollTrigger pinning and timeline scrubbing control.
- **Bespoke Campaign Photography via `generate_image`**:
  - *Chosen Approach*: Generate a cohesive suite of high-resolution fashion campaign photographs in one parallel batch (hero campaign, editorial collection looks, studio garment cutouts, atelier sketch/craftsmanship imagery, and travertine lookbook plates) and reference their verified local paths with graceful styled fallback frames.
  - *Why*: Guarantees zero broken external links, visual consistency across the sunlit travertine palette, and domain-authentic luxury fashion imagery.
  - *Alternatives Considered*: External stock URLs, which risk broken loads and disjointed color grading.
- **Client-Side Storefront State with Local Persistence**:
  - *Chosen Approach*: Manage Cart items, Quick View selection, Configurator options, Navigation/Cart/Account drawers, and Newsletter validation in clean React context/state backed by `localStorage` for cart persistence.
  - *Why*: Fast, zero-latency storefront responsiveness appropriate for a prototype showcase without pretending real payment settlement.

---

## 4. Technical Architecture & Data Strategy

### System & Component Architecture

```text
┌───────────────────────────────────────────────────────────────────────────┐
│                         Root Application & Motion Shell                   │
│  [Lenis Smooth Scroll] <──sync──> [GSAP ScrollTrigger + matchMedia]       │
│  [Storefront Context: Cart (localStorage) · Drawers · QuickView · Account]│
└───────────────┬───────────────────────────────────────────┬───────────────┘
                │                                           │
                ▼                                           ▼
┌───────────────────────────────┐           ┌───────────────────────────────┐
│     Persistent Chrome &       │           │    12-Section Editorial Flow  │
│         Interactive Overlays  │           │                               │
│  • 01 Cinematic Header (72px) │           │  • 02 Editorial Hero (Clip)   │
│  • Full-Screen Nav Drawer     │           │  • 03 Brand Intro + Marquee   │
│  • Cart Drawer (Qty/Subtotal) │           │  • 04 Collection Shop Grid    │
│  • Quick View Modal           │           │  • 05 Sketch-to-Silhouette    │
│  • Atelier Account Drawer     │           │       (5-Stage Pinned Story)  │
└───────────────────────────────┘           │  • 06 Make It Yours Studio    │
                                            │  • 07 Art of Craftsmanship    │
                                            │  • 08 Lookbook Carousel       │
                                            │  • 09 Customer Stories        │
                                            │  • 10 Brand Values Grid       │
                                            │  • 11 Design Process Sequence │
                                            │  • 12 Newsletter & Footer     │
                                            └───────────────────────────────┘
```

### Data Model & State
- **Brand Configuration**: Centralized label metadata (`KAVRA ATELIER`, tagline, contact details, navigation anchors) for effortless future rebranding.
- **Catalog Items (`Product`)**: Structured collection entries containing `id`, `name`, `category`, `priceInr`, `tag` (`New Arrival` / `Bestseller`), `primaryImage`, `secondaryImage`, `description`, `composition`, and `sizes`.
- **Configurator State (`CustomOrderSelection`)**: Tracks selected `color` (with swatch hex + image/tone mapping), `fabric` (with price delta), `size`, and `styleCut`, computing real-time formatted INR totals.
- **Cart State (`CartItem[]`)**: Persists line items (`productId`, `name`, `image`, `variantLabel`, `unitPriceInr`, `quantity`) with increment/decrement, remove, item count badge, and live subtotal calculation.

### Interactive Component & State Mapping
- **Header & Drawers**: Clicking *Menu / Shop All* opens the full-screen GSAP-animated navigation overlay with direct smooth-scroll jump links (automatically closing on selection). Clicking *Bag* opens the right-hand Cart Drawer with thumbnail previews, `+/-` quantity steppers, item removal, and live INR subtotal + illustrative checkout confirmation state (clearly marked as a prototype preview order request without real payment processing). Clicking *Account* opens a clean Atelier Profile & Saved Pieces panel.
- **Collection Grid & Quick View**: Category filter buttons dynamically filter products without layout shift; hovering cards crossfades primary/secondary imagery; clicking *Quick View* opens an editorial detail modal with size selector and *Add to Bag*; clicking *Quick Add* adds immediately and flashes/opens bag feedback.
- **Make It Yours Configurator**: Selecting any color, fabric, size, or style updates active selection indicators, computes live dynamic INR pricing, transitions the preview plate cleanly, and adds the configured custom piece directly to the cart drawer with its chosen specification label.
- **Accordions, Carousel & Newsletter**: Craftsmanship accordion triggers smooth height/opacity expansion and swaps the adjacent editorial plate; Lookbook carousel responds to Prev/Next buttons and horizontal drag gestures; Newsletter form validates email syntax inline and transitions cleanly to a confirmation message on submit.
