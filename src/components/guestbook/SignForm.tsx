import { useState, type FormEvent } from 'react';
import { useGuestbookStore } from '../../store/guestbookStore';
import { MESSAGE_MAX, NICKNAME_MAX } from '../../systems/guestbook/messages';
import { quietButton } from '../interactions/anomalies/styles';

const field =
  'mt-1 w-full rounded-lg border border-cyan-glow/25 bg-void/60 px-3 py-2 text-sm select-text focus:border-cyan-glow focus:outline-none';

export function SignForm() {
  const sign = useGuestbookStore((s) => s.sign);
  const [nickname, setNickname] = useState('');
  const [text, setText] = useState('');
  const [feedback, setFeedback] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!sign(nickname, text)) return setFeedback('Please enter both a nickname and a message.');
    setText('');
    setFeedback('Your message has been added.');
  };

  return (
    <form onSubmit={submit} noValidate>
      <p className="text-sm text-slate-300">Leave a message to humanity in 2046.</p>
      <label className="mt-3 block text-xs text-slate-400">
        Nickname
        <input value={nickname} onChange={(e) => setNickname(e.target.value)} maxLength={NICKNAME_MAX} className={field} />
      </label>
      <label className="mt-2 block text-xs text-slate-400">
        Message
        <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={MESSAGE_MAX} rows={3} className={`${field} resize-none`} />
      </label>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <button type="submit" className={quietButton}>
          Sign the guestbook
        </button>
        <span className="text-xs text-slate-500">
          {text.length}/{MESSAGE_MAX}
        </span>
        <p aria-live="polite" className="text-sm text-slate-300">
          {feedback}
        </p>
      </div>
    </form>
  );
}
