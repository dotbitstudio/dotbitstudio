import { ArrowUpRight } from "lucide-react";
import { Eyebrow, Magnetic, Reveal } from "@/lib/ui";
import { BENEFITS, PROCESS } from "@/data";

export default function Benefits({ onStartProject }: { onStartProject: () => void }) {
  return (
    <section id="process" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* sticky left column */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow>Why Dotbit</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
                A studio built for speed <em className="font-serif font-normal italic">and</em> craft.
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-md leading-relaxed text-ink-soft">
                We're a small, senior team on purpose. It means faster decisions, sharper work and a process you'll
                actually enjoy being part of.
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-9">
              <Magnetic>
                <button
                  type="button"
                  onClick={onStartProject}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-paper transition-colors duration-300 hover:bg-black"
                >
                  Book a free intro call
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </Magnetic>
            </Reveal>
          </div>

          {/* benefit rows */}
          <div>
            {BENEFITS.map((b, i) => (
              <Reveal key={b.num} delay={i * 100}>
                <div className="group flex gap-6 border-t border-ink/10 py-8 transition-colors duration-300 last:border-b hover:bg-card/70 sm:gap-10">
                  <span className="font-display text-4xl font-extrabold tracking-tight text-ink/15 transition-colors duration-300 group-hover:text-lime-deep sm:text-5xl">
                    {b.num}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{b.title}</h3>
                    <p className="mt-2.5 max-w-xl leading-relaxed text-ink-soft">{b.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* process steps */}
        <div className="mt-24 md:mt-32">
          <Reveal>
            <p className="text-center font-mono text-xs font-medium uppercase tracking-[0.3em] text-ink-soft">
              How it works
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((s, i) => (
              <Reveal key={s.step} delay={i * 100}>
                <div className="group relative h-full rounded-3xl border border-ink/10 bg-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-ink/25 hover:shadow-xl hover:shadow-ink/10">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-lime font-display text-sm font-extrabold text-ink">
                      {s.step}
                    </span>
                    <span className="rounded-full border border-ink/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                      {s.time}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
