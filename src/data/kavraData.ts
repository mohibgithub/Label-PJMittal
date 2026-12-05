export interface Product {
  id: string;
  name: string;
  category: 'Outerwear' | 'Dresses' | 'Tailoring' | 'Sets';
  priceInr: number;
  tag?: 'New Arrival' | 'Bestseller' | 'Atelier Piece';
  primaryImage: string;
  secondaryImage: string;
  description: string;
  composition: string;
  careNote: string;
  sizes: string[];
}

export interface SketchStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  detailNote: string;
  image: string;
}

export interface ConfigOption {
  id: string;
  label: string;
  note: string;
  priceDelta: number;
  hex?: string;
  image?: string;
}

export interface LookbookSlide {
  id: string;
  index: string;
  title: string;
  caption: string;
  image: string;
}

export interface DressGalleryItem {
  id: string;
  title: string;
  subtitle: string;
  priceInr: number;
  image: string;
}

export const BRAND = {
  name: 'Label PJMittal',
  fullName: 'Label PJMittal',
  tagline: 'Architectural Couture & Tailoring',
  season: 'Autumn / Winter',
  email: 'atelier@labelpjmittal.com',
  city: 'Kota, Rajasthan',
  address: 'Civil Lines, Kota, Rajasthan',
};

export const IMAGES = {
  heroCampaign: '/src/assets/images/kavra_hero_campaign_1795735650645.jpg',
  introPortrait: '/src/assets/images/kavra_intro_portrait_1795735650567.jpg',
  blazerObsidian: '/src/assets/images/kavra_prod_blazer_obsidian_1795735650812.jpg',
  blazerTravertine: '/src/assets/images/kavra_prod_blazer_travertine_1795735651705.jpg',
  silkDress: '/src/assets/images/kavra_prod_silk_dress_1795735652727.jpg',
  wideTrousers: '/src/assets/images/kavra_prod_trousers_1795735651825.jpg',
  linenSet: '/src/assets/images/kavra_prod_linen_set_1795735652452.jpg',
  atelierSketch: '/src/assets/images/kavra_atelier_sketch_1795735653095.jpg',
  atelierTextiles: '/src/assets/images/kavra_atelier_textiles_1795735654045.jpg',
  lookbookColonnade: '/src/assets/images/kavra_lookbook_colonnade_1795735655245.jpg',
  editorialCollector: '/src/assets/images/kavra_editorial_collector_1795735655017.jpg',
  dressObsidianDrape: '/src/assets/images/pj_dress_obsidian_drape_1795738067167.jpg',
  dressBronzePleat: '/src/assets/images/pj_dress_bronze_pleat_1795738066995.jpg',
  dressIvoryCape: '/src/assets/images/pj_dress_ivory_cape_1795738067261.jpg',
  dressSandColumn: '/src/assets/images/pj_dress_sand_column_1795738067370.jpg',
};

