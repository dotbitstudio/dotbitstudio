import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Star } from "lucide-react";
import { cn } from "@/utils/cn";

/* IntersectionObserver hook — fires once when the element enters the viewport */
export function useInView<T extends HTMLElement = HTMLDivElement>(opts?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px", ...opts },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, inView };
}

type RevealTag = "div" | "span" | "p" | "h1" | "h2" | "h3" | "section" | "ul" | "li" | "figure";

/* Scroll-reveal wrapper with configurable stagger delay + distance */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: RevealTag;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const Tag = as as "div";
  return (
    <Tag
      ref={ref}
      className={cn("rv", inView && "is-in", className)}
      style={{ "--rv-d": `${delay}ms`, "--rv-y": `${y}px` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/* Animated counter, starts when `start` becomes true */
export function useCountUp(target: number, start: boolean, duration = 1800, decimals = 0) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return val.toFixed(decimals);
}

/* Magnetic hover — element gently follows the cursor */
export function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={cn("inline-block will-change-transform", className)}
      style={{ transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)" }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${
          (e.clientY - r.top - r.height / 2) * strength
        }px)`;
      }}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </div>
  );
}

/* Subtle 3D tilt on hover (fine pointers only) */
export function Tilt({
  children,
  max = 6,
  className,
}: {
  children: ReactNode;
  max?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fine =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!fine) return <div className={className}>{children}</div>;

  return (
    <div
      ref={ref}
      className={cn("will-change-transform", className)}
      style={{ transition: "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)", transformStyle: "preserve-3d" }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = "transform 0.1s linear";
        el.style.transform = `perspective(1000px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
      }}
      onMouseLeave={() => {
        const el = ref.current;
        if (!el) return;
        el.style.transition = "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
        el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
      }}
    >
      {children}
    </div>
  );
}

/* Brand wordmark — chunky rounded logotype with the signature lime dot */
export function Wordmark({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "font-logo font-extrabold leading-none tracking-tight",
        light ? "text-paper" : "text-ink",
        className,
      )}
    >
      dotstudio<span className="text-lime">.</span>
    </span>
  );
}

/* Mono eyebrow label with lime square bullet */
export function Eyebrow({
  children,
  dark = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-xs font-medium uppercase tracking-[0.25em]",
        dark ? "text-lime" : "text-ink-soft",
        className,
      )}
    >
      <span className="mr-2.5 inline-block h-2 w-2 rounded-[3px] bg-lime align-middle" aria-hidden="true" />
      {children}
    </p>
  );
}

/* 5-star row */
export function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5", className)} role="img" aria-label="Rated 5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-lime text-ink" aria-hidden="true" />
      ))}
    </span>
  );
}
