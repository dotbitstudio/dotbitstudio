import { Clapperboard, PenTool, Share2, Sparkles, Store, type LucideIcon } from "lucide-react";

export const MEDIA = {
  heroVideo: "/videos/hero-showreel.mp4",
  heroPoster:
    "https://images.pexels.com/photos/29101881/pexels-photo-29101881.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&h=1250",
  reelVideo: "https://videos.pexels.com/video-files/7507915/7507915-hd_1920_1080_30fps.mp4",
  bandVideo: "https://videos.pexels.com/video-files/7467283/7467283-hd_1920_1080_30fps.mp4",
  bandPoster:
    "https://images.pexels.com/videos/7467283/pexels-photo-7467283.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1280&h=720",
  heroCardBrand:
    "https://images.pexels.com/photos/6373865/pexels-photo-6373865.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=600",
  heroCardEdit:
    "https://images.pexels.com/photos/39694481/pexels-photo-39694481.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=600",
  compare:
    "https://images.pexels.com/photos/6648497/pexels-photo-6648497.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=900",
};

export const SHOWREEL = {
  youtubeId: "W-r6Gm-FSPY",
  youtubeUrl: "https://www.youtube.com/watch?v=W-r6Gm-FSPY",
  duration: "1:15",
};

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const STATS: { value: number; suffix: string; label: string; decimals?: number }[] = [
  { value: 240, suffix: "+", label: "Projects shipped" },
  { value: 98, suffix: "%", label: "Clients who come back" },
  { value: 48, suffix: "h", label: "Avg. first draft" },
  { value: 4.9, suffix: "/5", label: "Average client rating", decimals: 1 },
];

export type Service = {
  icon: LucideIcon;
  title: string;
  img: string;
  desc: string;
  tags: string[];
  points?: string[];
};

export const SERVICES: Service[] = [
  {
    icon: PenTool,
    title: "Brand Identity",
    img: "https://images.pexels.com/photos/29940157/pexels-photo-29940157.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1400&h=1000",
    desc: "Strategy-led identity systems — logo, type, color and voice — built to flex from a favicon to a billboard without losing an ounce of character.",
    tags: ["Strategy", "Logo systems", "Guidelines", "Art direction"],
    points: ["Logo & wordmark systems", "Brand guidelines book", "Stationery & collateral", "Art direction & shoots"],
  },
  {
    icon: Clapperboard,
    title: "Video Editing",
    img: "https://images.pexels.com/photos/24497392/pexels-photo-24497392.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&h=700",
    desc: "Cuts that keep people watching. Pacing, color grade, sound design and captions — from 15-second ads to full-length YouTube edits.",
    tags: ["Reels & Shorts", "YouTube", "Ads", "Podcasts"],
  },
  {
    icon: Sparkles,
    title: "Motion Design",
    img: "https://images.pexels.com/photos/33797643/pexels-photo-33797643.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&h=700",
    desc: "Logo animations, animated ads, lower thirds and Lottie assets that make static brands feel alive on every screen.",
    tags: ["Logo animation", "Animated ads", "Lottie", "Explainers"],
  },
  {
    icon: Share2,
    title: "Social & Ad Creative",
    img: "https://images.pexels.com/photos/4549411/pexels-photo-4549411.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&h=700",
    desc: "Thumb-stopping static posts, carousels and thumbnails engineered for the feed — plus complete campaign kits your team can reuse.",
    tags: ["Posts", "Carousels", "Thumbnails", "Campaign kits"],
  },
  {
    icon: Store,
    title: "Web Design & Shopify",
    img: "https://images.pexels.com/photos/16675632/pexels-photo-16675632.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&h=700",
    desc: "High-converting websites and Shopify stores — designed, built and optimized to look premium and sell on autopilot.",
    tags: ["Landing pages", "Shopify builds", "CRO"],
  },
];

export type Work = {
  title: string;
  kind: string;
  cat: string;
  img: string;
  metric: string;
};

