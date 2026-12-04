export type RoomId = 'room-01' | 'room-02' | 'room-03' | 'room-04' | 'room-05' | 'room-06';

/** The rooms that can currently be visited. */
export type OpenRoomId = Exclude<RoomId, 'room-06'>;

export interface RoomDefinition {
  id: RoomId;
  number: number;
  title: string;
  /** Hidden rooms must never be listed in the interface before they are unlocked. */
  hidden: boolean;
}

export type ModelId =
  | 'diagnosis' | 'genome' | 'cells'
  | 'robot' | 'network' | 'learning'
  | 'telescope' | 'exoplanets' | 'station'
  | 'turbine' | 'farm' | 'purifier'
  | 'education' | 'equality' | 'solidarity' | 'braille';

export type ExhibitId =
  | 'prosthetic-arm'
  | 'medical-ai'
  | 'personalized-medicine'
  | 'advanced-treatments'
  | 'ai-assistant'
  | 'robotics'
  | 'communication'
  | 'online-education'
  | 'mars-rover'
  | 'telescopes'
  | 'exoplanets'
  | 'cooperation'
  | 'ecosystem'
  | 'renewables'
  | 'agriculture'
  | 'pollution'
  | 'digital-library'
  | 'education'
  | 'equality'
  | 'solidarity'
  | 'accessibility';

export interface ExhibitDefinition {
  id: ExhibitId;
  roomId: OpenRoomId;
  title: string;
  period: string;
  description: string;
  /** Which installation stands beside the text. The centrepiece has none of its own. */
  model: ModelId | 'centerpiece';
}
