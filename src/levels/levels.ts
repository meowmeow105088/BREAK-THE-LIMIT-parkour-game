// BREAK THE LIMIT - Level registry (GDD 2.3 / 6.2).
//
// The campaign is a list of separate, handcrafted, data-driven levels — one per
// GDD region. The current parkour course is re-labelled as Region 1, "The
// Training Grounds"; the other seven regions each get their own course built
// from the level JSON files in ./data. Adding a level is just dropping a JSON in
// and referencing it here (engineering decision #3: levels are data-driven).
import type { LevelData } from './LevelLoader';
import { buildRandomLevels, RandomLevelMeta } from './RandomLevels';

import trainingGrounds from './data/training-grounds.json';
import neonCity from './data/neon-city.json';
import ironworks from './data/ironworks.json';
import skyfall from './data/skyfall.json';
import theDeep from './data/the-deep.json';
import theInversion from './data/the-inversion.json';
import theFracture from './data/the-fracture.json';
import beyondTheLimit from './data/beyond-the-limit.json';

export interface LevelMeta {
  index: number;
  id: string;
  region: string;
  name: string;
  difficulty: string;
  tagline: string;
  accent: string; // theme colour used by the level-select tab
  data: LevelData;
}

export const LEVELS: LevelMeta[] = [
  {
    index: 0,
    id: 'training-grounds',
    region: 'Region 1 · The Training Grounds',
    name: 'The Long Gauntlet',
    difficulty: 'Beginner',
    tagline: 'Learn to move.',
    accent: '#7fffd0',
    data: trainingGrounds as unknown as LevelData,
  },
  {
    index: 1,
    id: 'neon-city',
    region: 'Region 2 · Neon City',
    name: 'Rooftop Rush',
    difficulty: 'Intermediate',
    tagline: 'Ride the rooftops.',
    accent: '#c884ff',
    data: neonCity as unknown as LevelData,
  },
  {
    index: 2,
    id: 'ironworks',
    region: 'Region 3 · The Ironworks',
    name: 'Molten Floor',
    difficulty: 'Intermediate',
    tagline: 'Dodge the machinery.',
    accent: '#ff9a3c',
    data: ironworks as unknown as LevelData,
  },
  {
    index: 3,
    id: 'skyfall',
    region: 'Region 4 · Skyfall',
    name: 'Island Chain',
    difficulty: 'Advanced',
    tagline: 'Never touch the ground.',
    accent: '#6fd2ff',
    data: skyfall as unknown as LevelData,
  },
  {
    index: 4,
    id: 'the-deep',
    region: 'Region 5 · The Deep',
    name: 'The Labyrinth',
    difficulty: 'Advanced',
    tagline: 'Squeeze through.',
    accent: '#5fe0c0',
    data: theDeep as unknown as LevelData,
  },
  {
    index: 5,
    id: 'the-inversion',
    region: 'Region 6 · The Inversion',
    name: 'Gravity Chamber',
    difficulty: 'Expert',
    tagline: 'Up is down.',
    accent: '#ffd84d',
    data: theInversion as unknown as LevelData,
  },
  {
    index: 6,
    id: 'the-fracture',
    region: 'Region 7 · The Fracture',
    name: 'No-Stop Run',
    difficulty: 'Master',
    tagline: 'Chain every move.',
    accent: '#ff6f9c',
    data: theFracture as unknown as LevelData,
  },
  {
    index: 7,
    id: 'beyond-the-limit',
    region: 'Region 8 · Beyond the Limit',
    name: 'The Impossible Run',
    difficulty: 'Extreme',
    tagline: 'Break the limit.',
    accent: '#ff5577',
    data: beyondTheLimit as unknown as LevelData,
  },
  // 25 procedurally-generated "Endless" courses. They are built with a FRESH
  // random seed on each page load (see buildRandomLevels), so the layouts differ
  // every reload and never repeat. They reuse the 8 handcrafted themes.
  ...buildRandomLevels(25),
];
