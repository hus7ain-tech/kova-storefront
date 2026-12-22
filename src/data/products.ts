import type {
  CustomerReview,
  EngineeringPillar,
  Product,
} from "@/types/store";

export const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1590212151175-e58edd96185b?auto=format&fit=crop&w=1600&q=85";

export const BANNER_IMAGE_URL =
  "https://images.unsplash.com/photo-1666634157070-6fd830fb5672?auto=format&fit=crop&w=1600&q=85";

export const PRODUCTS: Product[] = [
  {
    id: "kova-monolith-75",
    name: "KOVA Monolith 75% Mechanical Keyboard",
    category: "Workspace",
    price: 249,
    rating: 4.9,
    reviewCount: 418,
    badge: "Best Seller",
    finishes: [
      { name: "Matte Black", hex: "#18181B" },
      { name: "Raw Titanium", hex: "#A1A1AA" },
      { name: "Anodized Slate", hex: "#334155" },
    ],
    shortDescription:
      "Gasket-mounted 75% mechanical instrument CNC-milled from a single billet of 6061 aluminum with tri-mode wireless polling.",
    specs: [
      "Solid 1.9 kg bead-blasted 6061-T6 aluminum chassis",
      "Hot-swappable PCB with QMK/VIA & 1000Hz tri-mode RF",
      "Pre-lubed tactile linear switches + PBT dye-sub keycaps",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1635987391914-cb84b567e68f?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "aero-laptop-riser",
    name: "Aero-Machined Aluminum Laptop Riser",
    category: "Workspace",
    price: 129,
    rating: 4.8,
    reviewCount: 274,
    badge: "New",
    finishes: [
      { name: "Raw Titanium", hex: "#A1A1AA" },
      { name: "Matte Black", hex: "#18181B" },
      { name: "Anodized Slate", hex: "#334155" },
    ],
    shortDescription:
      "Zero-flex folding ergonomic elevation stand engineered with precision stainless friction hinges and micro-suction base pads.",
    specs: [
      "CNC-milled aerospace aluminum spine, 4mm plate gauge",
      "Stepless tension hinge supporting 13\" to 16\" laptops",
      "Folds completely flat to 8mm for slim sleeve transit",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1623251606108-512c7c4a3507?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "apex-desk-mat",
    name: "Apex Wool & Leather Desk Mat",
    category: "Workspace",
    price: 79,
    rating: 4.9,
    reviewCount: 312,
    finishes: [
      { name: "Matte Black", hex: "#18181B" },
      { name: "Anodized Slate", hex: "#334155" },
      { name: "Warm Bronze", hex: "#CB9D76" },
    ],
    shortDescription:
      "Architectural desk surface uniting vegetable-tanned full-grain leather with acoustic 3mm merino wool felt damping.",
    specs: [
      "Dual-layer German merino wool + full-grain hide edge",
      "Integrated recessed aluminum channel for stylus & clips",
      "800 × 350mm calibrated footprint with non-slip backing",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1650394923482-a0d03ffb2512?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "nomad-tech-sling-4l",
    name: "Nomad Ballistic Tech Sling (4L)",
    category: "Carry",
    price: 135,
    rating: 4.9,
    reviewCount: 506,
    badge: "Best Seller",
    finishes: [
      { name: "Matte Black", hex: "#18181B" },
      { name: "Anodized Slate", hex: "#334155" },
      { name: "Obsidian Olive", hex: "#3F4A3C" },
    ],
    shortDescription:
      "Weatherproof 4-liter everyday carry sling constructed from 1680D CORDURA ballistic nylon with magnetic Fidlock hardware.",
    specs: [
      "1680D waterproof ballistic weave + YKK AquaGuard zips",
      "Quick-release anodized aluminum & Fidlock V-Buckle strap",
      "Suspended padded bay fits 11\" tablets + mirrorless cameras",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1794843620165-04dd6c3be5bf?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "carbon-cable-organizer",
    name: "Carbon Hard-Shell Cable Organizer",
    category: "Carry",
    price: 58,
    rating: 4.7,
    reviewCount: 189,
    finishes: [
      { name: "Matte Black", hex: "#18181B" },
      { name: "Anodized Slate", hex: "#334155" },
    ],
    shortDescription:
      "Compression-molded polycarbonate tech folio featuring high-tension woven retention grids for chargers, SSDs, and cords.",
    specs: [
      "Crush-resistant EVA & matte carbon weave outer shell",
      "180° clamshell layout with dual magnetic mesh pockets",
      "Dedicated pass-through port for on-the-go power banks",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1634839763121-58fcfed2a94a?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "titanium-bolt-pen",
    name: "Grade-5 Titanium Bolt-Action Pen",
    category: "Carry",
    price: 89,
    rating: 5.0,
    reviewCount: 231,
    badge: "Limited",
    finishes: [
      { name: "Matte Black", hex: "#18181B" },
      { name: "Raw Titanium", hex: "#A1A1AA" },
      { name: "Warm Bronze", hex: "#CB9D76" },
    ],
    shortDescription:
      "Micro-grooved everyday writing instrument turned from solid Ti-6Al-4V bar stock with zero-play J-slot bolt action.",
    specs: [
      "Turned Grade-5 titanium body with 0.02mm seam tolerance",
      "DLC-coated stainless clip & crisp J-channel bolt cam",
      "Accepts universal Parker G2 pressurized ink cartridges",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "flux-qi2-dock",
    name: "Flux 3-in-1 Qi2 MagSafe Dock",
    category: "Power & Audio",
    price: 145,
    rating: 4.8,
    reviewCount: 342,
    badge: "New",
    finishes: [
      { name: "Raw Titanium", hex: "#A1A1AA" },
      { name: "Matte Black", hex: "#18181B" },
      { name: "Anodized Slate", hex: "#334155" },
    ],
    shortDescription:
      "Weighted machined-zinc and aluminum charging pedestal delivering official 15W Qi2 magnetic alignment across three devices.",
    specs: [
      "Qi2-certified 15W fast magnetic array + 5W watch puck",
      "680g tungsten-weighted base enables one-handed undock",
      "Braided 2m USB-C PD cable & 45W GaN adapter included",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1615526674830-9247965327ff?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "pulse-studio-anc",
    name: "Pulse Studio ANC Headphones",
    category: "Power & Audio",
    price: 329,
    rating: 4.9,
    reviewCount: 295,
    badge: "Best Seller",
    finishes: [
      { name: "Matte Black", hex: "#18181B" },
      { name: "Raw Titanium", hex: "#A1A1AA" },
      { name: "Anodized Slate", hex: "#334155" },
    ],
    shortDescription:
      "Reference closed-back wireless headphones pairing 40mm beryllium-coated drivers with adaptive hybrid noise cancellation.",
    specs: [
      "Anodized aluminum yokes with replaceable lambskin pads",
      "45-hour battery endurance + lossless USB-C DAC audio mode",
      "Hybrid 6-mic ANC array attenuating up to 42dB ambient noise",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1628329567705-f8f7150c3cff?auto=format&fit=crop&w=1400&q=85",
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    index: "01",
    eyebrow: "Aerospace-Grade 6061 Aluminum",
    title: "Milled From Solid Billet.",
    description:
      "Every KOVA keyboard housing, riser spine, and charging dock begins as a certified 6061-T6 aluminum block—subtractively CNC-machined for zero-flex rigidity and thermal dissipation.",
    highlights: [
      "5-Axis CNC Precision — Machined to ±0.02mm dimensional tolerances across all mating edges.",
      "Type-III Hard Anodizing — Micro-ceramic surface seal resists scratches, oxidation, and palm wear.",
      "Bead-Blasted Finish — Fine 220-grit glass-media texture delivers a dry, velvety tactile feel.",
      "Zero Plastic Shells — Structural chassis built to stay rigid and serviceable for over a decade.",
    ],
    steps: ["Billet Selection", "5-Axis Milling", "Type-III Anodize"],
    imageUrl:
      "https://images.unsplash.com/photo-1666634157070-6fd830fb5672?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Macro view of CNC machined brushed aluminum hardware",
  },
  {
    index: "02",
    eyebrow: "Weatherproof Ballistic Nylon",
    title: "Armored Against Transit.",
    description:
      "Built for unpredictable commutes and international flight decks, our carry line combines 1680D ballistic nylon with welded seams and CNC-finished magnetic hardware.",
    highlights: [
      "1680D Ballistic Weave — High-tenacity dual-ply filament nylon engineered to resist tearing.",
      "DWR Carbonate Coating — Hydrophobic backing sheds rain, coffee spills, and urban grime.",
      "YKK AquaGuard Seals — Polyurethane-laminated zippers lock moisture out of sensitive electronics.",
      "Fidlock Magnetic Buckles — Blind one-handed strap actuation tested past 50,000 release cycles.",
    ],
    steps: ["Laser Patterning", "Bar-Tack Stitching", "Hydrostatic Test"],
    imageUrl:
      "https://images.unsplash.com/photo-1681334922271-0054c7848a5f?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Close-up of weatherproof black ballistic nylon weave and metal hardware",
  },
  {
    index: "03",
    eyebrow: "Modular Magnetic Ecosystem",
    title: "Unified Desk Architecture.",
    description:
      "Workspace clutter disappears when every surface, charger, and organizer shares a calibrated magnetic grid—snapping cleanly into place without adhesives or loose wires.",
    highlights: [
      "Calibrated N52 Arrays — Self-aligning neodymium rings snap docks and trays to exact desk zones.",
      "Recessed Cable Routing — Concealed aluminum channels anchor USB-C leads out of sight.",
      "Acoustic Isolation — Multi-density silicone and merino felt bases absorb desk resonance.",
      "Cross-Device Qi2 Power — Single-cord 45W GaN delivery drives phone, audio, and timepiece at once.",
    ],
    steps: ["Magnetic Alignment", "Concealed Routing", "Instant Undock"],
    imageUrl:
      "https://images.unsplash.com/photo-1615526675221-e763c4ec84f1?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Overhead modular minimalist workspace with wool mat and magnetic accessories",
  },
];

export const REVIEWS: CustomerReview[] = [
  {
    id: "rev-01",
    author: "Daniel Lindqvist",
    initials: "DL",
    role: "Principal Industrial Designer",
    productTag: "KOVA Monolith 75% Mechanical Keyboard",
    rating: 5,
    quote:
      "The anodized surface grain and acoustic thock on the Monolith 75% put custom boutique boards twice its price to shame. Zero ping, rock-solid desk weight.",
  },
  {
    id: "rev-02",
    author: "Nadia Al-Mansoor",
    initials: "NA",
    role: "Staff Systems Architect",
    productTag: "Nomad Ballistic Tech Sling (4L)",
    rating: 5,
    quote:
      "Carried the Nomad Sling through a week of monsoons in Tokyo with my iPad Pro and camera inside. Bone dry, effortless Fidlock clasp, and zero loose threads.",
  },
  {
    id: "rev-03",
    author: "Marcus Chen",
    initials: "MC",
    role: "Audio Post Producer",
    productTag: "Flux 3-in-1 Qi2 MagSafe Dock",
    rating: 5,
    quote:
      "Finally a wireless stand heavy enough that lifting my phone one-handed doesn't drag the entire dock across my desk mat. Machining tolerances are surgical.",
  },
];
