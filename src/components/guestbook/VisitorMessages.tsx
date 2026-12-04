import { useGuestbookStore } from '../../store/guestbookStore';
import { SignForm } from './SignForm';

export function VisitorMessages() {
  const messages = useGuestbookStore((s) => s.messages);

  return (
    <div>
      <SignForm />
      <h3 className="mt-5 mb-2 font-display text-xs tracking-[0.25em] text-cyan-200 uppercase">Messages left here ({messages.length})</h3>
      {messages.length === 0 ? (
        <p className="text-sm text-slate-400">No messages yet. Yours can be the first.</p>
      ) : (
        <ul aria-label="Visitor messages" className="space-y-2">
          {messages.map((message) => (
            <li key={message.id} className="rounded-lg border-l-2 border-cyan-glow bg-white/[0.05] px-4 py-3">
              <p className="flex justify-between gap-3 text-xs text-slate-400">
                <span className="break-all">{message.nickname}</span>
                <span className="shrink-0">{message.date}</span>
              </p>
              <p className="mt-1 text-sm break-words select-text">{message.text}</p>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-xs text-slate-500">Messages are saved in this browser only.</p>
    </div>
  );
}
