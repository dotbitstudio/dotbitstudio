import { Play } from "lucide-react";
import { Reveal } from "@/lib/ui";
import { MEDIA } from "@/data";

export default function ReelBand({ onOpenReel }: { onOpenReel: () => void }) {
  const words = ["DESIGN", "MOTION", "EDIT", "BRAND", "STORY"];

  return (
    <section aria-label="Showreel" className="relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      {/* ambient scrolling outline text */}
      <div className="marquee absolute left-0 right-0 top-8 opacity-50" aria-hidden="true">
        <div className="marquee-track animate-marquee-fast">
          {[0, 1].map((k) =>
            words.map((w, i) => (
              <span
                key={`${k}-${i}`}
                className="text-stroke flex items-center px-6 font-display text-6xl font-extrabold uppercase tracking-tight sm:text-8xl"
              >
                {w}
                <span className="ml-6 text-4xl text-lime [text-stroke:0px] sm:text-5xl">✦</span>
              </span>
            )),
          )}
        </div>
      </div>

      <div className="animate-blob absolute -left-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-lime/20 blur-[110px]" aria-hidden="true" />

      <div className="relative mx-auto mt-28 max-w-7xl px-4 sm:px-6 md:mt-40">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-lime">Showreel 2026</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
              75 seconds of our <em className="font-serif font-normal italic text-lime">best work.</em>
            </h2>
          </Reveal>
          <Reveal delay={200} className="mt-10">
            <button
              type="button"
              onClick={onOpenReel}
              aria-label="Play the full showreel with sound"
              className="group relative block overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl shadow-black/60"
            >
              <video
                src={MEDIA.bandVideo}
                poster={MEDIA.bandPoster}
                autoPlay
                muted
                loop
                playsInline
                className="aspect-video w-full max-w-3xl object-cover opacity-90 transition duration-700 group-hover:scale-[1.02] group-hover:opacity-100"
              />
              <span className="animate-pulse-ring absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-1 h-7 w-7 fill-ink" />
              </span>
            </button>
          </Reveal>
          <Reveal delay={280}>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">
              Press play — full reel with sound opens in a player
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
