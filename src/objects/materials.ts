/** Material settings shared across the museum, spread onto <meshStandardMaterial />. */
export const MATERIALS = {
  white: { color: '#dfe7f5', roughness: 0.35, metalness: 0.25 },
  metal: { color: '#8c9bb8', roughness: 0.25, metalness: 0.9 },
  wall: { color: '#1c2a4a', roughness: 0.55, metalness: 0.45 },
  dark: { color: '#0a1022', roughness: 0.4, metalness: 0.6 },
} as const;
