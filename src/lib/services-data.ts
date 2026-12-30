export type ServiceDivision = 'residential' | 'commercial';

export type MediaViewType =
  | 'Completed Photo'
  | '3D Render'
  | '2D Layout'
  | '3D Isometric'
  | '3D Elevation'
  | '3D Layout'
  | '3D Cutaway'
  | '3D View'
  | 'Cafe View'
  | 'Dining View'
  | 'Rooftop View'
  | 'Treatment Suite'
  | 'Wellness Lounge'
  | 'Wash Zone'
  | 'Main View'
  | 'Styling Zone'
  | 'Manicure Area'
  | 'Classroom'
  | 'Library Commons'
  | 'Industrial Loft'
  | 'Facility Lounge'
  | 'Reception'
  | 'Lobby Lounge'
  | 'Guest Suite'
  | 'Corridor'
  | 'Executive Cabin'
  | 'Workstations'
  | 'Corporate Foyer'
  | 'Healthcare'
  | 'Auto Showroom'
  | 'Bike Showroom'
  | 'Jewellery'
  | 'Retail Shop';

export interface ServiceMediaItem {
  src: string;
  alt: string;
  caption: string;
  type: MediaViewType;
}

export interface PortfolioServiceCategory {
  id: string;
  slug: string;
  division: ServiceDivision;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  timeline: string;
  badge: string;
  media: ServiceMediaItem[];
  highlights: string[];
  materials: string[];
}

export const SERVICE_DIVISIONS: {
  id: ServiceDivision;
  number: string;
  title: string;
  subtitle: string;
  description: string;
}[] = [
  {
    id: 'residential',
    number: '01',
    title: 'Residential Interior Services',
    subtitle: 'Homes, Villas, Apartments & Turnkey Living Spaces',
    description:
      'Complete home interior solutions — from modular kitchens, living rooms, bedrooms, and bathrooms to front elevations, 2D/3D core house planning, and designer false ceilings.',
  },
  {
    id: 'commercial',
    number: '02',
    title: 'Commercial Interior Services',
    subtitle: 'Hospitality, Wellness, Workspaces, Institutions & Retail',
    description:
      'Brand-focused commercial spaces engineered for workflow, durability, and memorable customer experiences — covering restaurants, spas, salons, schools, industrial facilities, hotels, offices, hospitals, and showrooms.',
  },
];

