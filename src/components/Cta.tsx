import { useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { Magnetic, Reveal } from "@/lib/ui";
import { cn } from "@/utils/cn";

const CONTACT_EMAIL = "dotbitstudio@gmail.com";

type Status = "idle" | "invalid" | "sending" | "sent" | "failed";

export default function Cta() {
  const [email, setEmail] = useState("");
  const [honey, setHoney] = useState("");
  const [state, setState] = useState<Status>("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState("invalid");
      return;
    }
    // Honeypot filled = bot: fake success, never send.
    if (honey) {
      setState("sent");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          _subject: `New quote request from ${email.trim()}`,
          _template: "table",
          _captcha: "false",
          _autoresponse:
            "Thanks for reaching out to Dotbit Studio! We got your request and will reply within 24 hours.",
        }),
      });
      if (!res.ok) throw new Error("send failed");
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-28 text-paper md:py-40">
      <div
        className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_100%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2" aria-hidden="true">
        <div className="animate-blob h-[30rem] w-[42rem] rounded-full bg-lime/25 blur-[120px]" />
      </div>
      <span
        className="text-stroke pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-logo text-[21vw] font-extrabold leading-none opacity-60"
        aria-hidden="true"
      >
        dotstudio.
      </span>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-lime">Let’s talk</p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,6.5vw,5rem)] font-extrabold leading-[1.02] tracking-tight">
            Got a project? Let’s make it <em className="font-serif font-normal italic text-lime">unforgettable.</em>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-paper/70">
            Tell us where you’re headed — we’ll reply within 24 hours with first ideas, a timeline and a fixed quote.
            No pressure, no 40-slide pitch from us.
          </p>
        </Reveal>

        <Reveal delay={300} className="mt-10">
          {state === "sent" ? (
            <div
              className="animate-pop mx-auto flex max-w-xl items-center gap-4 rounded-3xl border border-lime/40 bg-lime/10 p-6 text-left"
              role="status"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                <CircleCheck className="h-6 w-6" />
              </span>
              <div>
                <p className="font-display text-lg font-bold">You’re in — brief received!</p>
                <p className="mt-0.5 text-sm text-paper/70">
                  We’ll reply to <span className="font-semibold text-lime">{email}</span> within 24 hours.
                </p>
              </div>
            </div>
          ) : (
            <>
              <form
                onSubmit={submit}
                noValidate
                className={cn("mx-auto flex max-w-xl flex-col gap-3 sm:flex-row", state === "invalid" && "shake")}
              >
                <label htmlFor="cta-email" className="sr-only">
                  Your work email
                </label>
                <input
                  id="cta-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setState("idle");
                  }}
                  placeholder="you@company.com"
                  className="glass-dark flex-1 rounded-full px-6 py-4 text-sm text-paper placeholder:text-paper/40 focus:outline-none focus:ring-2 focus:ring-lime"
                />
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
                <Magnetic className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={state === "sending"}
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-lime px-7 py-4 text-sm font-bold text-ink transition-all duration-300 hover:scale-[1.03] active:scale-95 disabled:cursor-wait disabled:opacity-90 disabled:hover:scale-100"
                  >
                    {state === "sending" ? (
                      <>
                        <span
                          className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink"
                          aria-hidden="true"
                        />
                        Sending…
                      </>
                    ) : (
                      <>
                        Get a quote
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </Magnetic>
              </form>
              {state === "invalid" && (
                <p className="mt-3 text-sm text-lime" role="alert">
                  Please enter a valid email address.
                </p>
              )}
              {state === "failed" && (
                <p className="mt-3 text-sm text-lime" role="alert">
                  Couldn’t send — please try again or email us directly at{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline underline-offset-2">
                    {CONTACT_EMAIL}
                  </a>
                </p>
              )}
            </>
          )}
        </Reveal>

        <Reveal delay={380} className="mt-8 flex flex-col items-center justify-center gap-3">
          <p className="text-sm text-paper/60">Prefer email? Reach us directly at</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-mono text-base font-medium text-lime underline-offset-4 transition-colors hover:text-paper hover:underline sm:text-lg"
          >
            {CONTACT_EMAIL}
          </a>
          <p className="font-mono text-[11px] text-paper/50">avg. response &lt; 24h</p>
        </Reveal>
      </div>
    </section>
  );
}
