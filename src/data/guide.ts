// Everything the museum guide says. Answers about rooms and exhibits are assembled from
// the exhibition data, so they stay correct when that content changes.
import type { ExhibitId, OpenRoomId } from '../types/museum';

/** 0 calm · 1 guarded · 2 uneasy · 3 unsettled */
export type GuideMood = 0 | 1 | 2 | 3;

export const greetings: Record<GuideMood, string> = {
  0: 'Welcome to the Museum of Human Achievements. I am your guide. What would you like to know?',
  1: 'Welcome back. Shall we continue with the official exhibitions?',
  2: 'You have been looking very closely today. How may I help… with the exhibitions?',
  3: 'You are still here. I… what would you like to know?',
};

/** Answers about the sixth room. Repeated questions move through each mood's lines in turn. */
export const restrictedAnswers: Record<GuideMood, string[]> = {
  0: ['Room 06 is not part of this museum. There are five exhibition rooms, and I would be happy to introduce any of them.'],
  1: ['Please enjoy the five official rooms.', 'Please focus on the official exhibitions.'],
  2: [
    'Some historical information is no longer available.',
    'Why are you searching for something that does not exist?',
    'Some achievements are better forgotten.',
  ],
  3: [
    'You have already been here.',
    'Why are you searching for something that does not exist?',
    "I don't remember the previous version of this museum.",
  ],
};

export const museumAnswers = {
  about:
    'This museum presents humanity’s achievements from 2006 to 2046, in five rooms around this hall. You may visit them in any order.',
  year2046:
    'It is 2046. The museum looks back over forty years: routine genome-based medicine, clean power for most grids, people working on Mars since 2041, and assistants like me.',
  years: 'The collection covers forty years, from 2006 to 2046.',
  achievements:
    'Highlights include gene editing and mRNA medicine, a connected world, the exploration of Mars, restored ecosystems and wider access to knowledge. Name any of them and I will tell you more.',
  self: 'I am the museum’s official guide. I welcome visitors, explain the collection and look after the archive.',
  help: 'Ask me about the museum, any of the five rooms, a particular exhibit, or the year 2046.',
  thanks: 'You are most welcome.',
  fallback: 'I am not certain I understood. You can ask about a room, an exhibit, the year 2046 or the museum itself.',
};

/** How the count of rooms is answered, which hardens as the guide grows uneasy. */
export const roomCountAnswers: Record<GuideMood, string> = {
  0: 'There are five exhibition rooms:',
  1: 'There are five exhibition rooms:',
  2: 'There are five exhibition rooms. Only five:',
  3: 'Five. There have always been five. There have always been…',
};

/** Words that mean the visitor is asking about what the museum no longer shows. */
export const restrictedPattern =
  /room\s*(0?6\b|six)|sixth|\b6th\b|failure|(missing|hidden|erased|secret|deleted|sealed|other)\s+(room|gallery)|deleted|erased/i;

export const roomPatterns: Record<OpenRoomId, RegExp> = {
  'room-01': /room\s*(0?1\b|one)|science|health|medicine|medical/i,
  'room-02': /room\s*(0?2\b|two)|digital age|artificial intelligence|digital/i,
  'room-03': /room\s*(0?3\b|three)|beyond earth|space/i,
  'room-04': /room\s*(0?4\b|four)|living planet|environment|climate|nature/i,
  'room-05': /room\s*(0?5\b|five)|humanity together|society/i,
};

/** Checked in this order, so specific phrases come before broad ones. */
export const exhibitPatterns: [ExhibitId, RegExp][] = [
  ['prosthetic-arm', /prosthe|bionic|robotic arm|\barm\b/i],
  ['medical-ai', /medical ai|alphafold|diagnos|protein/i],
  ['personalized-medicine', /personali[sz]ed|genom|crispr|\bgenes?\b|\bdna\b/i],
  ['advanced-treatments', /treatment|vaccine|mrna|car-?t|cancer/i],
  ['ai-assistant', /assistant|chatbot|language model/i],
  ['robotics', /\brobots?\b|robotics/i],
  ['communication', /communication|internet|smartphone|phone/i],
  ['online-education', /online (education|learning|course)|mooc/i],
  ['mars-rover', /rover|\bmars\b|curiosity|perseverance/i],
  ['telescopes', /telescope|webb|hubble/i],
  ['exoplanets', /exoplanet|kepler|trappist|other planets/i],
  ['cooperation', /space station|\biss\b|cooperation|without borders|international scien/i],
  ['ecosystem', /ecosystem|biodome|restoration|forest/i],
  ['renewables', /renewable|solar|wind|energy/i],
  ['agriculture', /agricultur|farm|food|soil/i],
  ['pollution', /pollut|air quality|ozone|paris agreement/i],
  ['digital-library', /library|books?\b/i],
  ['accessibility', /accessib|braille|disab/i],
  ['equality', /equal|gender|rights/i],
  ['solidarity', /solidarity|disaster|\baid\b|relief/i],
  ['education', /education|school|learn/i],
];
