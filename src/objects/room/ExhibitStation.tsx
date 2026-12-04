import { ROOM, type StationSlot } from '../../data/roomLayout';
import type { RoomTheme } from '../../data/roomThemes';
import type { ExhibitDefinition, ModelId } from '../../types/museum';
import { ContactShadow } from '../ContactShadow';
import { exhibitModels } from '../exhibits/registry';
import { Glow } from '../Glow';
import { MATERIALS } from '../materials';
import { Plaque } from './Plaque';

const { width, plinth } = ROOM;

interface ExhibitStationProps {
  exhibit: ExhibitDefinition & { model: ModelId };
  slot: StationSlot;
  theme: RoomTheme;
}

/** A side-wall display: an installation on a plinth, with its plaque on the wall beside it. */
export function ExhibitStation({ exhibit, slot, theme }: ExhibitStationProps) {
  const Model = exhibitModels[exhibit.model];
  const { side, plinthZ, plaqueZ } = slot;

  return (
    <group>
      <group position={[side * plinth.x, 0, plinthZ]}>
        <ContactShadow width={plinth.size * 1.9} />
        <mesh position={[0, plinth.height / 2, 0]}>
          <boxGeometry args={[plinth.size, plinth.height, plinth.size]} />
          <meshStandardMaterial {...MATERIALS.white} />
        </mesh>
        <mesh position={[0, plinth.height - 0.06, 0]}>
          <boxGeometry args={[plinth.size + 0.01, 0.04, plinth.size + 0.01]} />
          <Glow color={theme.accent} />
        </mesh>
        {/* Models stand on the plinth top and face into the room. */}
        <group position={[0, plinth.height, 0]} rotation={[0, (-side * Math.PI) / 2, 0]}>
          <Model accent={theme.accent} secondary={theme.secondary} />
        </group>
      </group>
      <group position={[side * (width / 2 - 0.03), 1.65, plaqueZ]} rotation={[0, (-side * Math.PI) / 2, 0]}>
        <Plaque exhibit={exhibit} accent={theme.accent} />
      </group>
    </group>
  );
}