export const PORTFOLIO_SERVICES: PortfolioServiceCategory[] = [
  // =========================================================================
  // 1. RESIDENTIAL INTERIOR DESIGN (7 Categories)
  // =========================================================================
  {
    id: 'res-modular-kitchen',
    slug: 'modular-kitchen-design',
    division: 'residential',
    title: 'Modular Kitchen Services',
    shortTitle: 'Modular Kitchen',
    subtitle: 'Ergonomic Culinary Centers & Smart Storage',
    description:
      'Custom L-shaped, U-shaped, and island modular kitchens crafted with boiling-water-resistant marine ply, quartz counters, soft-close hardware, and 3D layout previews.',
    fullDescription:
      'Engineered for everyday Indian cooking and effortless hygiene, every kitchen begins with an ergonomic golden-triangle 2D plan and photorealistic 3D views before factory fabrication. Choose from matte acrylic, lacquered glass, PU, or teal/wood-grain laminate palettes.',
    timeline: '15 – 25 Days Installation',
    badge: '2D + 3D + Photos',
    media: [
      {
        src: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-13.jpg'),
        alt: 'High-resolution teal acrylic U-shaped modular kitchen by Kalyan Design Studio',
        caption: 'Teal Acrylic U-Shaped Modular Kitchen & Quartz Counter',
        type: '3D Render',
      },
      {
        src: '/images/services/hd/kitchen-dark-3d-hd.jpg',
        alt: 'High-resolution 3D rendering of warm wood and dark finish modular kitchen',
        caption: 'Warm Walnut & Matte Dark Modular Kitchen Concept',
        type: '3D Render',
      },
      {
        src: encodeURI('/images/ourprojects/Shashikant sir 3d work patia/WhatsApp Image 2026-12-18 at 2.57.06 PM.jpeg'),
        alt: 'Modern sage green and cream modular kitchen with backlit glass crockery cabinets',
        caption: 'Sage Green & Cream Modular Kitchen with Backlit Units',
        type: '3D Render',
      },
      {
        src: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-12.jpg'),
        alt: 'Alternate angle of teal acrylic modular kitchen showing L-counter and overhead cabinets',
        caption: 'Modular Kitchen Overhead Storage & Backsplash Angle',
        type: '3D Render',
      },
      {
        src: '/images/kalyan/assets/MODULARKITCHEN-DIgipoZG.png',
        alt: 'Completed matte grey and white L-shaped modular kitchen by Kalyan Design Studio',
        caption: 'Completed Matte Grey & White Modular Kitchen',
        type: 'Completed Photo',
      },
    ],
    highlights: [
      'Ergonomic L-shape, U-shape, parallel & island 2D layouts',
      '100% Boiling Water Resistant (BWR/BWP) marine plywood carcass',
      'Soft-close tandem drawers, tall pantry & corner carousels',
      'Built-in hob, chimney, oven & concealed lighting integration',
    ],
    materials: [
      'Greenply / CenturyPly IS:710 Marine Plywood',
      'Hettich & Häfele soft-close hinges and drawer channels',
      'Anti-fingerprint matte acrylic & PU lacquered shutters',
      'Natural quartz & granite countertops with undermount sink',
    ],
  },
  {
    id: 'res-living-room',
    slug: 'living-room-design',
    division: 'residential',
    title: 'Living Room Services',
    shortTitle: 'Living Room',
    subtitle: 'Signature Lounges, TV Units & Open Dining Flows',
    description:
      'Welcoming luxury living rooms pairing backlit marble TV walls, fluted wood panelling, double-height volumes, and tailored seating with multiple 3D viewing angles.',
    fullDescription:
      'Your living room sets the tone for the entire home. We harmonize spatial seating flow, natural ventilation, statement TV consoles with 100% concealed wiring, and layered warm lighting — verified through multi-angle 3D walkthroughs prior to execution.',
    timeline: '20 – 35 Days Execution',
    badge: '3D + Real Views',
    media: [
      {
        src: '/images/services/living-room/living-hero-tv-wall.jpg',
        alt: 'Luxury living room featuring backlit marble TV wall and cove ceiling',
        caption: 'Backlit Marble TV Feature Wall & Cove Ceiling',
        type: 'Completed Photo',
      },
      {
        src: '/images/ourprojects/kaushik-house/interior-10.jpg',
        alt: 'Contemporary beige living room with moulded accent wall, warm sconces and mirror divider',
        caption: 'Contemporary Living Lounge & Molded Accent Wall',
        type: '3D Render',
      },
      {
        src: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-08.jpg'),
        alt: 'Spacious open-plan living and dining room with marble flooring and designer console',
        caption: 'Open-Plan Living & Dining Spatial Flow',
        type: '3D Render',
      },
      {
        src: '/images/ourprojects/kaushik-house/interior-15.jpg',
        alt: 'Warm living room seating wall with decorative circular mirror and wall mouldings',
        caption: 'Classic Wall Moulding & Warm Sconce Seating Zone',
        type: '3D Render',
      },
    ],
    highlights: [
      'Custom backlit marble & fluted timber TV feature walls',
      'Invisible cable channels, consoles & display cabinetry',
      'Seamless living-to-dining partitions & jaali screens',
      'Multi-angle 3D renders for lighting & furniture approval',
    ],
    materials: [
      'Book-matched Italian marble & textured wall finishes',
      'Natural teak veneers, fluted charcoal & PVC louvers',
      'High-CRI recessed LEDs, sconces & decorative chandeliers',
      'Custom upholstered sofas & engineered wood flooring',
    ],
  },
  {
    id: 'res-bedroom',
    slug: 'bedroom-design',
    division: 'residential',
    title: 'Bedroom Services',
    shortTitle: 'Bedroom',
    subtitle: 'Restful Master Suites, Wardrobes & Study Nooks',
    description:
      'Calm, clutter-free master, guest, and kids bedrooms featuring upholstered headboard walls, floor-to-ceiling wardrobes, vanity niches, and serene circadian lighting.',
    fullDescription:
      'Designed as personal sanctuaries, our bedrooms balance quiet acoustic comfort, smart wardrobe storage, dressing units, and warm dimmable illumination — presented as photorealistic 3D concepts alongside real completed suites.',
    timeline: '18 – 30 Days Execution',
    badge: '3D + Real Views',
    media: [
      {
        src: '/images/ourprojects/kaushik-house/interior-1.jpg',
        alt: 'High-resolution 3D render of luxury master bedroom with brass strips and cove lighting',
        caption: 'Luxury Master Suite — Fluted Panelling & Brass Inlays',
        type: '3D Render',
      },
      {
        src: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-01.jpg'),
        alt: 'Cozy contemporary bedroom with molded headboard wall and lounge chairs',
        caption: 'Classic Molded Bedroom Suite & Reading Corner',
        type: '3D Render',
      },
      {
        src: encodeURI('/images/ourprojects/KORAPUT HOTEL PROJECT 3D/extracted/img-24.jpg'),
        alt: 'Modern wood-panelled bedroom with recessed linear ceiling lights and upholstered headboard',
        caption: 'Warm Timber Louver Bedroom & Linear Cove Ceiling',
        type: '3D Render',
      },
      {
        src: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-02.jpg'),
        alt: 'Alternate angle of contemporary master bedroom showing TV unit and wardrobe wall',
        caption: 'Bedroom Wardrobe, Study & TV Console View',
        type: '3D Render',
      },
    ],
    highlights: [
      'Bespoke upholstered beds, fluted panels & headboard walls',
      'Floor-to-ceiling sliding & hinged modular wardrobes',
      'Integrated dressing vanities, study desks & loft storage',
      'Warm dimmable reading sconces & cove mood lighting',
    ],
    materials: [
      'BWR plywood carcasses with suede/laminate internals',
      'Wall moulding trims, velvet upholstery & veneer panels',
      'Sensor-activated internal wardrobe LED strips',
      'Asian Paints zero-VOC matte emulsion finishes',
    ],
  },
  {
    id: 'res-bathroom',
    slug: 'bathroom-design',
    division: 'residential',
    title: 'Bathroom Services',
    shortTitle: 'Bathroom',
    subtitle: 'Spa-Inspired Wet/Dry Zones & Modern Vanities',
    description:
      'Refined contemporary bathrooms engineered with anti-skid tiling, glass shower enclosures, backlit vanity mirrors, bathtubs, and concealed branded sanitaryware.',
    fullDescription:
      'We transform everyday bathrooms into hygienic, spa-grade retreats with smart wet-and-dry zoning, waterproof cabinetry, recessed shampoo niches, and warm vanity lighting across basic, premium, and luxury tiers.',
    timeline: '12 – 20 Days Execution',
    badge: '3 Design Tiers',
    media: [
      {
        src: '/images/services/hd/bathroom-vanity-hd.jpg',
        alt: 'High-resolution modern bathroom with backlit mirror, floating vanity and tall storage',
        caption: 'Floating Vanity, Backlit Mirror & Tall Storage Cabinet',
        type: '3D Render',
      },
      {
        src: encodeURI('/images/ourprojects/KORAPUT HOTEL PROJECT 3D/extracted/img-45.jpg'),
        alt: 'Luxury gold-veined marble bathroom with soaking bathtub and glass rain shower',
        caption: 'Luxury Gold-Marble Bathtub & Glass Rain Shower Suite',
        type: '3D Render',
      },
      {
        src: '/images/services/hd/bathroom-marble-shower-hd.jpg',
        alt: 'Clean Statuario marble bathroom with frameless glass shower enclosure',
        caption: 'Statuario Marble Wet Zone & Frameless Glass Partition',
        type: '3D Render',
      },
      {
        src: encodeURI('/images/ourprojects/KORAPUT HOTEL PROJECT 3D/extracted/img-44.jpg'),
        alt: 'Backlit bathroom niche shelving beside glass shower enclosure and bathtub',
        caption: 'Backlit Niche Shelving & Warm Spa Bath Lighting',
        type: '3D Render',
      },
    ],
    highlights: [
      'Clear wet-and-dry separation with toughened glass partitions',
      'Moisture-resistant floating vanity cabinets & backlit mirrors',
      'Concealed cisterns, rain showers & recessed storage niches',
      'Anti-skid flooring & leak-proof waterproofing treatment',
    ],
    materials: [
      'Jaquar / Cera branded sanitaryware & concealed fittings',
      'Large-format anti-skid vitrified & marble-effect tiles',
      'Toughened 10mm frameless shower glass enclosures',
      'HDHMR & PVC waterproof vanity storage units',
    ],
  },
  {
    id: 'res-front-elevation',
    slug: 'front-elevation-design',
    division: 'residential',
    title: 'Front Elevation Services',
    shortTitle: 'Front Elevation',
    subtitle: 'Striking Architectural Facades & Exterior 3D Views',
    description:
      'Contemporary, minimalist, and luxury building facades combining timber louvers, textured stone, glass balconies, planter pockets, and dramatic evening lighting.',
    fullDescription:
      'Featured directly from our KDS portfolio elevation series — we craft memorable exterior identities for independent villas, duplexes, triplexes, and apartment buildings with climate-responsive shading, balanced symmetry, and detailed 3D daytime and dusk renders.',
    timeline: '7 – 15 Days 3D Package',
    badge: '6 Facade Styles',
    media: [
      {
        src: '/images/ourprojects/kaushik-house/3d-hero.jpg',
        alt: 'Completed contemporary triplex villa front elevation with timber soffits and curved glass balconies',
        caption: 'Kaushik Residence — Completed Contemporary Triplex Elevation',
        type: 'Completed Photo',
      },
      {
        src: '/images/ourprojects/hotel-white-sand/3d-day.jpg',
        alt: 'Multi-storey modern architectural facade elevation in daylight',
        caption: 'Modern Multi-Storey Building Elevation — Daylight 3D',
        type: '3D Elevation',
      },
      {
        src: '/images/services/hd/elevation-01-hd.jpg',
        alt: 'Modern minimalist villa front elevation with stone, wood and lighting',
        caption: '01. Modern Minimalist — Stone, Wood & Crisp Geometry',
        type: '3D Elevation',
      },
      {
        src: '/images/services/hd/elevation-03-hd.jpg',
        alt: 'Modern symmetrical villa front elevation with glass balcony',
        caption: '03. Modern Symmetry — Natural Materials & Detailing',
        type: '3D Elevation',
      },
      {
        src: '/images/services/hd/elevation-07-hd.jpg',
        alt: 'Luxury residential building front elevation illuminated at dusk',
        caption: '07. Luxury Living — Dusk Architectural Facade Lighting',
        type: '3D Elevation',
      },
    ],
    highlights: [
      'Multiple architectural facade options (Minimalist to Luxury)',
      'Daytime & evening exterior lighting 3D renders',
      'Climate-responsive overhangs, jaalis & balcony louvers',
      'Dimensioned working drawings & material specification schedule',
    ],
    materials: [
      'HPL exterior wood cladding & WPC facade louvers',
      'Natural sandstone, slate & exterior texture paints',
      'Toughened glass balcony railings & MS laser-cut screens',
      'IP65 weather-proof architectural facade wall washers',
    ],
  },
  {
    id: 'res-core-house',
    slug: 'core-house-design',
    division: 'residential',
    title: 'Core House Services',
    shortTitle: 'Core House Services',
    subtitle: '2D Architectural Layouts & 3D Isometric Cutaways',
    description:
      'Complete structural and spatial planning — combining Vastu-aligned 2D floor plans, dimensioned CAD blueprints, and photorealistic 3D cutaway house layouts.',
    fullDescription:
      'Before a single wall is built or interior finishes begin, our core house planning locks in optimal room sizes, circulation pathways, natural cross-ventilation, staircases, plumbing shafts, and electrical layouts so every square foot works harder for your family.',
    timeline: '7 – 14 Days Blueprint Pack',
    badge: '2D + 3D Layouts',
    media: [
      {
        src: '/images/services/core-house/core-2d-floorplan.jpg',
        alt: 'Clean 2D architectural floor plan layout for a modern 3BHK villa',
        caption: '2D Architectural Floor Plan & Furniture Zoning',
        type: '2D Layout',
      },
      {
        src: '/images/services/core-house/core-3d-isometric.jpg',
        alt: 'Photorealistic 3D isometric cutaway floor plan of a contemporary home',
        caption: '3D Isometric Cutaway Villa Layout',
        type: '3D Isometric',
      },
    ],
    highlights: [
      'Vastu-harmonized 2D floor plans & room dimension schedules',
      '3D isometric cutaway views for instant spatial clarity',
      'Complete MEP (Electrical, Plumbing & Lighting) layouts',
      'Staircase, balcony, parking & cross-ventilation optimization',
    ],
    materials: [
      'Dimensioned municipal-ready 2D AutoCAD blueprints',
      'Photorealistic 3D isometric interior cutaway models',
      'Structural grid & false-ceiling coordination drawings',
      'Itemized BOQ & material planning specification sheet',
    ],
  },
  {
    id: 'res-false-ceiling',
    slug: 'false-ceiling-design',
    division: 'residential',
    title: 'False Ceiling Services',
    shortTitle: 'False Ceiling',
    subtitle: 'Gypsum, Timber Slatted & Ambient Cove Systems',
    description:
      'Architectural gypsum, geometric LED profile, PVC, and double-height timber ceilings crafted for clean wiring concealment, acoustic calm, and indirect warmth.',
    fullDescription:
      'Ceilings shape the volume and light mood of every room. Our precision-framed Saint-Gobain gypsum ceilings, linear magnetic tracks, curved coves, and slatted wooden features stay crack-free and sag-resistant in Odisha’s coastal climate.',
    timeline: '10 – 18 Days Installation',
    badge: 'Multiple Styles',
    media: [
      {
        src: '/images/services/false-ceiling/ceiling-bedroom-curved-led.jpg',
        alt: 'Curved tray gypsum false ceiling with recessed linear LED profiles, perimeter glow, and warm cove lighting above bedroom',
        caption: 'Curved Tray Gypsum Ceiling with Linear LED Profiles',
        type: 'Completed Photo',
      },
      {
        src: '/images/ourprojects/hotel-white-sand/interior-5.jpg',
        alt: 'High-resolution coffered white gypsum ceiling with timber louvers and crystal chandeliers',
        caption: 'Coffered Gypsum Ceiling, Timber Louvers & Chandeliers',
        type: 'Completed Photo',
      },
      {
        src: '/images/services/false-ceiling/ceiling-living-chandelier-cove.jpg',
        alt: 'Rounded cove false ceiling with tiered crystal chandelier, ceiling fan, and recessed warm downlights in living hall',
        caption: 'Rounded Cove Ceiling with Tiered Crystal Chandelier',
        type: 'Completed Photo',
      },
      {
        src: '/images/services/false-ceiling/ceiling-kitchen-cove.jpg',
        alt: 'Minimal recessed rectangular cove false ceiling with warm perimeter LED lighting above sage green modular kitchen',
        caption: 'Recessed Warm Cove Ceiling for Modular Kitchen',
        type: 'Completed Photo',
      },
      {
        src: '/images/services/false-ceiling/ceiling-brass-trim-cove.jpg',
        alt: 'Curved gypsum false ceiling featuring brushed brass inner trim, warm indirect cove glow, and wooden ceiling fan',
        caption: 'Curved Cove Ceiling with Brushed Brass Trim',
        type: 'Completed Photo',
      },
      {
        src: '/images/services/hd/ceiling-geometric-led-hd.jpg',
        alt: 'Geometric layered gypsum false ceiling with recessed LED strips',
        caption: 'Geometric Multi-Level Gypsum & LED Profile Ceiling',
        type: 'Completed Photo',
      },
    ],
    highlights: [
      'Geometric layered gypsum & shadow-gap minimalist planes',
      'Warm indirect cove lighting & concealed curtain pelmets',
      'Acoustic thermal insulation reducing AC cooling loads',
      'Waterproof & termite-proof PVC ceiling options for balconies',
    ],
    materials: [
      'Saint-Gobain Gyproc moisture-resistant gypsum boards',
      'Rust-proof galvanised GI channel framing systems',
      'Philips / high-CRI LED profiles, COBs & track channels',
      'Fiber joint tapes & crack-free polymer putty finish',
    ],
  },

  // =========================================================================
  // 2. COMMERCIAL INTERIOR DESIGN (8 Categories)
  // =========================================================================
  {
    id: 'com-restaurant',
    slug: 'restaurant-interior-design',
    division: 'commercial',
    title: 'Restaurant Interior Services',
    shortTitle: 'Restaurant Interior',
    subtitle: 'Dining Halls, Cafés, Private Dining & Rooftops',
    description:
      'Inviting restaurant, fine-dining, café counter, and rooftop environments crafted to maximize seating flow, ambience, kitchen efficiency, and repeat guest appeal.',
    fullDescription:
      'From lush ceiling-hung botanical dining rooms and specialty coffee bars to dramatic fine-dining halls and evening rooftop lounges, we design hospitality interiors where lighting, acoustics, and brand storytelling turn every meal into an experience.',
    timeline: '30 – 55 Days Turnkey',
    badge: '12 Multi-Zone Views',
    media: [
      {
        src: '/images/services/restaurant/restaurant-main-hall.jpg',
        alt: 'Main restaurant dining hall with hanging foliage and globe pendant lights',
        caption: 'Main Dining Hall — Botanical Canopy & Globe Lights',
        type: 'Completed Photo',
      },
      {
        src: encodeURI('/images/ourprojects/KORAPUT HOTEL PROJECT 3D/extracted/img-18.jpg'),
        alt: 'High-resolution fine dining hall with timber slat ceiling and brass pendant chandeliers',
        caption: 'Fine Dining Hall — Slatted Timber Ceiling & Brass Lamps',
        type: '3D Render',
      },
      {
        src: encodeURI('/images/ourprojects/KORAPUT HOTEL PROJECT 3D/extracted/img-32.jpg'),
        alt: 'Twilight outdoor rooftop terrace restaurant lounge with warm globe lamps',
        caption: 'Rooftop Terrace Restaurant & Evening Ambience',
        type: 'Rooftop View',
      },
      {
        src: encodeURI('/images/ourprojects/KORAPUT HOTEL PROJECT 3D/extracted/img-25.jpg'),
        alt: 'Contemporary illuminated restaurant bar counter with brass shelving and mirror panels',
        caption: 'Signature Bar & Beverage Counter Lounge',
        type: 'Cafe View',
      },
      {
        src: '/images/services/restaurant/cafe-dining-arches-main.jpg',
        alt: 'Completed boutique café dining hall with backlit jazz art arches, ribbed timber wall, patterned geometric tiles, and floral pendant lamps',
        caption: 'Boutique Dining Hall — Backlit Art Arches & Patterned Tile Floor',
        type: 'Completed Photo',
      },
      {
        src: '/images/services/restaurant/cafe-dining-arch-wall.jpg',
        alt: 'Completed restaurant interior featuring backlit curved arch wall, coffered ceiling panel, brass chandelier, and marble-top tables',
        caption: 'Feature Arch Wall, Coffered Ceiling & Marble Dining Tables',
        type: 'Dining View',
      },
      {
        src: '/images/services/restaurant/cafe-booth-art-arches.jpg',
        alt: 'Cozy upholstered booth seating beside twin illuminated mural arches and patterned accent chairs',
        caption: 'Twin Backlit Mural Arches & Booth Seating Zone',
        type: 'Dining View',
      },
      {
        src: '/images/services/restaurant/cafe-jazz-wall-perspective.jpg',
        alt: 'Side perspective of jazz silhouette backlit arch, fluted wood paneling, linear LED ceiling profile, and marble café tables',
        caption: 'Jazz Mural Alcove, Fluted Timber Panel & Linear Lighting',
        type: 'Cafe View',
      },
      {
        src: '/images/services/restaurant/covered-corridor-mural-dining.jpg',
        alt: 'Covered outdoor restaurant dining gallery with hand-painted food mural, patterned porcelain tiles, and warm pendant lights',
        caption: 'Covered Semi-Outdoor Dining Corridor & Custom Mural Wall',
        type: 'Dining View',
      },
      {
        src: '/images/services/restaurant/outdoor-courtyard-walkway.jpg',
        alt: 'Illuminated stone-paved restaurant walkway linking outdoor dining area to warm indoor hall under evening sky',
        caption: 'Evening Courtyard Walkway & Ambient String Lighting',
        type: 'Completed Photo',
      },
      {
        src: '/images/services/restaurant/outdoor-courtyard-seating.jpg',
        alt: 'Open-air evening restaurant courtyard with exposed brick kitchen kiosk and warm fairy string lights',
        caption: 'Open-Air Courtyard Seating & Brick Serving Kiosk',
        type: 'Rooftop View',
      },
      {
        src: '/images/services/restaurant/outdoor-entrance-string-lights.jpg',
        alt: 'Evening entrance view of outdoor garden restaurant seating illuminated by overhead canopy of warm string lights',
        caption: 'Outdoor Garden Dining Entrance & Fairy Light Canopy',
        type: 'Rooftop View',
      },
    ],
    highlights: [
      'Optimized dining layouts, booth seating & service pathways',
      'Bar/café counters, bakery displays & commercial kitchen flow',
      'Acoustic wall treatments & warm hospitality lighting layers',
      'Indoor, private dining & weather-proof rooftop zones',
    ],
    materials: [
      'Commercial high-traffic porcelain & patterned tiles',
      'Solid timber tables, brass accents & wipe-clean upholstery',
      'Custom decorative pendants, globes & outdoor IP65 lights',
      'Fire-rated acoustic panels & moisture-proof ceiling finishes',
    ],
  },
  {
    id: 'com-spa',
    slug: 'spa-interior-design',
    division: 'commercial',
    title: 'Spa Interior Services',
    shortTitle: 'Spa Interior',
    subtitle: 'Tranquil Therapy Suites, Pedicure & Wellness Zones',
    description:
      'Calming wellness sanctuaries featuring warm indirect lighting, acoustic therapy rooms, luxury pedicure lounges, and serene spa wash stations built for relaxation.',
    fullDescription:
      'Every texture, scent zone, and dimmable cove light in a spa shapes how guests unwind. We design peaceful, hygienic wellness interiors with smooth circulation between reception, treatment cabins, pedicure lounges, and backwash rooms.',
    timeline: '25 – 45 Days Turnkey',
    badge: '3 Wellness Zones',
    media: [
      {
        src: '/images/services/hd/spa-treatment-room-hd.jpg',
        alt: 'Serene warm-lit spa therapy and massage room',
        caption: 'Private Therapy & Massage Treatment Suite',
        type: 'Treatment Suite',
      },
      {
        src: '/images/services/hd/spa-pedicure-lounge-hd.jpg',
        alt: 'Luxury spa pedicure lounge with backlit product shelving',
        caption: 'Luxury Pedicure & Foot Spa Lounge',
        type: 'Wellness Lounge',
      },
      {
        src: '/images/services/hd/spa-hair-wash-hd.jpg',
        alt: 'Warm ergonomic spa hair wash and head therapy section',
        caption: 'Head Spa & Ergonomic Hair Wash Zone',
        type: 'Wash Zone',
      },
    ],
    highlights: [
      'Sound-insulated private massage & therapy cabins',
      'Plumbing-integrated pedicure lounges & foot-bath zones',
      'Soft warm-dim amber lighting & natural wood textures',
      'Moisture-resistant finishes & backlit retail display shelving',
    ],
    materials: [
      'Moisture-resistant WPC flutes & warm timber veneers',
      'Anti-skid natural matte stone & seamless wall finishes',
      'Hidden warm 2700K LED strips & curved backlit mirrors',
      'Concealed hot/cold plumbing & quiet exhaust systems',
    ],
  },
  {
    id: 'com-salon',
    slug: 'salon-interior-design',
    division: 'commercial',
    title: 'Salon Interior Services',
    shortTitle: 'Salon Interior',
    subtitle: 'Luxury Parlours, Styling Stations & Manicure Bars',
    description:
      'Glamorous, high-efficiency salon and parlour interiors showcasing curved fluted reception desks, arched backlit styling mirrors, manicure bars, and 3D backwash bays.',
    fullDescription:
      'From flagship unisex salons to boutique beauty studios (featured directly from our AVENR Salon & Spa portfolio project), we deliver flawless mirror lighting for true color accuracy, durable styling stations, and Instagram-worthy reception zones.',
    timeline: '25 – 40 Days Turnkey',
    badge: '4 Multi-Zone Views',
    media: [
      {
        src: '/images/services/salon/salon-avenr-main.jpg',
        alt: 'AVENR luxury salon reception desk with fluted wood wall and styling chairs',
        caption: 'AVENR Salon Reception & Curved Styling Lounge',
        type: 'Main View',
      },
      {
        src: '/images/services/hd/salon-hair-styling-hd.jpg',
        alt: 'Arched backlit mirrors at luxury hair styling stations',
        caption: 'Arched Backlit Hair Styling Stations',
        type: 'Styling Zone',
      },
      {
        src: '/images/services/hd/salon-manicure-hd.jpg',
        alt: 'Marble and gold salon manicure bar with floating polish shelves',
        caption: 'Marble & Brass Manicure Bar',
        type: 'Manicure Area',
      },
      {
        src: '/images/kalyan/assets/my3-DfYMVO0a.png',
        alt: '3D rendering of modern commercial salon hair wash station',
        caption: 'Commercial Salon Backwash Station 3D Render',
        type: '3D View',
      },
    ],
    highlights: [
      'Signature curved fluted reception desks & product displays',
      'High-CRI (>95) backlit styling mirrors for true color work',
      'Dedicated manicure, bridal, styling & hair-wash zoning',
      'Chemical-resistant counters & hidden power cord outlets',
    ],
    materials: [
      'Calacatta marble-look vitrified slabs & brass trims',
      'Fluted acoustic timber panelling & curved acrylic backdrops',
      'Waterproof vanity tops & stainless styling trolleys',
      'Commercial high-sheen scratch-proof flooring',
    ],
  },
  {
    id: 'com-school',
    slug: 'school-interior-design',
    division: 'commercial',
    title: 'School Interior Services',
    shortTitle: 'School Interior',
    subtitle: 'Classrooms, Libraries & 3D Campus Wing Planning',
    description:
      'Safe, sunlit, and inspiring educational interiors — covering ergonomic classrooms, collaborative libraries, stepped reading amphitheaters, and 3D wing layouts.',
    fullDescription:
      'Thoughtfully planned educational environments improve focus, comfort, and student engagement. We design durable, daylight-rich classrooms, acoustic wooden ceilings, creative libraries, and clear corridor sightlines backed by 3D isometric space planning.',
    timeline: '35 – 65 Days Turnkey',
    badge: '3D + Concept Views',
    media: [
      {
        src: '/images/services/school/school-classroom.jpg',
        alt: 'Bright modern school classroom with warm oak desks and acoustic ceiling slats',
        caption: 'Daylight-Rich Smart Classroom & Acoustic Ceiling',
        type: 'Classroom',
      },
      {
        src: '/images/services/school/school-library.jpg',
        alt: 'Contemporary school library with curved oak bookshelves and stepped seating',
        caption: 'Collaborative Library & Reading Amphitheater',
        type: 'Library Commons',
      },
      {
        src: '/images/services/school/school-3d-isometric.jpg',
        alt: '3D architectural isometric layout of a modern school wing',
        caption: '3D Isometric School Wing & Corridor Planning',
        type: '3D Isometric',
      },
    ],
    highlights: [
      'Ergonomic age-appropriate seating & glare-free lighting',
      'Acoustic slatted ceilings & pinboard walls for classrooms',
      'Interactive libraries, stepped amphitheaters & activity hubs',
      'Rounded safety edges, easy-clean surfaces & 3D wing layouts',
    ],
    materials: [
      'Commercial-grade terrazzo & anti-skid vinyl flooring',
      'Solid oak / laminated scratch-resistant classroom furniture',
      'Acoustic timber baffles & low-VOC washable wall paints',
      'Abundant daylight glazing with heat-reflective shading',
    ],
  },
  {
    id: 'com-industrial',
    slug: 'industrial-interior-design',
    division: 'commercial',
    title: 'Industrial Interior Services',
    shortTitle: 'Industrial Interior',
    subtitle: 'Loft Studios, Mezzanines & Experience Centers',
    description:
      'Bold architectural industrial spaces pairing exposed steel trusses, polished concrete, warm timber slats, glass viewing walls, and 3D mezzanine layouts.',
    fullDescription:
      'Built for manufacturing offices, creative tech lofts, engineering headquarters, and factory experience centers, our industrial interiors celebrate raw structural honesty softened with acoustic warmth, ergonomic lighting, and seamless viewing galleries.',
    timeline: '35 – 60 Days Turnkey',
    badge: '3D + Concept Views',
    media: [
      {
        src: '/images/services/industrial/industrial-studio-office.jpg',
        alt: 'Double-height industrial creative office with exposed steel beams and concrete',
        caption: 'Double-Height Industrial Studio & Steel Mezzanine',
        type: 'Industrial Loft',
      },
      {
        src: '/images/services/industrial/industrial-experience-center.jpg',
        alt: 'Modern industrial facility experience center overlooking clean workspace',
        caption: 'Factory Experience Center & Glass Viewing Lounge',
        type: 'Facility Lounge',
      },
      {
        src: '/images/services/industrial/industrial-3d-cutaway.jpg',
        alt: '3D architectural cutaway view of an industrial double-height interior',
        caption: '3D Industrial Mezzanine & Open Floor Cutaway',
        type: '3D Cutaway',
      },
    ],
    highlights: [
      'Double-height structural steel mezzanines & loft zoning',
      'Glass acoustic viewing corridors overlooking factory floors',
      'Exposed ducting, linear pendants & balanced task lighting',
      '3D cutaway visualization before fabrication begins',
    ],
    materials: [
      'Powder-coated MS structural steel & black glass frames',
      'Micro-topped polished concrete & heavy-duty epoxy floors',
      'Warm exposed brick cladding & acoustic ceiling baffles',
      'Solid oak worktables & industrial linear LED fixtures',
    ],
  },
  {
    id: 'com-hotel',
    slug: 'hotel-interior-design',
    division: 'commercial',
    title: 'Hotel Interior Services',
    shortTitle: 'Hotel Interior',
    subtitle: 'Receptions, Lobby Lounges, Suites & 3D Elevations',
    description:
      'End-to-end boutique hotel design — spanning illuminated exterior 3D elevations, grand double-height receptions, lobby lounges, corridors, and luxury guest suites.',
    fullDescription:
      'Proven across landmark hospitality projects like Hotel White Sands (Puri) and Balkrishna Palace (Koraput), we deliver cohesive guest journeys from the first facade impression through reception, corridors, dining, and serene guest rooms.',
    timeline: '45 – 90 Days Turnkey',
    badge: '3D + Real Hotels',
    media: [
      {
        src: '/images/services/hotel/hotel-reception-main.jpg',
        alt: 'Luxury hotel reception desk with world clock wall and wood slats',
        caption: 'Signature Hotel Reception & World-Clock Feature Wall',
        type: 'Reception',
      },
      {
        src: '/images/ourprojects/hotel-white-sand/3d-hero.jpg',
        alt: 'Hotel White Sands Puri 3D exterior front elevation render',
        caption: 'Hotel White Sands, Puri — 3D Exterior Elevation',
        type: '3D Elevation',
      },
      {
        src: '/images/ourprojects/hotel-white-sand/interior-1.jpg',
        alt: 'Real completed boutique hotel lobby lounge with green Chesterfield sofas',
        caption: 'Hotel White Sands — Completed Lobby Waiting Lounge',
        type: 'Lobby Lounge',
      },
      {
        src: '/images/ourprojects/hotel-white-sand/interior-4.jpg',
        alt: 'Double-height oceanfront hotel lobby overlooking the sea',
        caption: 'Double-Height Oceanfront Hotel Glass Atrium',
        type: 'Lobby Lounge',
      },
      {
        src: '/images/ourprojects/hotel-white-sand/interior-8.jpg',
        alt: 'Completed illuminated hotel guest corridor with warm wood paneling',
        caption: 'Completed Illuminated Guest Suite Corridor',
        type: 'Corridor',
      },
    ],
    highlights: [
      'Illuminated exterior hotel elevations & arrival canopies',
      'Grand front-desk receptions, waiting lounges & spiritual corners',
      'Luxury suite layouts, durable wardrobes & ambient corridors',
      'Acoustic guest-room doors, fire compliance & MEP planning',
    ],
    materials: [
      'Italian marble, commercial BWR ply & veneer panelling',
      'Custom brass chandeliers, wall sconces & hospitality textiles',
      'Heavy-duty hotel carpets & scratch-resistant suite doors',
      'High-spec sanitary fittings & smart keycard lighting control',
    ],
  },
  {
    id: 'com-office',
    slug: 'office-interior-design',
    division: 'commercial',
    title: 'Office Interior Services',
    shortTitle: 'Office Interior',
    subtitle: 'Corporate Receptions, Cabins & Open Workstations',
    description:
      'High-productivity corporate interiors featuring walnut fluted receptions, acoustic director cabins, glass-partitioned meeting rooms, and ergonomic workstation bays.',
    fullDescription:
      'We architect workplaces that reflect brand prestige and boost everyday team performance — optimizing daylight access, acoustic privacy, cable-free meeting tables, executive cabins, and welcoming visitor foyers.',
    timeline: '25 – 50 Days Turnkey',
    badge: '4 Workspace Views',
    media: [
      {
        src: '/images/services/office/office-kds-reception.jpg',
        alt: 'Kalyan Design Studio walnut fluted office reception and marble counter',
        caption: 'KDS Flagship Office Reception & Brand Feature Wall',
        type: 'Reception',
      },
      {
        src: encodeURI('/images/ourprojects/Dinesh sir 3D work Sundargarh/2.webp'),
        alt: 'High-resolution executive director cabin wall with slatted wood ceiling and backlit shelves',
        caption: 'Executive Cabin — Timber Slat Ceiling & Feature Shelving',
        type: 'Executive Cabin',
      },
      {
        src: '/images/services/hd/office-executive-cabin-hd.jpg',
        alt: 'Executive manager cabin with warm timber slat ceiling',
        caption: 'Director Desk & Acoustic Timber Cabin',
        type: 'Executive Cabin',
      },
      {
        src: '/images/services/hd/office-workstations-hd.jpg',
        alt: 'Modern open-plan office workstation bay with daylight windows',
        caption: 'Open-Plan Ergonomic Workstation Floor',
        type: 'Workstations',
      },
      {
        src: '/images/services/hd/office-modern-reception-hd.jpg',
        alt: 'Minimalist corporate reception foyer overlooking city skyline',
        caption: 'Minimalist Corporate Reception & Lounge Foyer',
        type: 'Corporate Foyer',
      },
    ],
    highlights: [
      'Brand-defining reception desks & visitor waiting lounges',
      'Sound-insulated executive cabins & conference boardrooms',
      'Ergonomic open-plan workstations with concealed data cabling',
      'Balanced glare-free focus lighting & glass partition systems',
    ],
    materials: [
      'Toughened fluted & clear acoustic glass partitions',
      'Commercial modular desks, BWR joinery & walnut louvers',
      'Acoustic ceiling tiles, carpets & anti-glare LED panels',
      'Legrand / Schneider structured electrical & data raceways',
    ],
  },
  {
    id: 'com-hospital',
    slug: 'hospital-clinic-interior-design',
    division: 'commercial',
    title: 'Hospital & Clinic Interior Services',
    shortTitle: 'Hospital & Clinic',
    subtitle: 'Receptions, OPD Rooms, Patient Suites & Pharmacies',
    description:
      'Hygienic, patient-centric healthcare interiors designed for smooth clinical workflow, calm waiting environments, clear wayfinding, and easy-to-sanitize durability.',
    fullDescription:
      'Featured directly from our portfolio healthcare spread — we design modern hospitals, diagnostic centers, dental/specialty clinics, OPD consultation rooms, patient IPD suites, pharmacies, and laboratories that lower patient stress and support medical staff efficiency.',
    timeline: '35 – 60 Days Turnkey',
    badge: 'Healthcare Specialist',
    media: [
      {
        src: '/images/services/other-commercial/hospital-reception.jpg',
        alt: 'Modern hospital reception desk with wayfinding signage and waiting area',
        caption: 'Main Hospital Reception, Wayfinding & Patient Waiting Area',
        type: 'Healthcare',
      },
      {
        src: '/images/services/hd/office-modern-reception-hd.jpg',
        alt: 'Clean minimalist clinic reception foyer and visitor seating lounge',
        caption: 'Minimalist Clinic Reception & Visitor Seating Lounge',
        type: 'Reception',
      },
      {
        src: '/images/services/hd/bathroom-vanity-hd.jpg',
        alt: 'Hygienic modern washroom vanity and tall concealed medical storage',
        caption: 'Hygienic Washroom, Backlit Mirror & Concealed Storage',
        type: 'Completed Photo',
      },
    ],
    highlights: [
      'OPD consultation rooms, IPD patient suites & waiting lounges',
      'Pharmacy counters, diagnostic labs & clear wayfinding signage',
      'Anti-bacterial, stain-resistant & easy-sanitize surfaces',
      'Calm warm lighting, acoustic privacy & accessible circulation',
    ],
    materials: [
      'Anti-bacterial hygienic wall cladding & seamless vinyl/tile',
      'Medical-grade laminate joinery & easy-clean quartz counters',
      'Warm glare-free recessed LED lighting & sound insulation',
      'Durable ergonomic commercial seating & stainless fixtures',
    ],
  },
  {
    id: 'com-showroom',
    slug: 'showroom-retail-interior-design',
    division: 'commercial',
    title: 'Showroom & Retail Interior Services',
    shortTitle: 'Showroom & Retail',
    subtitle: 'Car, Bike, Jewellery & Concept Store Displays',
    description:
      'Brand-centric commercial showrooms engineered with dramatic product lighting, modular display vitrines, and inviting customer journeys that turn footfall into sales.',
    fullDescription:
      'Featured directly from our portfolio showroom showcase — we craft high-impact interiors for automobile and motorcycle showrooms, luxury jewellery boutiques, floral/bouquet galleries, and specialty retail stores tailored to highlight every product.',
    timeline: '25 – 50 Days Turnkey',
    badge: '4 Showroom Types',
    media: [
      {
        src: '/images/services/hd/showroom-car-hd.jpg',
        alt: 'Luxury car showroom with sleek linear ceiling lighting',
        caption: 'Automobile Showroom — Linear Ceiling & Display Bay',
        type: 'Auto Showroom',
      },
      {
        src: '/images/services/hd/showroom-bike-hd.jpg',
        alt: 'Dramatic motorcycle showroom interior with track spotlights',
        caption: 'Bike Showroom — Brand-Centric Accent Lighting',
        type: 'Bike Showroom',
      },
      {
        src: '/images/services/hd/showroom-jewellery-hd.jpg',
        alt: 'Luxury jewellery showroom with arched glass displays and chandelier',
        caption: 'Jewellery Boutique — Illuminated Glass Display Counters',
        type: 'Jewellery',
      },
      {
        src: '/images/services/hd/showroom-boutique-shop-hd.jpg',
        alt: 'Modern retail boutique store interior with backlit wooden shelves',
        caption: 'Retail Concept Store — Backlit Modular Shelving',
        type: 'Retail Shop',
      },
    ],
    highlights: [
      'Automobile & motorcycle showrooms with dramatic track lighting',
      'Luxury jewellery, bridal & bouquet boutique display interiors',
      'Modular backlit wall shelving, cash counters & brand focal walls',
      'High-CRI (>95) product spotlights & smooth customer circulation',
    ],
    materials: [
      'High-gloss reflective showroom tiles & dark acoustic ceilings',
      'Toughened lockable jewellery glass vitrines & brass trims',
      'Linear LED ceiling strips, track spots & warm display coves',
      'Custom modular wood/laminate display fixtures & signage',
    ],
  },
  {
    id: 'com-other',
    slug: 'other-commercial-interior-projects',
    division: 'commercial',
    title: 'Other Commercial Interior Projects',
    shortTitle: 'Other Commercial',
    subtitle: 'Reception Areas, Clinics, Studios & Brand Spaces',
    description:
      'Tailored turnkey interiors for specialized commercial spaces — including experiential reception foyers, boutique studios, lounges, and custom business environments.',
    fullDescription:
      'Have a unique commercial requirement beyond standard categories? Kalyan Design Studio designs and executes bespoke reception halls, waiting areas, coaching institutes, wellness studios, and multi-purpose commercial fit-outs with full BOQ clarity.',
    timeline: '25 – 55 Days Turnkey',
    badge: 'Custom Commercial',
    media: [
      {
        src: '/images/services/hd/office-modern-reception-hd.jpg',
        alt: 'Minimalist corporate reception foyer and visitor waiting lounge',
        caption: 'Corporate Reception Foyer & Visitor Waiting Lounge',
        type: 'Reception',
      },
      {
        src: '/images/services/other-commercial/hospital-reception.jpg',
        alt: 'Modern commercial reception desk with clean signage wall',
        caption: 'Service Reception & Wayfinding Signage Wall',
        type: 'Healthcare',
      },
      {
        src: '/images/services/hd/showroom-boutique-shop-hd.jpg',
        alt: 'Warm illuminated retail boutique and display studio interior',
        caption: 'Boutique Studio & Illuminated Display Concept',
        type: 'Retail Shop',
      },
    ],
    highlights: [
      'Reception & waiting areas built for strong first impressions',
      'Boutique studios, coaching hubs & specialty service spaces',
      'Custom signage, acoustic comfort & fire-compliant layouts',
      'Single-point turnkey coordination from 3D concept to handover',
    ],
    materials: [
      'Commercial-grade vitrified tiles, acoustic panels & veneers',
      'Custom reception counters in marble, wood louvers & brass',
      'Toughened glass dividers & structured concealed wiring',
      'High-durability washable paints & brand lighting features',
    ],
  },
];

