import type { OpenRoomId, RoomId } from '../types/museum';

export type FloorPattern = 'rings' | 'grid' | 'orbits' | 'planks' | 'mosaic';

export interface RoomTheme {
  wall: string;
  floor: string;
  ceiling: string;
  accent: string;
  secondary: string;
  light: string;
  pattern: FloorPattern;
  period: string;
  intro: string;
}

export const roomThemes: Record<OpenRoomId, RoomTheme> = {
  'room-01': {
    wall: '#b9cdd6', floor: '#12343a', ceiling: '#dcebee', accent: '#2dd4bf', secondary: '#e0fffa', light: '#d5fff7',
    pattern: 'rings', period: '2006 – 2046',
    intro: 'Medicine learned to read, repair and restore the human body.',
  },
  'room-02': {
    wall: '#141a3c', floor: '#080b1e', ceiling: '#0b0f26', accent: '#38bdf8', secondary: '#c084fc', light: '#8b9cff',
    pattern: 'grid', period: '2006 – 2046',
    intro: 'How connected machines changed the way we talk, work and learn.',
  },
  'room-03': {
    wall: '#0d1226', floor: '#191a24', ceiling: '#02030a', accent: '#60a5fa', secondary: '#fb923c', light: '#aebfff',
    pattern: 'orbits', period: '2006 – 2046',
    intro: 'We sent our curiosity to other worlds, and learned that we travel best together.',
  },
  'room-04': {
    wall: '#1f3d31', floor: '#33261a', ceiling: '#16291f', accent: '#4ade80', secondary: '#fde68a', light: '#fff1c9',
    pattern: 'planks', period: '2006 – 2046',
    intro: 'The turning point at which humanity began to give back to the living world.',
  },
  'room-05': {
    wall: '#3b2448', floor: '#2a1830', ceiling: '#231530', accent: '#fbbf24', secondary: '#f472b6', light: '#ffd9b0',
    pattern: 'mosaic', period: '2006 – 2046',
    intro: 'Progress counts only when it reaches everyone. These are steps toward that promise.',
  },
};

/** Deliberately outside the official palette: concrete, shadow and one warm light. */
export const secretTheme: RoomTheme = {
  wall: '#3a342e', floor: '#221e1a', ceiling: '#17130f', accent: '#f59e0b', secondary: '#fde68a', light: '#ffb45c',
  pattern: 'planks', period: 'REMOVED FROM THE RECORD', intro: 'What we got wrong, and what it taught us.',
};

export const themeOf = (id: RoomId): RoomTheme => (id === 'room-06' ? secretTheme : roomThemes[id]);
