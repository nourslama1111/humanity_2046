import type { ReactNode } from 'react';
import { ROOM } from '../../data/roomLayout';
import type { RoomTheme } from '../../data/roomThemes';
import type { ExhibitDefinition } from '../../types/museum';
import { ContactShadow } from '../ContactShadow';
import { Glow } from '../Glow';
import { MATERIALS } from '../materials';
import { Plaque } from './Plaque';

const { centre, lectern } = ROOM;

interface CentreDisplayProps {
  exhibit: ExhibitDefinition;
  theme: RoomTheme;
  children: ReactNode;
}

/** The round platform for a room's main exhibit, and the lectern that describes it. */
export function CentreDisplay({ exhibit, theme, children }: CentreDisplayProps) {
  return (
    <group>
      <group position={[0, 0, centre.z]}>
        <ContactShadow width={centre.radius * 2.8} />
        <mesh position={[0, centre.height / 2, 0]}>
          <cylinderGeometry args={[centre.radius - 0.08, centre.radius, centre.height, 64]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
        <mesh position={[0, centre.height + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[centre.radius - 0.22, centre.radius - 0.16, 96]} />
          <Glow color={theme.accent} />
        </mesh>
        <group position={[0, centre.height, 0]}>{children}</group>
      </group>

      <group position={[lectern.x, 0, lectern.z]}>
        <ContactShadow width={1.5} depth={0.9} />
        <mesh position={[0, 0.4, 0.05]}>
          <boxGeometry args={[0.14, 0.8, 0.14]} />
          <meshStandardMaterial {...MATERIALS.metal} />
        </mesh>
        {/* Turned to the entrance and tipped back like a reading stand. */}
        <group position={[0, 0.98, 0]} rotation={[0, Math.PI, 0]}>
          <group rotation={[-0.7, 0, 0]}>
            <Plaque exhibit={exhibit} accent={theme.accent} width={1.35} height={0.95} />
          </group>
        </group>
      </group>
    </group>
  );
}
