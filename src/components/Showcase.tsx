import { useRef, useState } from "react";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { Eyebrow, Reveal } from "@/lib/ui";
import { MEDIA, WORKS } from "@/data";
import { cn } from "@/utils/cn";

const CATS = ["All", "Branding", "Video", "Motion", "Social", "Web"];

/* Draggable / keyboard-accessible before-after comparison */
function CompareSlider() {
  const [p, setP] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setP(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <Reveal className="mt-16">
      <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-ink">
        <div className="flex flex-col gap-2 px-7 pt-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-lime">
              Video · color grade
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-paper sm:text-3xl">
              Raw footage → <em className="font-serif font-normal italic text-lime">Dotbit grade</em>
            </h3>
          </div>
          <p className="pb-1 font-mono text-[11px] text-paper/50">Drag the handle — or use arrow keys</p>
        </div>

        <div
          ref={ref}
          className="relative mt-6 aspect-[16/10] w-full touch-none select-none sm:aspect-[16/8]"
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            update(e.clientX);
          }}
          onPointerMove={(e) => {
            if (dragging.current) update(e.clientX);
          }}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          {/* after (graded) */}
          <img
            src={MEDIA.compare}
            alt="Final color-graded frame from a Dotbit Studio edit"
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
          {/* before (raw) */}
          <img
            src={MEDIA.compare}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              clipPath: `inset(0 ${100 - p}% 0 0)`,
              filter: "grayscale(0.9) contrast(0.82) brightness(1.12) saturate(0.5)",
            }}
            draggable={false}
          />
          <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-paper backdrop-blur">
            Raw
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-lime px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink">
            Dotbit grade
          </span>

          {/* handle */}
          <div className="absolute inset-y-0" style={{ left: `${p}%` }} aria-hidden="false">
            <div className="absolute inset-y-0 -ml-px w-0.5 bg-lime" aria-hidden="true" />
            <div
              role="slider"
              tabIndex={0}
              aria-label="Compare raw footage with the final Dotbit grade"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(p)}
              className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lime text-ink shadow-lg shadow-black/40 outline-none focus-visible:ring-2 focus-visible:ring-paper"
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") setP((v) => Math.max(4, v - 5));
                if (e.key === "ArrowRight") setP((v) => Math.min(96, v + 5));
              }}
            >
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Showcase() {
  const [cat, setCat] = useState("All");
  const works = cat === "All" ? WORKS : WORKS.filter((w) => w.cat === cat);

  return (
    <section id="work" className="border-y border-ink/10 bg-card py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <Eyebrow>Selected work</Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
                Work that <em className="font-serif font-normal italic">works.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300",
                  cat === c
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 bg-transparent text-ink-soft hover:border-ink/40 hover:text-ink",
                )}
              >
                {c}
              </button>
            ))}
          </Reveal>
        </div>

        <div key={cat} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((w, i) => (
            <Reveal key={w.title} delay={i * 80}>
              <article
                className="group cursor-pointer overflow-hidden rounded-[1.75rem] border border-ink/10 bg-paper transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-ink/15"
                data-cursor
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={w.img}
                    alt={`${w.title} — ${w.kind}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.08]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-lime backdrop-blur">
                    {w.cat}
                  </span>
                  <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-lime text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold tracking-tight">{w.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{w.kind}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <CompareSlider />
      </div>
    </section>
  );
}
