export type CoffeeCategory =
  | 'signature-hot'
  | 'botanical-iced'
  | 'slow-pour'
  | 'experimental';

export type CoffeeFilter = 'all' | CoffeeCategory;

export type Temperature = 'hot' | 'iced';

export type FlavorNoteKey = 'spiced' | 'nutty' | 'bright' | 'rich';

export type CompassVibe = 'comfort' | 'bold';

export interface TastingProfile {
  body: number;
  sweetness: number;
  spice: number;
  brightness: number;
}

export interface CoffeeItem {
  id: string;
  name: string;
  category: CoffeeCategory;
  categoryLabel: string;
  temp: Temperature;
  noteKey: FlavorNoteKey;
  vibe: CompassVibe;
  price: number;
  accent: string;
  shortDesc: string;
  notes: readonly string[];
  profile: TastingProfile;
  origin: string;
  method: string;
  story: string;
}

export interface CategoryFilterOption {
  value: CoffeeFilter;
  label: string;
}

export interface MilkOption {
  value: string;
  label: string;
  upcharge: number;
}

export interface CompassState {
  temp: Temperature;
  note: FlavorNoteKey;
  vibe: CompassVibe;
}

export interface TrayItem {
  id: string;
  name: string;
  price: number;
  temp: 'Hot' | 'Iced';
  qty: number;
}

export interface BrewRitual {
  tag: string;
  spec: string;
  title: string;
  description: string;
  pairing: string;
}

export interface OpeningHours {
  days: string;
  hours: string;
}

export interface CafeEvent {
  title: string;
  details: string;
}

export interface CraftPillar {
  value: string;
  label: string;
}

export interface HeroMetaItem {
  label: string;
  value: string;
}

export interface NavLink {
  href: string;
  label: string;
}
