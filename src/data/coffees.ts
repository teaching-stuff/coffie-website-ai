import type {
  BrewRitual,
  CafeEvent,
  CategoryFilterOption,
  CoffeeItem,
  CompassState,
  CraftPillar,
  HeroMetaItem,
  MilkOption,
  NavLink,
  OpeningHours,
} from '../types/coffee';

export const NAV_LINKS: readonly NavLink[] = [
  { href: '#menu', label: 'Unique Brews' },
  { href: '#alchemist', label: 'Flavor Compass' },
  { href: '#craft', label: 'Our Craft' },
  { href: '#rituals', label: 'Brew Methods' },
  { href: '#visit', label: 'Visit Us' },
];

export const FOOTER_LINKS: readonly NavLink[] = [
  { href: '#menu', label: 'Menu' },
  { href: '#alchemist', label: 'Flavor Compass' },
  { href: '#craft', label: 'Philosophy' },
  { href: '#rituals', label: 'Brew Bar' },
  { href: '#visit', label: 'Visit' },
];

export const HERO_META: readonly HeroMetaItem[] = [
  { label: 'Roast Profile', value: 'Small-Batch Drum · Daily' },
  { label: 'House Syrups', value: 'Whole Botanicals & Wild Honey' },
  { label: "Today's Feature", value: 'Smoked Fig & Cardamom Cortado' },
];

export const TASTING_TICKER_NOTES: readonly string[] = [
  'Toasted Black Sesame',
  'Smoked Green Cardamom',
  'Wild Kashmiri Saffron',
  'Yuzu Blossom & Rosemary',
  'Palo Santo Cold Extraction',
  'Toasted Buckwheat Honey',
  'Cacao Husk & Pasilla Chili',
];

export const CATEGORY_FILTERS: readonly CategoryFilterOption[] = [
  { value: 'all', label: 'All Creations' },
  { value: 'signature-hot', label: 'Warm & Velvety' },
  { value: 'botanical-iced', label: 'Botanical Iced' },
  { value: 'slow-pour', label: 'Slow Pour' },
  { value: 'experimental', label: 'Apothecary Lab' },
];

export const DEFAULT_COMPASS: CompassState = {
  temp: 'hot',
  note: 'spiced',
  vibe: 'comfort',
};

export const MILK_OPTIONS: readonly MilkOption[] = [
  { value: 'House Oat Milk', label: 'House Oat Milk (Default)', upcharge: 0 },
  {
    value: 'Roasted Pistachio Milk',
    label: 'Roasted Pistachio Milk (+$1.00)',
    upcharge: 1.0,
  },
  { value: 'Velvet Whole Milk', label: 'Velvet Whole Milk', upcharge: 0 },
  {
    value: 'Toasted Coconut Cream',
    label: 'Toasted Coconut Cream (+$0.75)',
    upcharge: 0.75,
  },
];

export const CRAFT_PILLARS: readonly CraftPillar[] = [
  { value: '100%', label: 'Direct-Trade Micro-Lots' },
  { value: '14', label: 'House Botanical Infusions' },
  { value: '92°C', label: 'Precision Soft-Water Brew' },
];

export const BREW_RITUALS: readonly BrewRitual[] = [
  {
    tag: '01 / VACUUM',
    spec: '94°C · 2:15 min',
    title: 'Halogen Glass Siphon',
    description:
      'Vapor pressure draws water upward into an aromatic glass chamber, producing a tea-like clarity and silky body that lets floral honey and citrus aromatics shine.',
    pairing: 'Wild Lavender & Buckwheat Pour',
  },
  {
    tag: '02 / SAND-HEATED',
    spec: '88°C · 3:40 min',
    title: 'Hot Sand Clay Ibrik',
    description:
      'Finely milled coffee simmered with cracked cardamom and crushed fig in a hand-thrown terracotta pot nestled in glowing hot silica sand for lush, velvety texture.',
    pairing: 'Smoked Cardamom & Fig Cortado',
  },
  {
    tag: '03 / DRIP TOWER',
    spec: '4°C · 14 hrs',
    title: 'Kyoto Slow-Drip Tower',
    description:
      'One icy drop every two seconds percolates through freshly roasted beans and charred palo santo mist, yielding a liqueur-smooth, syrupy cold concentrate with zero bitterness.',
    pairing: 'Palo Santo Cold Brew Float',
  },
];

