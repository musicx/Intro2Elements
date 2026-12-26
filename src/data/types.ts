export type ElementFamilyId =
  | 'alkali'
  | 'alkaline-earth'
  | 'transition'
  | 'post-transition'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export type MatterState = 'solid' | 'liquid' | 'gas';

export type SafetyLevel = 'friendly' | 'careful' | 'scientist-only';

export type VisualStyle =
  | 'gas-cloud'
  | 'glow-orb'
  | 'shiny-metal'
  | 'gold-ingot'
  | 'copper-ingot'
  | 'liquid-drop'
  | 'crystal'
  | 'radioactive-orb';

export interface ElementUse {
  icon: string;
  label: string;
}

export interface ElementFamily {
  id: ElementFamilyId;
  kidName: string;
  scienceName: string;
  icon: string;
  color: string;
  bg: string;
  border: string;
  ink: string;
  description: string;
}

export interface ElementData {
  number: number;
  symbol: string;
  name: string;
  pronunciation: string;
  family: ElementFamilyId;
  row: number;
  col: number;
  state: MatterState;
  isSynthetic?: boolean;
  safety: SafetyLevel;
  safetyNote: string;
  kidFavorite?: boolean;
  emoji: string;
  appearance: string;
  colorHex: string;
  visual: VisualStyle;
  nickname: string;
  story: string;
  uses: [ElementUse, ElementUse, ElementUse];
  funFact: string;
  nameOrigin: string;
  riddle: string;
  buddies: number[];
}
