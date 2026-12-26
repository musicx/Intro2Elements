import type { ElementFamily, ElementFamilyId } from './types';

export const FAMILIES: readonly ElementFamily[] = [
  {
    id: 'alkali',
    kidName: 'Super-Reactive Metals',
    scienceName: 'Alkali Metals',
    icon: '💥',
    color: '#F25C54',
    bg: '#FFE8E6',
    border: '#F79D98',
    ink: '#8F1D18',
    description:
      'Soft, shiny metals that are SO excited to react that they fizz and pop when they touch water!',
  },
  {
    id: 'alkaline-earth',
    kidName: 'Earth Metals',
    scienceName: 'Alkaline Earth Metals',
    icon: '🪨',
    color: '#F58A29',
    bg: '#FFF0DF',
    border: '#F9BD84',
    ink: '#8C4308',
    description:
      'Strong silvery metals found in rocks, seashells, fireworks, and even your own bones!',
  },
  {
    id: 'transition',
    kidName: 'Everyday Metals',
    scienceName: 'Transition Metals',
    icon: '🪙',
    color: '#D99A00',
    bg: '#FFF7D6',
    border: '#F0CC65',
    ink: '#704E00',
    description:
      'Tough, shiny, bendy metals that build bridges, coins, jewelry, magnets, and airplanes!',
  },
  {
    id: 'post-transition',
    kidName: 'Soft & Shy Metals',
    scienceName: 'Post-Transition Metals',
    icon: '🥫',
    color: '#1AA6B7',
    bg: '#E1F7FA',
    border: '#7ED7E2',
    ink: '#0C5963',
    description:
      'Softer metals that melt more easily — from lightweight soda-can metal to sparkly screens!',
  },
  {
    id: 'metalloid',
    kidName: 'Half-Metal Helpers',
    scienceName: 'Metalloids',
    icon: '💻',
    color: '#1EA86B',
    bg: '#E2F8EE',
    border: '#7AD9AF',
    ink: '#0D5A38',
    description:
      'Clever in-between elements that act a bit like metals and a bit like nonmetals — computer chip superstars!',
  },
  {
    id: 'nonmetal',
    kidName: 'Life & Air Builders',
    scienceName: 'Reactive Nonmetals',
    icon: '🌿',
    color: '#3B82F6',
    bg: '#E4F0FF',
    border: '#93BFFF',
    ink: '#17428C',
    description:
      'The super-important ingredients that make up the air you breathe, water, stars, plants, and YOU!',
  },
  {
    id: 'halogen',
    kidName: 'Salt Makers',
    scienceName: 'Halogens',
    icon: '🧂',
    color: '#7C5CFC',
    bg: '#EFEAFF',
    border: '#B9A6FF',
    ink: '#3C239E',
    description:
      'Colorful, energetic elements that love teaming up with metals to make salts and keep teeth & pools clean!',
  },
  {
    id: 'noble-gas',
    kidName: 'Glowing Party Gases',
    scienceName: 'Noble Gases',
    icon: '🎈',
    color: '#E54B8D',
    bg: '#FFE6F1',
    border: '#F79BC2',
    ink: '#87184A',
    description:
      'Calm, invisible gases that like being by themselves — and glow in bright rainbow colors when zapped with electricity!',
  },
  {
    id: 'lanthanide',
    kidName: 'Rare Shiny Metals',
    scienceName: 'Lanthanides',
    icon: '🧲',
    color: '#9B5DE5',
    bg: '#F3E8FF',
    border: '#CBA4F7',
    ink: '#51208C',
    description:
      'A secret row of silvery metals with magical powers inside super-magnets, lasers, and colorful TV screens!',
  },
  {
    id: 'actinide',
    kidName: 'Glowing Heavy Atoms',
    scienceName: 'Actinides',
    icon: '☢️',
    color: '#D95D39',
    bg: '#FCEAE4',
    border: '#F0A48D',
    ink: '#7D2810',
    description:
      'Giant, super-heavy radioactive atoms packed with energy — many of them are made by scientists in labs!',
  },
];

export const FAMILY_MAP: Record<ElementFamilyId, ElementFamily> = Object.fromEntries(
  FAMILIES.map((f) => [f.id, f]),
) as Record<ElementFamilyId, ElementFamily>;
