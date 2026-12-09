import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { NAV_LINKS } from "@/data";

export default function Navbar({ onStartProject }: { onStartProject: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* scroll progress */}
      <div
        className="fixed left-0 top-0 z-[60] h-[3px] bg-lime"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            aria-label="Main navigation"
            className={cn(
              "mt-3 flex items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-500 sm:px-5",
              open
                ? "border-white/10 bg-ink/85 text-paper backdrop-blur-xl"
                : scrolled
                  ? "glass shadow-lg shadow-ink/5"
                  : "border-transparent bg-transparent",
            )}
          >
            <a
              href="#top"
              className={cn("flex items-center rounded-full transition-all duration-500", open && "bg-paper px-4 py-1.5")}
              aria-label="Dotbit Studio — back to top"
              onClick={() => setOpen(false)}
            >
              <img src="/images/dotbit-logo.png" alt="Dotbit Studio" className="h-9 w-auto" />
            </a>

            <ul className="hidden items-center gap-8 md:flex">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={cn("u-link text-sm font-medium", open ? "text-paper" : "text-ink")}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onStartProject}
                className={cn(
                  "group hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.04] active:scale-95 sm:inline-flex",
                  open ? "bg-lime text-ink" : "bg-ink text-paper hover:bg-black",
                )}
              >
                Start a project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                className={cn(
                  "inline-flex h-10 w-10 items-center justify-center rounded-full border md:hidden",
                  open ? "border-white/20 text-paper" : "border-ink/15 text-ink",
                )}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* mobile menu overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 text-paper transition-all duration-500 md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <ul className="space-y-1">
          {NAV_LINKS.map((l, i) => (
            <li
              key={l.href}
              style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
              className={cn(
                "transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
            >
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="group flex items-center justify-between border-b border-white/10 py-4 font-display text-4xl font-bold tracking-tight"
              >
                {l.label}
                <ArrowUpRight className="h-7 w-7 text-lime transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </li>
          ))}
        </ul>
        <div
          style={{ transitionDelay: open ? "420ms" : "0ms" }}
          className={cn("transition-all duration-500", open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")}
        >
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onStartProject();
            }}
            tabIndex={open ? 0 : -1}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-lime px-6 py-4 font-semibold text-ink"
          >
            Start a project <ArrowUpRight className="h-5 w-5" />
          </button>
          <p className="mt-4 text-center font-mono text-xs text-paper/60">dotbitstudio@gmail.com · replies within 24h</p>
        </div>
      </div>
    </>
  );
}