export const WORKS: Work[] = [
  {
    title: "Mahoney IT",
    kind: "Brand identity",
    cat: "Branding",
    img: "/images/mahoney-it.jpg",
    metric: "Rebrand shipped in 2 weeks",
  },
  {
    title: "Positive Kaos Store",
    kind: "Ads and promotions",
    cat: "Video",
    img: "/images/positive-kaos-store.jpg",
    metric: "1.2M views in week one",
  },
  {
    title: "Trending Motion",
    kind: "Motion identity",
    cat: "Motion",
    img: "/images/trending-motion.jpg",
    metric: "3× longer watch time",
  },
  {
    title: "Krakatoa",
    kind: "Social kit · collage series",
    cat: "Social",
    img: "/images/krakatoa.jpg",
    metric: "1.8M organic reach",
  },
  {
    title: "Anns Pictures",
    kind: "Portfolio site · design + build",
    cat: "Web",
    img: "/images/anns-pictures.jpg",
    metric: "+180% client inquiries",
  },
  {
    title: "Agustina Hat Crafter",
    kind: "Brand identity",
    cat: "Branding",
    img: "/images/agustina-hat-crafter.jpg",
    metric: "Sold out in 6 weeks",
  },
];

export const BENEFITS = [
  {
    num: "01",
    title: "Senior-only team",
    desc: "You work directly with the designers and editors doing the work. No juniors, no telephone game, no account-manager relay.",
  },
  {
    num: "02",
    title: "Fixed quotes, zero drift",
    desc: "Every project is scoped and priced up front. The number we quote is the number you pay — timeline included.",
  },
  {
    num: "03",
    title: "48-hour first drafts",
    desc: "Momentum matters. You'll see real, polished concepts within two business days of kickoff — not a vague mood board.",
  },
  {
    num: "04",
    title: "Built to scale",
    desc: "You don't just get files, you get a system: guidelines, templates and Lottie libraries your whole team can reuse.",
  },
];

export const PROCESS = [
  {
    step: "01",
    time: "Day 0",
    title: "Brief call",
    desc: "A free 20-minute call to nail your goals, audience and references. You leave with a fixed quote.",
  },
  {
    step: "02",
    time: "Within 48h",
    title: "Concepts",
    desc: "We present 2–3 distinct, fully-designed directions — real layouts and real motion, not sketches.",
  },
  {
    step: "03",
    time: "2–5 days",
    title: "Refine together",
    desc: "Structured feedback rounds until every pixel and every cut feels exactly right.",
  },
  {
    step: "04",
    time: "Day 5–7",
    title: "Deliver & support",
    desc: "Organized source files and exports in every format you need — plus 30 days of support.",
  },
];

export const FAQS = [
  {
    q: "How fast can you actually deliver?",
    a: "Most first drafts land within 48 hours of kickoff. Full brand identities typically take 2–3 weeks; a video edit usually ships in 3–5 business days. Need it faster? We offer 24-hour rush delivery on most formats for a flat 25% surcharge.",
  },
  {
    q: "What does a project cost?",
    a: "Every project is fixed-quote after a free intro call — no hourly billing, no surprise invoices.",
  },
  {
    q: "How many revisions do I get?",
    a: "As many as it takes to get it right. Standard projects include two structured revision rounds, and retainers include continuous refinement. In practice, most clients approve after round one or two.",
  },
  {
    q: "What do you need from me to start?",
    a: "Just a 20-minute call and whatever you already have — a logo, some photos, a rough brief, or even a voice note. We handle the research, concepts and production from there.",
  },
  {
    q: "Do you only work with big brands?",
    a: "No — around 60% of our clients are startups and solo founders. What matters is ambition, not headcount. We've launched brands from a kitchen table to ones you now see on billboards.",
  },
  {
    q: "Can you handle both design AND video?",
    a: "That's exactly why teams hire us. One studio, one brand voice — your static design, motion and edits all match perfectly because the same people make them.",
  },
  {
    q: "Who owns the final files?",
    a: "You do — completely. Every deliverable comes with full source files (Figma, Premiere Pro, After Effects), neatly organized and yours forever. No licensing traps, no lock-in.",
  },
];