export const OPENING_HOURS: readonly OpeningHours[] = [
  { days: 'Mon – Thu', hours: '7:30 AM – 6:00 PM' },
  { days: 'Fri – Sat', hours: '8:00 AM – 9:00 PM' },
  { days: 'Sunday', hours: '8:30 AM – 5:00 PM' },
];

export const WEEKLY_EVENTS: readonly CafeEvent[] = [
  {
    title: 'Thursday Slow Vinyl & Decaf Lab',
    details: '6:30 PM · Botanical mocktails, jazz pressings, and spiced hojicha.',
  },
  {
    title: "Saturday Morning Roaster's Table",
    details: '10:00 AM · Guided tasting of three experimental micro-lots.',
  },
];

export const COFFEES: readonly CoffeeItem[] = [
  {
    id: 'smoked-cardamom-fig',
    name: 'Smoked Cardamom & Fig Cortado',
    category: 'signature-hot',
    categoryLabel: 'Warm & Velvety',
    temp: 'hot',
    noteKey: 'spiced',
    vibe: 'comfort',
    price: 6.5,
    accent: '#B85D3B',
    shortDesc:
      'Double ristretto pulled over toasted green cardamom and slow-simmered black mission fig nectar, crowned with silky micro-foam.',
    notes: ['Toasted Cardamom', 'Warm Fig Jam', 'Dark Caramel'],
    profile: { body: 86, sweetness: 64, spice: 88, brightness: 35 },
    origin: 'Ethiopia Guji & Guatemala Huehuetenango',
    method: '9-Bar Lever Espresso + Cast-Iron Spice Infusion',
    story:
      'We dry-toast whole green cardamom pods until fragrant, crack them into hot raw honey and ripe mission figs, and fold the syrup into a syrupy double ristretto served in pre-warmed speckled clay.',
  },
  {
    id: 'black-sesame-rice',
    name: 'Black Sesame & Toasted Rice Velvet Latte',
    category: 'signature-hot',
    categoryLabel: 'Warm & Velvety',
    temp: 'hot',
    noteKey: 'nutty',
    vibe: 'comfort',
    price: 7.0,
    accent: '#3B302C',
    shortDesc:
      'Stone-ground roasted black sesame paste and genmaicha-steeped oat milk swirled with single-origin espresso for a nutty, cloud-soft finish.',
    notes: ['Roasted Sesame', 'Popped Brown Rice', 'Velvet Cocoa'],
    profile: { body: 92, sweetness: 58, spice: 22, brightness: 28 },
    origin: 'Brazil Mogiana & Colombia Huila',
    method: 'Double Espresso + Stone-Milled Sesame Cream',
    story:
      'Inspired by warm winter grain porridges, our house oat milk is steeped with toasted Japanese brown rice before being steamed into a charcoal-marbled latte with deep halva-like richness.',
  },
  {
    id: 'yuzu-espresso-tonic',
    name: 'Yuzu Blossom Espresso Tonic',
    category: 'botanical-iced',
    categoryLabel: 'Botanical Iced',
    temp: 'iced',
    noteKey: 'bright',
    vibe: 'bold',
    price: 6.75,
    accent: '#D49A4A',
    shortDesc:
      'Bright washed Kenyan espresso floated gently over chilled botanical quinine tonic, cold-pressed yuzu juice, and a smacked rosemary sprig.',
    notes: ['Sparkling Yuzu', 'Garden Rosemary', 'Red Currant'],
    profile: { body: 44, sweetness: 48, spice: 35, brightness: 96 },
    origin: 'Kenya Nyeri SL28 Washed',
    method: 'Flash-Chilled Espresso over Hand-Carved Ice',
    story:
      'Built in three luminous layers: aromatic cinchona-bark tonic, freshly pressed Japanese yuzu, and a juicy Kenyan shot that tastes like sun-warmed citrus groves.',
  },
  {
    id: 'saffron-brown-butter',
    name: 'Saffron Honey & Brown Butter Flat White',
    category: 'signature-hot',
    categoryLabel: 'Warm & Velvety',
    temp: 'hot',
    noteKey: 'rich',
    vibe: 'comfort',
    price: 7.25,
    accent: '#C98A32',
    shortDesc:
      'Golden threads of Kashmiri saffron bloomed in wildflower honey and nutty browned butter essence, folded beneath a luminous flat white.',
    notes: ['Kashmiri Saffron', 'Noisette Butter', 'Golden Honey'],
    profile: { body: 84, sweetness: 78, spice: 52, brightness: 40 },
    origin: 'Costa Rica Tarrazú Honey Process',
    method: 'Ristretto Pull + Saffron Blossom Steep',
    story:
      'A cup that tastes like afternoon sunlight. Saffron threads steep overnight in raw mountain honey, pairing effortlessly with the pastry-like sweetness of honey-processed Costa Rican beans.',
  },
  {
    id: 'palo-santo-cold-brew',
    name: 'Palo Santo Cold Brew Float',
    category: 'experimental',
    categoryLabel: 'Apothecary Lab',
    temp: 'iced',
    noteKey: 'spiced',
    vibe: 'bold',
    price: 7.5,
    accent: '#6F4E37',
    shortDesc:
      'Fourteen-hour Kyoto slow-drip cold brew kissed with fragrant palo santo wood smoke and topped with salted smoked-vanilla oat cream.',
    notes: ['Sacred Wood Smoke', 'Salted Vanilla', 'Dark Plum'],
    profile: { body: 90, sweetness: 56, spice: 76, brightness: 46 },
    origin: 'Sumatra Gayo & Peru Cajamarca',
    method: '14-Hour Kyoto Glass Slow-Drip Tower',
    story:
      'Served beneath a glass cloche misted briefly with ethically sourced palo santo aromatics, then crowned with a thick cold foam salted with flaky Maldon sea salt.',
  },
  {
    id: 'pistachio-ube-cloud',
    name: 'Roasted Pistachio & Ube Cloud Espresso',
    category: 'botanical-iced',
    categoryLabel: 'Botanical Iced',
    temp: 'iced',
    noteKey: 'nutty',
    vibe: 'bold',
    price: 7.5,
    accent: '#7C586B',
    shortDesc:
      'House-pressed Sicilian pistachio milk layered with espresso and a whipped purple ube-vanilla cloud dusted with crushed toasted kernels.',
    notes: ['Sicilian Pistachio', 'Velvet Ube', 'Sweet Cream'],
    profile: { body: 82, sweetness: 74, spice: 18, brightness: 36 },
    origin: 'Colombia Tolima Natural',
    method: 'Layered Iced Espresso + Whipped Botanical Cloud',
    story:
      'Nutty, luminous, and playfully textured. Each sip starts through airy roasted-yam foam before meeting crisp pistachio milk and chocolatey Colombian espresso.',
  },
  {
    id: 'aztec-cacao-chili',
    name: 'Cacao Husk & Pasilla Chili Mocha',
    category: 'experimental',
    categoryLabel: 'Apothecary Lab',
    temp: 'hot',
    noteKey: 'rich',
    vibe: 'bold',
    price: 7.0,
    accent: '#7C3F4C',
    shortDesc:
      'Single-origin 72% Oaxacan stone-ground dark chocolate melted with toasted cacao husk tea, smoky pasilla chili warmth, and Ceylon cinnamon.',
    notes: ['Stone-Ground Cacao', 'Gentle Chili Glow', 'Ceylon Cinnamon'],
    profile: { body: 95, sweetness: 68, spice: 90, brightness: 30 },
    origin: 'Mexico Chiapas & Ecuador Esmeraldas',
    method: 'Whisked Molten Chocolate + Double Shot',
    story:
      'Not a sugary mocha — this is a slow-warming spiced drinking chocolate amplified by bright Mexican espresso, leaving a lingering ember on the finish.',
  },
  {
    id: 'lavender-buckwheat-pour',
    name: 'Wild Lavender & Buckwheat Pour-Over',
    category: 'slow-pour',
    categoryLabel: 'Slow Pour',
    temp: 'hot',
    noteKey: 'bright',
    vibe: 'comfort',
    price: 6.5,
    accent: '#5C705A',
    shortDesc:
      'Hand-poured washed Ethiopian single-origin filtered over toasted sobacha buckwheat grains and a whisper of culinary wild lavender.',
    notes: ['Wild Lavender', 'Toasted Buckwheat', 'White Peach'],
    profile: { body: 48, sweetness: 52, spice: 28, brightness: 92 },
    origin: 'Ethiopia Yirgacheffe Worka',
    method: 'Hand-Thrown Stoneware V60 (92°C)',
    story:
      'Delicate, aromatic, and tea-like. We place toasted buckwheat and two culinary lavender buds in the carafe base so the hot bloom gently infuses as it drips.',
  },
];
