import { useState } from "react";
import { Plus } from "lucide-react";
import { Eyebrow, Reveal } from "@/lib/ui";
import { FAQS } from "@/data";
import { cn } from "@/utils/cn";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="border-y border-ink/10 bg-card py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              Questions, <em className="font-serif font-normal italic">answered.</em>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 rounded-3xl border border-ink/10 bg-paper p-6">
              <p className="font-semibold">Still curious about something?</p>
              <p className="mt-1.5 text-sm text-ink-soft">
                We reply to every email personally — usually within a few hours.
              </p>
              <a href="mailto:dotbitstudio@gmail.com" className="u-link mt-3 inline-block font-mono text-sm font-medium">
                dotbitstudio@gmail.com
              </a>
            </div>
          </Reveal>
        </div>

        <div>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 60}>
                <div className="border-b border-ink/10 first:border-t">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-display text-lg font-bold tracking-tight transition-colors duration-300 group-hover:text-ink-soft sm:text-xl">
                        {f.q}
                      </span>
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-all duration-500",
                          isOpen && "rotate-45 border-ink bg-lime",
                        )}
                        aria-hidden="true"
                      >
                        <Plus className="h-5 w-5" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className={cn("acc", isOpen && "open")}
                  >
                    <div className="acc-inner">
                      <p className="max-w-2xl pb-7 leading-relaxed text-ink-soft">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
