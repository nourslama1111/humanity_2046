export interface ControlBinding {
  action: string;
  keys: string[];
}

export const controlBindings: ControlBinding[] = [
  { action: 'Move', keys: ['↑', '↓', '←', '→'] },
  { action: 'Look around', keys: ['Mouse'] },
  { action: 'Inspect', keys: ['E'] },
  { action: 'Ask the museum guide', keys: ['G'] },
  { action: 'Timeline 2006–2046', keys: ['T'] },
  { action: 'Sound on or off', keys: ['M'] },
  { action: 'Pause / release mouse', keys: ['Esc'] },
];