export const RESIDENTIAL_SERVICES = PORTFOLIO_SERVICES.filter(
  (s) => s.division === 'residential'
);

export const COMMERCIAL_SERVICES = PORTFOLIO_SERVICES.filter(
  (s) => s.division === 'commercial'
);

// =========================================================================
// DETAILED 7-PILLAR PORTFOLIO CATEGORIZATION (Matching Portfolio Page 03)
// =========================================================================
export interface ServicePillar {
  id: string;
  number: string;
  title: string;
  accentWord: string;
  icon: 'home' | 'building' | 'compass' | 'wrench' | 'sofa' | 'lightbulb' | 'sparkles';
  image: string;
  imageAlt: string;
  items: string[];
  targetHref: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'pillar-residential',
    number: '01',
    title: 'Residential',
    accentWord: 'Interior Services',
    icon: 'home',
    image: '/images/services/living-room/living-hero-tv-wall.jpg',
    imageAlt: 'Residential living room interior by Kalyan Design Studio',
    items: [
      'Living Room Services',
      'Bedroom Services',
      'Modular & Custom Kitchens',
      'Bathroom & Wash Area Services',
      'Dining Spaces',
      'Balcony & Terrace Services',
      'Front Elevation Services',
      'Core House Services (2D/3D)',
      'False Ceiling & Lighting',
      'Wardrobes & Storage Solutions',
    ],
    targetHref: '#residential-interior-design',
  },
  {
    id: 'pillar-commercial',
    number: '02',
    title: 'Commercial',
    accentWord: 'Interior Services',
    icon: 'building',
    image: '/images/services/salon/salon-avenr-main.jpg',
    imageAlt: 'Commercial salon and retail interior by Kalyan Design Studio',
    items: [
      'Salons & Spas',
      'Cafés & Restaurants',
      'Hotels & Hospitality',
      'Offices & Workspaces',
      'Hospitals & Clinics',
      'Retail Stores & Showrooms',
      'Schools & Institutions',
      'Industrial Facilities',
      'Reception & Waiting Areas',
    ],
    targetHref: '#commercial-interior-design',
  },
  {
    id: 'pillar-design-planning',
    number: '03',
    title: 'Design &',
    accentWord: 'Planning',
    icon: 'compass',
    image: '/images/services/core-house/core-3d-isometric.jpg',
    imageAlt: '3D isometric space planning and layout design',
    items: [
      'Space Planning & Layout Design',
      '2D Drawings & Technical Layouts',
      '3D Visualization & Rendering',
      'Mood Boards & Concept Development',
      'Color & Theme Consultation',
    ],
    targetHref: '#core-house-design',
  },
  {
    id: 'pillar-execution-turnkey',
    number: '04',
    title: 'Execution &',
    accentWord: 'Turnkey',
    icon: 'wrench',
    image: '/images/ourprojects/kaushik-house/3d-hero.jpg',
    imageAlt: 'Completed turnkey villa execution by Kalyan Design Studio',
    items: [
      'Complete Project Execution',
      'Site Supervision',
      'Civil Work & Renovation',
      'Electrical & Plumbing Work',
      'Flooring & Tiling',
      'Painting & Polishing',
      'Wall Treatments & Wallpapers',
    ],
    targetHref: '#consultation',
  },
  {
    id: 'pillar-custom-detail',
    number: '05',
    title: 'Custom &',
    accentWord: 'Detail Work',
    icon: 'sofa',
    image: encodeURI('/images/ourprojects/DEBABRATA SIR SITE/extracted/img-13.jpg'),
    imageAlt: 'Custom modular kitchen cabinetry and woodwork',
    items: [
      'Custom Furniture Design',
      'Modular Furniture',
      'Carpentry & Woodwork',
      'Glass & Metal Work',
      'Decorative Elements',
    ],
    targetHref: '#modular-kitchen-design',
  },
  {
    id: 'pillar-lighting-styling',
    number: '06',
    title: 'Lighting &',
    accentWord: 'Styling',
    icon: 'lightbulb',
    image: '/images/ourprojects/hotel-white-sand/interior-5.jpg',
    imageAlt: 'Architectural false ceiling and decorative chandelier lighting',
    items: [
      'Ambient, Task & Accent Lighting',
      'Decorative Lighting',
      'Curtains & Soft Furnishings',
      'Wall Art & Accessories',
      'Indoor Plants & Styling',
    ],
    targetHref: '#false-ceiling-design',
  },
  {
    id: 'pillar-specialized',
    number: '07',
    title: 'Specialized',
    accentWord: 'Services',
    icon: 'sparkles',
    image: '/images/ourprojects/kaushik-house/interior-1.jpg',
    imageAlt: 'Luxury bespoke master suite interior styling',
    items: [
      'Vastu-Based Design (if required)',
      'Budget Planning & Optimization',
      'Renovation & Makeovers',
      'Luxury Interior Styling',
      'Minimal & Modern Concepts',
    ],
    targetHref: '#bedroom-design',
  },
];

