import type { RoomDefinition } from '../types/museum';

export const rooms: RoomDefinition[] = [
  { id: 'room-01', number: 1, title: 'Science & Health', hidden: false },
  { id: 'room-02', number: 2, title: 'The Digital Age', hidden: false },
  { id: 'room-03', number: 3, title: 'Beyond Earth', hidden: false },
  { id: 'room-04', number: 4, title: 'A Living Planet', hidden: false },
  { id: 'room-05', number: 5, title: 'Humanity Together', hidden: false },
  { id: 'room-06', number: 6, title: 'The Human Failure', hidden: true },
];
