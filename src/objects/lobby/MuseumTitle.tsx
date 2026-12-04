import { TextPanel, type TextLine } from '../TextPanel';

const lines: TextLine[] = [
  { text: 'HUMANITY 2046', size: 1.15, weight: 700, tracking: 0.12 },
  { text: 'THE MUSEUM OF HUMAN ACHIEVEMENTS', size: 0.36, color: '#7dd3fc', tracking: 0.18 },
];

/** The great sign on the north side, facing the visitor on arrival. */
export function MuseumTitle() {
  return <TextPanel width={10.5} height={2.4} lines={lines} position={[0, 7.9, -12.4]} />;
}