// =========================================================================
// 7-STEP PROCESS (Matching Portfolio Page 10 / Slide 19)
// =========================================================================
export interface DetailedProcessStep {
  number: string;
  title: string;
  description: string;
}

export const DETAILED_PROCESS_STEPS: DetailedProcessStep[] = [
  {
    number: '01',
    title: 'Consultation & Brief',
    description: 'We listen, understand your needs, lifestyle, and vision to create the right roadmap.',
  },
  {
    number: '02',
    title: 'Concept & Design',
    description: 'Our team creates innovative concepts, 2D layouts, and 3D visuals tailored to your space.',
  },
  {
    number: '03',
    title: 'Planning & Estimation',
    description: 'We finalize the design, material palette, timeline, and provide a detailed itemized quote.',
  },
  {
    number: '04',
    title: 'Execution & Management',
    description: 'Our experts manage every detail on-site with skilled execution and regular updates.',
  },
  {
    number: '05',
    title: 'Finishing & Installation',
    description: 'Quality checks, finishes, and modular installations are completed with precision and care.',
  },
  {
    number: '06',
    title: 'Quality Check & Review',
    description: 'We conduct a thorough multi-point inspection to ensure every corner is perfect.',
  },
  {
    number: '07',
    title: 'Handover & Aftercare',
    description: 'We hand over your dream space and remain with you for continued aftercare support.',
  },
];

