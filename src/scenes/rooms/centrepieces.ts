import type { ComponentType } from 'react';
import { AssistantHologram } from '../../objects/exhibits/centerpieces/AssistantHologram';
import { Biodome } from '../../objects/exhibits/centerpieces/Biodome';
import { DigitalLibrary } from '../../objects/exhibits/centerpieces/DigitalLibrary';
import { MarsRover } from '../../objects/exhibits/centerpieces/MarsRover';
import { ProstheticArm } from '../../objects/exhibits/centerpieces/ProstheticArm';
import type { CentrepieceProps } from '../../objects/exhibits/centerpieces/types';
import type { OpenRoomId } from '../../types/museum';

export const centrepieces: Record<OpenRoomId, ComponentType<CentrepieceProps>> = {
  'room-01': ProstheticArm,
  'room-02': AssistantHologram,
  'room-03': MarsRover,
  'room-04': Biodome,
  'room-05': DigitalLibrary,
};
