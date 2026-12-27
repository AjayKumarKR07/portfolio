import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Instagram, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { submitConnectForm } from '../services/connectApi';
import { XIcon } from './SocialIcons';

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConnectModal({ isOpen, onClose }: ConnectModalProps) {
  const [name, setName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [copiedNote, setCopiedNote] = useState(false);

  const handleClose = () => {
    setError('');
    onClose();
  };

  useModalBehavior(isOpen, handleClose);

  if (!isOpen) return null;

  const formattedNote = `Hi ${PROFILE.name}, I'm ${name.trim()} (${visitorEmail.trim()}).${
    message.trim() ? ` ${message.trim()}` : ''
  }`;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !visitorEmail.trim()) return;
    setError('');

    try {
      setSubmitting(true);
      const result = await submitConnectForm({
        name: name.trim(),
        email: visitorEmail.trim(),
        message: message.trim(),
      });
      setSubmissionId(result.id);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to send inquiry right now.';
      setError(`${msg} You can also reach out via X or Instagram below.`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyNote = async () => {
    try {
      await navigator.clipboard.writeText(formattedNote);
      setCopiedNote(true);
      window.setTimeout(() => setCopiedNote(false), 2000);
    } catch {
      setCopiedNote(false);
    }
  };

  const handleReset = () => {
    setName('');
    setVisitorEmail('');
    setMessage('');
    setSubmissionId(null);
    setError('');
    setCopiedNote(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-title"
      onClick={handleClose}
    >
      <div
        className="animate-modal-in w-full max-w-md rounded-2xl border border-white/[0.12] bg-[#111114] p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#e5c687]">
              Connect
            </span>
            <h3
              id="connect-modal-title"
              className="mt-1 text-2xl font-medium tracking-tight text-zinc-50"
            >
              Get in touch
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Please share your name and email to connect.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close connect modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!submissionId ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="connect-name"
                className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
              >
                Name
              </label>
              <input
                id="connect-name"
                type="text"
                required
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#09090b] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#e5c687]/60 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="connect-email"
                className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
              >
                Email
              </label>
              <input
                id="connect-email"
                type="email"
                required
                value={visitorEmail}
                onChange={(e) => setVisitorEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#09090b] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#e5c687]/60 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="connect-message"
                className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
              >
                Message <span className="text-zinc-600">(optional)</span>
              </label>
              <textarea
                id="connect-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Role, project, or quick note..."
                className="mt-1.5 w-full resize-none rounded-lg border border-white/10 bg-[#09090b] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-[#e5c687]/60 focus:outline-none"
              />
            </div>

            {error && (
              <div className="space-y-3 rounded-lg border border-red-400/20 bg-red-400/[0.06] p-3">
                <p className="font-mono text-xs text-red-300">{error}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyNote}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-zinc-200"
                  >
                    {copiedNote ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedNote ? 'Copied' : 'Copy note'}</span>
                  </button>
                  <a
                    href={PROFILE.socials.x}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] text-zinc-300 hover:text-white"
                  >
                    <XIcon className="h-3 w-3" />
                    <span>X</span>
                  </a>
                  <a
                    href={PROFILE.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] text-zinc-300 hover:text-white"
                  >
                    <Instagram className="h-3 w-3" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full border border-white/10 px-4 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 text-xs font-medium text-zinc-950 transition-colors hover:bg-white disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{submitting ? 'Submitting...' : 'Submit'}</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 space-y-5">
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Thanks, {name.trim()}!</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                Your inquiry from <span className="font-mono text-zinc-100">{visitorEmail.trim()}</span>{' '}
                was received.
              </p>
              <div className="mt-2 font-mono text-[10px] text-zinc-400">Ref: {submissionId}</div>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] pt-4">
              <button
                type="button"
                onClick={handleReset}
                className="font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-200"
              >
                Send another
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full bg-zinc-100 px-5 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-white"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