// =========================================================================
// SERVICE PARTNERS (Matching Portfolio Page 09 / Slide 18)
// =========================================================================
export const SERVICE_PARTNERS: { name: string; category: string; logo: string }[] = [
  { name: 'Greenply', category: 'Marine Plywood', logo: '/images/partners/greenply.png' },
  { name: 'CenturyPly', category: 'Plywood & Laminates', logo: '/images/partners/centuryply.png' },
  { name: 'Fevicol', category: 'Adhesives', logo: '/images/partners/fevicol.png' },
  { name: 'Godrej', category: 'Locking Systems', logo: '/images/partners/godrej.png' },
  { name: 'Häfele', category: 'Hardware', logo: '/images/partners/hafele.png' },
  { name: 'Asian Paints', category: 'Paints & Finishes', logo: '/images/partners/asian-paints.png' },
  { name: 'Saint-Gobain', category: 'Gypsum & Glass', logo: '/images/partners/saint-gobain.png' },
  { name: 'Jaquar', category: 'Bath & Lighting', logo: '/images/partners/jaquar.png' },
  { name: 'Cera', category: 'Sanitaryware & Tiles', logo: '/images/partners/cera.png' },
  { name: 'Ebco', category: 'Modular Fittings', logo: '/images/partners/ebco.png' },
  { name: 'Hettich', category: 'Precision Hinges', logo: '/images/partners/hettich.png' },
  { name: 'KAFF', category: 'Kitchen Appliances', logo: '/images/partners/kaff.png' },
  { name: 'Legrand', category: 'Electricals', logo: '/images/partners/legrand.png' },
  { name: 'Schneider Electric', category: 'Switchgear', logo: '/images/partners/schneider-electric.png' },
  { name: 'Philips Lighting', category: 'LED & Luminaires', logo: '/images/partners/philips-lighting.png' },
  { name: 'Polycab', category: 'Wiring & Cables', logo: '/images/partners/polycab.png' },
  { name: 'Tata Pravesh', category: 'Steel Doors', logo: '/images/partners/tata-pravesh.png' },
  { name: 'UltraTech Cement', category: 'Construction', logo: '/images/partners/ultratech-cement.png' },
  { name: 'Anchor by Panasonic', category: 'Electricals', logo: '/images/partners/anchor-panasonic.png' },
  { name: 'Sylvánply', category: 'Engineered Ply', logo: '/images/partners/sylvanply.png' },
];
