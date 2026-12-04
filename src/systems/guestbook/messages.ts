export const NICKNAME_MAX = 24;
export const MESSAGE_MAX = 240;
export const MESSAGES_KEPT = 50;

export interface VisitorMessage {
  id: string;
  nickname: string;
  text: string;
  date: string;
}

/** Trims, removes control characters and collapses runs of spaces. */
const clean = (value: unknown, max: number) =>
  typeof value === 'string' ? value.replace(/[\p{Cc}\s]+/gu, ' ').trim().slice(0, max) : '';

/** The museum's calendar: today's day and month, in 2046. */
const museumDate = (now: Date) => `${now.getDate()} ${now.toLocaleString('en-GB', { month: 'long' })} 2046`;

/** Returns null when either field is empty. */
export function createMessage(nickname: string, text: string, now = new Date()): VisitorMessage | null {
  const name = clean(nickname, NICKNAME_MAX);
  const body = clean(text, MESSAGE_MAX);
  if (!name || !body) return null;
  return { id: `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`, nickname: name, text: body, date: museumDate(now) };
}

/** Keeps only well-formed messages from whatever is in storage. */
export function restoreMessages(stored: unknown): VisitorMessage[] {
  const list = (stored as { messages?: unknown } | undefined)?.messages;
  if (!Array.isArray(list)) return [];

  const seen = new Set<string>();
  return list
    .flatMap((item): VisitorMessage[] => {
      const id = typeof item?.id === 'string' ? item.id : '';
      const nickname = clean(item?.nickname, NICKNAME_MAX);
      const text = clean(item?.text, MESSAGE_MAX);
      if (!id || !nickname || !text || seen.has(id)) return [];
      seen.add(id);
      return [{ id, nickname, text, date: clean(item.date, 30) }];
    })
    .slice(0, MESSAGES_KEPT);
}