export const formatInr = (amount: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const PRODUCTS: Product[] = [
  {
    id: 'sculpted-tailored-blazer',
    name: 'Sculpted Tailored Blazer',
    category: 'Outerwear',
    priceInr: 46500,
    tag: 'Bestseller',
    primaryImage: IMAGES.blazerObsidian,
    secondaryImage: IMAGES.blazerTravertine,
    description:
      'Double-breasted architectural wool blazer with contoured waist dart and hand-padded canvas.',
    composition: '100% Superfine Merino Wool',
    careNote: 'Specialist dry clean only.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'signature-silk-dress',
    name: 'The Signature Silk Dress',
    category: 'Dresses',
    priceInr: 54000,
    tag: 'New Arrival',
    primaryImage: IMAGES.silkDress,
    secondaryImage: IMAGES.dressIvoryCape,
    description:
      'Bias-cut column dress in 30-momme mulberry silk satin crafted for fluid architectural ease.',
    composition: '100% Mulberry Silk',
    careNote: 'Cool steam reverse.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'architectural-wide-leg-trousers',
    name: 'Architectural Wide-Leg Trousers',
    category: 'Tailoring',
    priceInr: 28500,
    tag: 'Bestseller',
    primaryImage: IMAGES.wideTrousers,
    secondaryImage: IMAGES.lookbookColonnade,
    description:
      'High-waisted double-pleated charcoal wool trousers with sweeping elongated fall.',
    composition: '96% Virgin Wool, 4% Silk',
    careNote: 'Light steam along crease.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'contemporary-linen-set',
    name: 'Contemporary Linen Set',
    category: 'Sets',
    priceInr: 36000,
    tag: 'New Arrival',
    primaryImage: IMAGES.linenSet,
    secondaryImage: IMAGES.atelierTextiles,
    description:
      'Relaxed mock-neck tunic and wide-cut trousers woven from sun-washed Belgian flax.',
    composition: '100% Belgian Flax Linen',
    careNote: 'Gentle cold wash.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'obsidian-draped-gown',
    name: 'Obsidian Draped Silk Dress',
    category: 'Dresses',
    priceInr: 64000,
    tag: 'Atelier Piece',
    primaryImage: IMAGES.dressObsidianDrape,
    secondaryImage: IMAGES.dressBronzePleat,
    description:
      'Asymmetric draped silk gown sculpted across the collarbone with a floor-sweeping train.',
    composition: '100% Heavy Mulberry Silk',
    careNote: 'Specialist dry clean.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'essential-structured-jacket',
    name: 'Essential Structured Jacket',
    category: 'Outerwear',
    priceInr: 42000,
    primaryImage: IMAGES.editorialCollector,
    secondaryImage: IMAGES.blazerTravertine,
    description:
      'Single-breasted warm bronze silk-wool blazer with clean natural shoulder pitch.',
    composition: '55% Silk Twill, 45% Wool',
    careNote: 'Specialist dry clean only.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
];

export const DRESS_GALLERY_ITEMS: DressGalleryItem[] = [
  {
    id: 'dress-obsidian-drape',
    title: 'Obsidian Asymmetric Gown',
    subtitle: 'Heavy Mulberry Silk · Draped Shoulder',
    priceInr: 64000,
    image: IMAGES.dressObsidianDrape,
  },
  {
    id: 'dress-champagne-bias',
    title: 'The Signature Silk Column',
    subtitle: '30-Momme Satin · Bias Cut',
    priceInr: 54000,
    image: IMAGES.silkDress,
  },
  {
    id: 'dress-bronze-pleat',
    title: 'Solaris Pleated Silk Dress',
    subtitle: 'Sunburst Micro-Pleat · Warm Bronze',
    priceInr: 68500,
    image: IMAGES.dressBronzePleat,
  },
  {
    id: 'dress-ivory-cape',
    title: 'Travertine Cape Silhouette',
    subtitle: 'Unbleached Raw Silk · Fluid Sleeve',
    priceInr: 58000,
    image: IMAGES.dressIvoryCape,
  },
  {
    id: 'dress-sand-column',
    title: 'Limestone Back-Drape Gown',
    subtitle: 'Linen-Silk Slub · Halter Neckline',
    priceInr: 49500,
    image: IMAGES.dressSandColumn,
  },
  {
    id: 'dress-mulberry-tunic',
    title: 'Draped Mulberry Tunic Dress',
    subtitle: 'Raw Cream Silk · Sculpted Shoulder',
    priceInr: 38500,
    image: IMAGES.introPortrait,
  },
];

export const SKETCH_TO_SILHOUETTE_STAGES: SketchStage[] = [
  {
    step: '01',
    title: 'Concept & Proportion',
    subtitle: 'Architectural Light & Shadow',
    description:
      'Every piece begins with spatial proportion and the dialogue of daylight across raw travertine.',
    detailNote: 'Proportion Study',
    image: IMAGES.heroCampaign,
  },
  {
    step: '02',
    title: 'Sketch & Volume',
    subtitle: 'Charcoal Line Studies',
    description:
      'Hand-drawn charcoal studies balance crisp lapel geometry against liquid bias drape.',
    detailNote: 'Atelier Desk',
    image: IMAGES.atelierSketch,
  },
  {
    step: '03',
    title: 'Material Selection',
    subtitle: 'Fibers with Structural Memory',
    description:
      'High-twist wool, Belgian flax, and mulberry silk chosen for natural sculptural hold.',
    detailNote: 'Material Archive',
    image: IMAGES.atelierTextiles,
  },
  {
    step: '04',
    title: 'Pattern & Construction',
    subtitle: '3D Form Draping',
    description:
      'Draped directly on the mannequin with floating horsehair canvas and hand-basted seams.',
    detailNote: 'Tailoring Table',
    image: IMAGES.blazerTravertine,
  },
  {
    step: '05',
    title: 'Final Silhouette',
    subtitle: 'Quiet Permanence',
    description:
      'Finished garments transition effortlessly from gallery stillness to daily movement.',
    detailNote: 'Numbered Edition',
    image: IMAGES.lookbookColonnade,
  },
];

export const CONFIGURATOR_BASE_PRICE = 46500;

export const CONFIGURATOR_SILHOUETTES: (ConfigOption & {
  garmentLabel: string;
  fabricDefault: string;
})[] = [
  {
    id: 'obsidian-wool',
    label: 'Obsidian Black',
    garmentLabel: 'Double-Breasted Blazer',
    fabricDefault: '320 GSM Merino Wool',
    note: 'Matte virgin wool',
    priceDelta: 0,
    hex: '#141414',
    image: IMAGES.blazerObsidian,
  },
  {
    id: 'travertine-ivory',
    label: 'Travertine Ivory',
    garmentLabel: 'Profile Tailored Coat',
    fabricDefault: 'Sculpted Chalk Wool',
    note: 'Warm chalk limestone',
    priceDelta: 1500,
    hex: '#E5DFD3',
    image: IMAGES.blazerTravertine,
  },
  {
    id: 'warm-bronze',
    label: 'Warm Bronze',
    garmentLabel: 'Silk-Wool Jacket',
    fabricDefault: 'Mulberry Silk Twill',
    note: 'Roasted umber silk blend',
    priceDelta: 3000,
    hex: '#B16F31',
    image: IMAGES.editorialCollector,
  },
  {
    id: 'sand-linen',
    label: 'Raw Sand Flax',
    garmentLabel: 'Unstructured Atelier Set',
    fabricDefault: 'Belgian Flax Linen',
    note: 'Sun-washed flax',
    priceDelta: -4500,
    hex: '#C6B397',
    image: IMAGES.linenSet,
  },
  {
    id: 'midnight-silk',
    label: 'Midnight Mulberry',
    garmentLabel: 'Asymmetric Draped Gown',
    fabricDefault: 'Heavy Mulberry Silk',
    note: 'Liquid evening drape',
    priceDelta: 17500,
    hex: '#1C1B1A',
    image: IMAGES.dressObsidianDrape,
  },
  {
    id: 'solaris-umber',
    label: 'Solaris Umber',
    garmentLabel: 'Pleated Silk Column',
    fabricDefault: 'Sunburst Micro-Pleat',
    note: 'Architectural sunlit pleat',
    priceDelta: 22000,
    hex: '#8C5225',
    image: IMAGES.dressBronzePleat,
  },
];

export const CONFIGURATOR_CUTS: ConfigOption[] = [
  {
    id: 'peak-architectural',
    label: 'Peak Lapel · Structured',
    note: 'Hand-padded shoulder & defined waist',
    priceDelta: 0,
  },
  {
    id: 'relaxed-minimal',
    label: 'Soft Shoulder · Relaxed',
    note: 'Unfused drop with straight fall',
    priceDelta: 1500,
  },
  {
    id: 'shawl-draped',
    label: 'Draped Collar · Atelier',
    note: 'Bias-rolled lapel with concealed closure',
    priceDelta: 3500,
  },
];

export const CONFIGURATOR_SIZES = ['XS', 'S', 'M', 'L', 'XL'];

export const LOOKBOOK_SLIDES: LookbookSlide[] = [
  {
    id: 'lb-01',
    index: '01',
    title: 'Colonnade Dialogue',
    caption: 'Ivory & Obsidian Wool',
    image: IMAGES.lookbookColonnade,
  },
  {
    id: 'lb-02',
    index: '02',
    title: 'Liquid Column',
    caption: 'Champagne Mulberry Silk',
    image: IMAGES.silkDress,
  },
  {
    id: 'lb-03',
    index: '03',
    title: 'Obsidian Drape',
    caption: 'Sculpted Heavy Silk',
    image: IMAGES.dressObsidianDrape,
  },
  {
    id: 'lb-04',
    index: '04',
    title: 'Solaris Pleat',
    caption: 'Warm Bronze Micro-Pleat',
    image: IMAGES.dressBronzePleat,
  },
  {
    id: 'lb-05',
    index: '05',
    title: 'Limestone Profile',
    caption: 'Travertine Merino Tailoring',
    image: IMAGES.blazerTravertine,
  },
  {
    id: 'lb-06',
    index: '06',
    title: 'Pleated Motion',
    caption: 'Combed Charcoal Wool',
    image: IMAGES.wideTrousers,
  },
];
