import { ArrowUp } from "lucide-react";
import { NAV_LINKS } from "@/data";

/* Inline brand glyphs (lucide no longer ships brand icons) */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" />
    </svg>
  );
}
function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 9.3v5.4l4.8-2.7z" fill="currentColor" />
    </svg>
  );
}
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7.6 10.2V17M7.6 7.1v.1M11.4 17v-4.1a2.6 2.6 0 0 1 5.2 0V17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

const SOCIALS = [
  { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com/dotbitstudio" },
  { icon: YoutubeIcon, label: "YouTube", href: "https://www.youtube.com/@dotbitvisualstudio" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://www.linkedin.com/company/dotbit-visual-studio" },
];

const SERVICE_LINKS = ["Brand identity", "Video editing", "Motion design", "Social & ads", "Web Design & Shopify", "Retainers"];
const STUDIO_LINKS = [...NAV_LINKS, { label: "Contact", href: "#contact" }];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink pt-16 pb-8 text-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <img src="/images/dotbit-logo-footer.png" alt="Dotbit Studio" className="h-20 w-auto" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/60">
              A senior creative studio for brands that refuse to blend in. Graphic design &amp; video editing —
              delivered fast, refined obsessively.
            </p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Dotbit Studio on ${s.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-paper/70 transition-all duration-300 hover:border-lime hover:bg-lime hover:text-ink"
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Studio links">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-paper/40">Studio</p>
            <ul className="mt-5 space-y-3">
              {STUDIO_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="u-link text-sm text-paper/75 hover:text-paper">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Service links">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-paper/40">Services</p>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((l) => (
                <li key={l}>
                  <a href="#services" className="u-link text-sm text-paper/75 hover:text-paper">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-paper/40">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-paper/75">
              <li>
                <a href="mailto:dotbitstudio@gmail.com" className="u-link hover:text-paper">
                  dotbitstudio@gmail.com
                </a>
              </li>
              <li>Remote-first · working worldwide</li>
              <li className="text-paper/50">Avg. response &lt; 24h</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="font-mono text-xs text-paper/45">© 2026 Dotbit Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#top" className="u-link font-mono text-xs text-paper/45 hover:text-paper">
              Privacy
            </a>
            <a href="#top" className="u-link font-mono text-xs text-paper/45 hover:text-paper">
              Terms
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-paper/70 transition-all duration-300 hover:border-lime hover:bg-lime hover:text-ink"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
