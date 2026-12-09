import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { SHOWREEL } from "@/data";

const CONTACT_EMAIL = "dotbitstudio@gmail.com";

function useLockBody(open: boolean) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);
}

function useEscapeClose(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
}

/* Project inquiry modal — sends the brief to the studio inbox */
export function ProjectModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useLockBody(open);
  useEscapeClose(open, onClose);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Brand identity");
  const [budget, setBudget] = useState("$1k – $3k");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => firstField.current?.focus(), 80);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) {
      setSent(false);
      setSending(false);
      setFailed(false);
    }
  }, [open]);

  if (!open) return null;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    // Honeypot filled = bot: fake success, never send.
    if (honey) {
      setSent(true);
      return;
    }
    setSending(true);
    setFailed(false);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service,
          budget,
          message: message.trim(),
          _subject: `New project brief from ${name.trim()} — ${service}`,
          _template: "table",
          _captcha: "false",
          _autoresponse:
            "Thanks for reaching out to Dotbit Studio! We got your brief and will reply within 24 hours.",
        }),
      });
      if (!res.ok) throw new Error("send failed");
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="animate-pop absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="animate-modal-in relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[1.75rem] border border-ink/10 bg-paper p-7 shadow-2xl sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 transition-colors duration-300 hover:bg-ink hover:text-paper"
        >
          <X className="h-5 w-5" />
        </button>

        {sent ? (
          <div className="py-10 text-center">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-lime">
              <svg viewBox="0 0 52 52" className="h-10 w-10" aria-hidden="true">
                <path
                  className="check-draw"
                  d="M14 27l8 8 16-17"
                  fill="none"
                  stroke="#0d0d0b"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3 id="project-modal-title" className="mt-6 font-display text-3xl font-extrabold tracking-tight">
              Brief received!
            </h3>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
              Thanks for reaching out — a senior partner (not a bot) will reply within 24 hours with next steps and a
              fixed quote.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-transform duration-300 hover:scale-105 active:scale-95"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-ink-soft">
              Start a project
            </p>
            <h3 id="project-modal-title" className="mt-2 font-display text-3xl font-extrabold tracking-tight">
              Tell us about it <em className="font-serif font-normal italic">in 30 seconds.</em>
            </h3>
            <form onSubmit={submit} className="mt-7 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="pm-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    Name
                  </label>
                  <input
                    ref={firstField}
                    id="pm-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Lovelace"
                    className="w-full rounded-xl border border-ink/15 bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-ink focus:ring-2 focus:ring-lime"
                  />
                </div>
                <div>
                  <label htmlFor="pm-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    Email
                  </label>
                  <input
                    id="pm-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ada@company.com"
                    className="w-full rounded-xl border border-ink/15 bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-ink focus:ring-2 focus:ring-lime"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="pm-service" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    Service
                  </label>
                  <select
                    id="pm-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-ink/15 bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-ink focus:ring-2 focus:ring-lime"
                  >
                    {["Brand identity", "Video editing", "Motion design", "Social & ads", "Web Design & Shopify", "Retainer", "Something else"].map(
                      (s) => (
                        <option key={s}>{s}</option>
                      ),
                    )}
                  </select>
                </div>
                <div>
                  <label htmlFor="pm-budget" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    Budget
                  </label>
                  <select
                    id="pm-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-ink/15 bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-ink focus:ring-2 focus:ring-lime"
                  >
                    {["$1k – $3k", "$3k – $8k", "$8k – $20k", "$20k+", "Not sure yet"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="pm-msg" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-soft">
                  Project details
                </label>
                <textarea
                  id="pm-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Goals, timeline, links — anything that helps."
                  className="w-full resize-none rounded-xl border border-ink/15 bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-ink focus:ring-2 focus:ring-lime"
                />
              </div>
              {/* honeypot — invisible to humans, traps spam bots */}
              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <button
                type="submit"
                disabled={sending}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 text-sm font-semibold text-paper transition-all duration-300 hover:scale-[1.02] active:scale-95 disabled:cursor-wait disabled:opacity-80 disabled:hover:scale-100"
              >
                {sending ? (
                  <>
                    <span
                      className="h-4 w-4 animate-spin rounded-full border-2 border-paper/30 border-t-paper"
                      aria-hidden="true"
                    />
                    Sending…
                  </>
                ) : (
                  "Send brief — replies within 24h"
                )}
              </button>
              {failed && (
                <p className="text-center text-sm font-medium text-red-700" role="alert">
                  Couldn’t send — please try again or email us at{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">
                    {CONTACT_EMAIL}
                  </a>
                </p>
              )}
              <p className="text-center font-mono text-[11px] text-ink-soft">
                No spam, no newsletters. Just a real reply from a real human.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* Showreel video modal */
export function ReelModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useLockBody(open);
  useEscapeClose(open, onClose);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Dotbit Studio showreel video"
    >
      <div className="animate-pop absolute inset-0 bg-ink/80 backdrop-blur-md" onClick={onClose} aria-hidden="true" />
      <div className="animate-modal-in relative w-full max-w-4xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-paper transition-colors duration-300 hover:bg-lime hover:text-ink"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-black shadow-2xl">
          <iframe
            src={`https://www.youtube.com/embed/${SHOWREEL.youtubeId}?autoplay=1&rel=0`}
            title="Dotbit Studio — showreel 2026"
            className="aspect-video w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-paper/60">
          dotstudio. — showreel 2026 · {SHOWREEL.duration} ·{" "}
          <a
            href={SHOWREEL.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="text-lime underline-offset-4 hover:underline"
          >
            Watch on YouTube
          </a>
        </p>
      </div>
    </div>
  );
}
