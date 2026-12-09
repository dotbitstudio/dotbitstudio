import { ArrowUpRight, Check, Repeat } from "lucide-react";
import { Eyebrow, Reveal } from "@/lib/ui";
import { SERVICES } from "@/data";

export default function Services({ onStartProject }: { onStartProject: () => void }) {
  const [tall, ...rest] = SERVICES;
  const TallIcon = tall.icon;

  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <Eyebrow>What we do</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
                Two crafts. <em className="font-serif font-normal italic">One studio.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="max-w-md leading-relaxed text-ink-soft">
              Everything your brand needs to look sharp and move sharp — designed and edited by the same senior team,
              so nothing gets lost in translation.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* tall feature card */}
          <Reveal className="md:col-span-2 lg:row-span-2">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ink/10">
              <div className="relative h-64 overflow-hidden sm:h-80">
                <img
                  src={tall.img}
                  alt="Designer sketching brand concepts on a drawing tablet"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute left-5 top-5 rounded-full bg-paper/90 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-widest backdrop-blur">
                  Most popular
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime">
                    <TallIcon className="h-5 w-5 text-ink" />
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{tall.title}</h3>
                </div>
                <p className="mt-4 max-w-lg leading-relaxed text-ink-soft">{tall.desc}</p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {tall.points?.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm font-medium">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-lime">
                        <Check className="h-3 w-3" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={onStartProject}
                  className="mt-8 inline-flex w-fit items-center gap-2 font-semibold underline-offset-4 transition-colors hover:text-ink-soft hover:underline"
                >
                  Start a brand project <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          </Reveal>

          {/* standard cards */}
          {rest.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={120 + i * 90}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-ink/25 hover:shadow-xl hover:shadow-ink/10">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.title}
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-lime text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-lime">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-xl font-bold tracking-tight">{s.title}</h3>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {s.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-ink/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink-soft"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* lime retainer card */}
          <Reveal delay={200} className="md:col-span-2 lg:col-span-1">
            <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-lime p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-lime/40">
              <Repeat className="animate-spin-slow absolute -right-5 -top-5 h-28 w-28 text-ink/10" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-ink/60">
                  Monthly retainer
                </p>
                <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink">
                  Your on-demand design &amp; edit team.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  Unlimited requests, 48-hour average turnaround, pause or cancel anytime.
                </p>
              </div>
              <button
                type="button"
                onClick={onStartProject}
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-transform duration-300 group-hover:scale-[1.04] active:scale-95"
              >
                Ask about retainers <ArrowUpRight className="h-4 w-4" />
              </button>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
