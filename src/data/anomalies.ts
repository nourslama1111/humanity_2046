import type { AnomalyDefinition, AnomalyId } from '../types/anomaly';

// Everything about the six anomalies lives in this file: the evidence and the
// text shown by each object the player has to investigate.

export const anomalies: AnomalyDefinition[] = [
  {
    id: 'missing-room',
    number: 1,
    title: 'The Missing Room',
    location: 'Central lobby · old floor plan',
    evidence: 'The museum says it has five rooms. A floor plan printed in 2037 shows six, and the sixth has been scored out.',
    question: 'Who crossed it out, and what was its full name?',
  },
  {
    id: 'impossible-date',
    number: 2,
    title: 'The Impossible Date',
    location: 'Beyond Earth · rover on display',
    evidence: 'The exhibit says this rover was introduced in 2042. A plate on the rover itself reads “Mission completed: 2038.”',
    question: 'If the official dates were rewritten, what else was?',
  },
  {
    id: 'strange-visitor',
    number: 3,
    title: 'The Strange Visitor',
    location: 'Humanity Together · guestbook',
    evidence: 'In 2039 a visitor wrote that they had been inside Room 06 and still remembered it. The museum states that no such room ever existed.',
    question: 'What did this visitor see?',
  },
  {
    id: 'contradictory-statistics',
    number: 4,
    title: 'The Contradictory Statistics',
    location: 'The Digital Age · information screen',
    evidence: 'One screen gives three counts: 5 rooms for visitors, 6 on the archived plan and 7 spaces drawing preservation power.',
    question: 'Something is still being kept powered. Where is it?',
  },
  {
    id: 'suspicious-guide',
    number: 5,
    title: 'The Suspicious Guide',
    location: 'Museum guide',
    evidence: 'The guide answers ordinary questions clearly. Pressed about Room 06, it grows evasive and tries to turn you back to the official exhibits.',
    question: 'What is the guide protecting?',
  },
  {
    id: 'deleted-archive',
    number: 6,
    title: 'The Deleted Archive',
    location: 'Science & Health · wall terminal',
    evidence: 'archive_0001, marked deleted and restricted, still reads: “Humanity cannot be understood through its successes alone.”',
    question: 'What was the museum meant to show besides successes?',
  },
];

export const anomalyById = (id: AnomalyId) => anomalies.find((a) => a.id === id)!;

/** 01 — the old floor plan. */
export const floorPlan = {
  heading: 'Floor plan',
  edition: 'Printed for visitors · 2037',
  // Only fragments of the sixth name survive.
  erasedLabel: 'THE H▮▮▮▮ ▮▮▮▮▮▮▮',
  closerNote: 'Under the scoring, the printed number is still readable: 06. Someone pressed hard enough to tear the paper.',
};

/** 02 — the plate fixed to the rover. */
export const roverPlate = {
  text: 'Mission completed: 2038.',
  note: 'The exhibit card says this rover was introduced in 2042.',
};

/** 03 — the guestbook. */
export interface GuestEntry {
  name: string;
  date: string;
  text: string;
  /** The entry that is evidence. */
  anomaly?: boolean;
}

export const curatorNote =
  'The museum has had five exhibition rooms since its opening. There has never been a Room 06. — Curatorial system';

export const guestbookPages: GuestEntry[][] = [
  [
    { name: 'Inès B.', date: '14 March 2036', text: 'My daughter held a prosthetic hand for the first time and would not give it back.' },
    { name: 'T. Okafor', date: '2 September 2037', text: 'The rover is much bigger than I imagined. Wonderful.' },
  ],
  [
    { name: 'A visitor', date: '21 June 2039', anomaly: true, text: 'I visited Room 06. I still remember what was inside. Why has it disappeared?' },
    { name: 'Mateo R.', date: '23 June 2039', text: 'The library opened up when I walked towards it. Magic.' },
  ],
  [
    { name: 'Yuki S.', date: '8 January 2043', text: 'I learned to read online. Thank you for putting that story here.' },
    { name: 'Class 4B', date: '17 May 2045', text: 'We counted five rooms and saw all five!' },
  ],
];

/** 04 — the information screen's three views. */
export interface ScreenView {
  id: 'visitor' | 'plan' | 'operations';
  tab: string;
  heading: string;
  rows: [label: string, value: string][];
}

export const screenViews: ScreenView[] = [
  {
    id: 'visitor',
    tab: 'Visitor information',
    heading: 'Today at the museum',
    rows: [
      ['Opening hours', '09:00 – 19:00'],
      ['Exhibition rooms', '5'],
      ['Years covered', '2006 – 2046'],
      ['Guide', 'Available in the lobby'],
    ],
  },
  {
    id: 'plan',
    tab: 'Archived floor plan',
    heading: 'Plan on file, revision 2037',
    rows: [
      ['Levels', '1'],
      ['Central halls', '1'],
      ['Exhibition rooms', '6'],
      ['Revision status', 'Superseded'],
    ],
  },
  {
    id: 'operations',
    tab: 'Statistics',
    heading: 'Preservation systems, last 24 hours',
    rows: [
      ['Air quality', 'Normal'],
      ['Climate-controlled rooms', '7'],
      ['Power: G-01 to G-05', '61 %'],
      ['Power: G-██', '22 %'],
      ['Power: ARC-0', '17 %'],
    ],
  },
];

export const screenResponses = {
  tooEarly: 'Nothing to compare yet. Read the other views first.',
  found: 'Contradiction noted: 5 rooms, 6 rooms and 7 rooms cannot all be right.',
};

// 05 — the guide’s dialogue is in data/guide.ts.

/** 06 — the deleted file. */
export const archive = {
  file: 'archive_0001',
  status: 'DELETED',
  classification: 'RESTRICTED',
  removedBy: 'CURATOR (automated)',
  content: ['This information must not be preserved.', 'Humanity cannot be understood through its successes alone.'],
};

/** “Connect the evidence”: what each clue tells the investigator about the missing room. */
export const connections: Record<AnomalyId, string> = {
  'missing-room': 'The sixth room was part of the museum’s original plan.',
  'impossible-date': 'Official records were rewritten after the fact.',
  'strange-visitor': 'People really did walk inside the sixth room.',
  'contradictory-statistics': 'The room was hidden, not destroyed: something still receives power.',
  'suspicious-guide': 'The museum’s own system is steering visitors away from it.',
  'deleted-archive': 'It was removed on purpose, because it showed more than successes.',
};

/** Display order of the statements, so that it does not mirror the order of the clues. */
export const connectionOrder: AnomalyId[] = [
  'contradictory-statistics',
  'strange-visitor',
  'deleted-archive',
  'missing-room',
  'suspicious-guide',
  'impossible-date',
];

export const connectionConclusion =
  'A sixth room existed and people visited it. It held something other than successes. The museum’s own system removed it, rewrote the record, and still keeps it powered. It has not gone anywhere: it has been sealed.';
