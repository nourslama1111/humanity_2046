import { exhibitDetails } from '../../data/exhibitDetails';
import { exhibits } from '../../data/exhibits';
import {
  exhibitPatterns,
  museumAnswers,
  restrictedAnswers,
  restrictedPattern,
  roomCountAnswers,
  roomPatterns,
  type GuideMood,
} from '../../data/guide';
import { rooms } from '../../data/rooms';
import { roomThemes } from '../../data/roomThemes';
import type { ExhibitId, OpenRoomId } from '../../types/museum';

export interface GuideContext {
  mood: GuideMood;
  restrictedQuestions: number;
  /** The room the visitor is standing in, if any. */
  currentRoomId: OpenRoomId | null;
  /** The exhibit last talked about, so that "tell me more" has a subject. */
  lastExhibitId: ExhibitId | null;
}

export interface GuideReply {
  text: string;
  /** The question concerned the sixth room. */
  restricted: boolean;
  lastExhibitId: ExhibitId | null;
}

const openRooms = rooms.filter((r) => !r.hidden);
const label = (number: number) => String(number).padStart(2, '0');

function describeRoom(id: OpenRoomId): string {
  const room = openRooms.find((r) => r.id === id)!;
  const inside = exhibits.filter((e) => e.roomId === id).map((e) => e.title);
  return `Room ${label(room.number)}, ${room.title}. ${roomThemes[id].intro} Inside you will find: ${inside.join(', ')}.`;
}

function describeExhibit(id: ExhibitId): string {
  const exhibit = exhibits.find((e) => e.id === id)!;
  const room = openRooms.find((r) => r.id === exhibit.roomId)!;
  return `${exhibit.title} (${exhibit.period}), in Room ${label(room.number)}. ${exhibit.description}`;
}

function answerRestricted({ mood, restrictedQuestions }: GuideContext): string {
  const lines = restrictedAnswers[mood];
  return lines[restrictedQuestions % lines.length]!;
}

/** Chooses the guide's answer. Pure: the same question and context give the same reply. */
export function respond(question: string, context: GuideContext): GuideReply {
  const keep = (text: string, lastExhibitId = context.lastExhibitId): GuideReply => ({ text, restricted: false, lastExhibitId });
  const has = (pattern: RegExp) => pattern.test(question);

  if (has(restrictedPattern)) {
    return { text: answerRestricted(context), restricted: true, lastExhibitId: null };
  }

  const last = context.lastExhibitId;
  if (last && has(/\b(more|why|matter|important|history)\b|tell me about it/i) && !exhibitPatterns.some(([, p]) => has(p))) {
    const details = exhibitDetails[last];
    return keep(has(/why|matter|important/i) ? details.significance : details.history);
  }

  if (has(/how many|number of|which rooms|what rooms|list.*rooms|^rooms\??$/i)) {
    const list = openRooms.map((r) => `${label(r.number)} ${r.title}`).join(' · ');
    return keep(context.mood === 3 ? roomCountAnswers[3] : `${roomCountAnswers[context.mood]} ${list}.`);
  }

  if (has(/this (room|gallery)|where am i/i)) {
    return keep(context.currentRoomId ? describeRoom(context.currentRoomId) : `You are in the central lobby. ${museumAnswers.about}`);
  }

  // A room asked for by name or number wins over words its exhibits share.
  const namedRoom = openRooms.find((r) =>
    new RegExp(`room\\s*0?${r.number}\\b|${r.title.replace('&', '(&|and)')}`, 'i').test(question),
  );
  if (namedRoom) return keep(describeRoom(namedRoom.id as OpenRoomId));

  const exhibit = exhibitPatterns.find(([, pattern]) => has(pattern));
  if (exhibit) return keep(describeExhibit(exhibit[0]), exhibit[0]);

  const room = (Object.keys(roomPatterns) as OpenRoomId[]).find((id) => has(roomPatterns[id]));
  if (room) return keep(describeRoom(room));

  if (has(/2046|today|present day|future|what year/i)) return keep(museumAnswers.year2046);
  if (has(/years|period|when|timeline|2006/i)) return keep(museumAnswers.years);
  if (has(/achievement|histor|accomplish|progress|highlight/i)) return keep(museumAnswers.achievements);
  if (has(/who are you|your name|are you|what are you/i)) return keep(museumAnswers.self);
  if (has(/museum|this place|about|exhibition|collection/i)) return keep(museumAnswers.about);
  if (has(/thank/i)) return keep(museumAnswers.thanks);
  if (has(/help|hello|hi\b|what can/i)) return keep(museumAnswers.help);
  return keep(museumAnswers.fallback);
}
