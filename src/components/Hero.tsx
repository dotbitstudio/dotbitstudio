import { ArrowUpRight, Play } from "lucide-react";
import { Magnetic, Reveal, Tilt, useCountUp, useInView } from "@/lib/ui";
import { MEDIA, SHOWREEL, STATS } from "@/data";

function Stat({
  value,
  decimals,
  suffix,
  label,
  start,
}: {
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  start: boolean;
}) {
  const v = useCountUp(value, start, 2000, decimals ?? 0);
  return (
    <div>
      <p className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        {v}
        <span className="text-lime-deep">{suffix}</span>
      </p>
      <p className="mt-1.5 text-sm text-ink-soft">{label}</p>
    </div>
  );
}

export default function Hero({
  onOpenReel,
  onStartProject,
}: {
  onOpenReel: () => void;
  onStartProject: () => void;
}) {
  const { ref: statsRef, inView: statsIn } = useInView<HTMLDivElement>();

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 md:pt-44 md:pb-24">
      {/* ambient background */}
      <div
        className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="animate-blob absolute -top-32 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-lime/50 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="animate-blob absolute left-[-12%] top-64 h-[26rem] w-[26rem] rounded-full bg-[#b7c8ff]/40 blur-[110px]"
        style={{ animationDelay: "-6s" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* copy */}
          <div>
            <h1 className="mt-7 font-display text-[clamp(3rem,8vw,5.9rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
              <Reveal as="span" className="block" delay={80}>
                Design &amp; video
              </Reveal>
              <Reveal as="span" className="block" delay={180}>
                that make people
              </Reveal>
              <Reveal as="span" className="block" delay={280}>
                <em className="marker font-serif font-normal italic tracking-[-0.01em]">stop scrolling.</em>
              </Reveal>
            </h1>

            <Reveal delay={380}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
                Dotbit Studio is a senior creative team crafting{" "}
                <strong className="font-semibold text-ink">brand identities</strong>,{" "}
                <strong className="font-semibold text-ink">scroll-stopping social content</strong> and{" "}
                <strong className="font-semibold text-ink">video edits</strong> that turn attention into revenue.
                No account managers, no hand-offs — just the people doing the work.
              </p>
            </Reveal>

            <Reveal delay={480} className="mt-9 flex flex-wrap items-center gap-4">
              <Magnetic>
                <button
                  type="button"
                  onClick={onStartProject}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-paper shadow-xl shadow-ink/20 transition-colors duration-300 hover:bg-black"
                >
                  Start a project
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  onClick={onOpenReel}
                  className="glass group inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold transition-transform duration-300 hover:scale-[1.03] active:scale-95"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lime">
                    <Play className="ml-0.5 h-3 w-3 fill-ink text-ink" />
                  </span>
                  Watch showreel · {SHOWREEL.duration}
                </button>
              </Magnetic>
            </Reveal>
          </div>

          {/* visual collage */}
          <Reveal delay={250} y={40} className="relative mx-auto w-full max-w-[520px]">
            <div className="relative h-[480px] sm:h-[560px]">
              <Tilt max={5} className="absolute left-0 top-8 w-[74%]">
                <button
                  type="button"
                  onClick={onOpenReel}
                  className="group relative block w-full overflow-hidden rounded-[2rem] border border-ink/10 shadow-2xl shadow-ink/25"
                  aria-label="Play the Dotbit Studio showreel"
                >
                  <video
                    className="aspect-[4/5] w-full object-cover"
                    src={MEDIA.heroVideo}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="animate-pulse-ring absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-1 h-7 w-7 fill-ink" />
                  </span>
                  <span className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-paper">
                    <span>Showreel ’26</span>
                    <span>{SHOWREEL.duration}</span>
                  </span>
                </button>
              </Tilt>

              {/* floating card: Krakatoa */}
              <div className="animate-float absolute -right-1 top-0 w-[46%] rotate-3 sm:right-0">
                <div className="glass rounded-2xl p-2.5 shadow-xl shadow-ink/10">
                  <img
                    src="/images/krakatoa.jpg"
                    alt="Krakatoa social kit collage artwork"
                    className="h-24 w-full rounded-xl object-cover sm:h-32"
                    loading="lazy"
                  />
                  <div className="flex items-center justify-between px-1.5 pb-1 pt-2">
                    <p className="text-xs font-semibold">Krakatoa — social kit</p>
                    <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[10px] uppercase text-lime">
                      Social
                    </span>
                  </div>
                </div>
              </div>

              {/* floating card: video edit */}
              <div
                className="animate-float-slow absolute bottom-24 right-0 w-[54%] -rotate-2 sm:right-2"
                style={{ animationDelay: "-3s" }}
              >
                <div className="glass rounded-2xl p-2.5 shadow-xl shadow-ink/10">
                  <img
                    src={MEDIA.heroCardEdit}
                    alt="Color grading timeline in the Dotbit editing suite"
                    className="h-24 w-full rounded-xl object-cover sm:h-32"
                    loading="lazy"
                  />
                  <div className="flex items-center justify-between px-1.5 pb-1 pt-2">
                    <p className="text-xs font-semibold">Reel cut · 0:32</p>
                    <span className="eq" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* stats */}
        <div
          ref={statsRef}
          className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-ink/10 pt-10 md:mt-28 md:grid-cols-4"
        >
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 90}>
              <Stat value={s.value} decimals={s.decimals} suffix={s.suffix} label={s.label} start={statsIn} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
