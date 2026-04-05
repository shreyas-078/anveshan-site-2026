import { useRef } from "react";
import { Link } from "react-router-dom";
import { useInView } from "framer-motion";
import { events } from "../../data/events";
import { sponsors } from "../../data/sponsors";
import { Marquee } from "../ui/Marquee";
import type { EventCategory } from "../../types";

const ease = "cubic-bezier(0.22,1,0.36,1)";

function FadeIn({
    children,
    delay = 0,
    className = "",
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });
    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(20px)",
                transition: `opacity 0.65s ${ease} ${delay}s, transform 0.65s ${ease} ${delay}s`,
            }}
        >
            {children}
        </div>
    );
}

/* ── Category grid ────────────────────────────────────────────────── */
const categories: {
    id: EventCategory;
    label: string;
    count: number;
    blurb: string;
    accent: string;
}[] = [
    {
        id: "technical",
        label: "Technical",
        count: events.filter((e) => e.category === "technical").length,
        blurb: "Web dev, black box, AI challenges, and Code Arena.",
        accent: "#8A2BE2",
    },
    {
        id: "hackathon",
        label: "Hackathon",
        count: events.filter((e) => e.category === "hackathon").length,
        blurb: "The flagship 24-hour sprint to build the future.",
        accent: "#9d45f5",
    },
    {
        id: "gaming",
        label: "Gaming",
        count: events.filter((e) => e.category === "gaming").length,
        blurb: "Valorant, BGMI, Free Fire — online tournaments.",
        accent: "#6d28d9",
    },
    {
        id: "sports",
        label: "Sports",
        count: events.filter((e) => e.category === "sports").length,
        blurb: "Cricket, football, basketball, and more.",
        accent: "#a855f7",
    },
    {
        id: "general",
        label: "General",
        count: events.filter((e) => e.category === "general").length,
        blurb: "Treasure hunts, cine quiz, and campus games.",
        accent: "#7c3aed",
    },
];

function CategoryCard({
    cat,
    delay,
}: {
    cat: (typeof categories)[0];
    delay: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });

    return (
        <div
            ref={ref}
            style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : "translateY(24px)",
                transition: `opacity 0.6s ${ease} ${delay}s, transform 0.6s ${ease} ${delay}s`,
            }}
        >
            <Link
                to={`/events?cat=${cat.id}`}
                className="group relative block border border-[#1a1a1a] p-7 overflow-hidden hover:border-[#2a2a2a] transition-colors duration-300"
            >
                {/* fill wipe on hover */}
                <span
                    aria-hidden
                    className="absolute inset-0 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                    style={{
                        transitionTimingFunction: ease,
                        background: "#0a0a0a",
                    }}
                />
                {/* left accent bar */}
                <span
                    className="absolute left-0 top-0 bottom-0 w-0.5 scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-top"
                    style={{
                        transitionTimingFunction: ease,
                        background: cat.accent,
                    }}
                />

                <p
                    className="relative z-10 font-mono text-[0.55rem] tracking-[0.4em] uppercase mb-4"
                    style={{ color: cat.accent }}
                >
                    {cat.count} event{cat.count !== 1 ? "s" : ""}
                </p>
                <p
                    className="relative z-10 font-display text-2xl sm:text-3xl font-black text-white leading-none mb-3 group-hover:translate-x-1 transition-transform duration-300"
                    style={{ transitionTimingFunction: ease }}
                >
                    {cat.label}
                </p>
                <p className="relative z-10 font-body text-sm lg:text-base text-text-muted leading-relaxed">
                    {cat.blurb}
                </p>
                <p className="relative z-10 mt-5 font-mono text-[0.6rem] text-text-muted tracking-widest group-hover:text-white transition-colors duration-200">
                    Explore &#8594;
                </p>
            </Link>
        </div>
    );
}

function CategoryGrid() {
    return (
        <section className="max-w-5xl mx-auto section-padding py-16 lg:py-24">
            <FadeIn>
                <p className="font-mono text-[0.6rem] text-text-muted tracking-[0.4em] uppercase mb-3">
                    What&rsquo;s in store
                </p>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-12">
                    Five arenas.
                    <br />
                    <span className="text-[#8A2BE2]">One stage.</span>
                </h2>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1a1a1a]">
                {categories.map((cat, i) => {
                    const isLast = i === categories.length - 1;
                    return (
                        <div
                            key={cat.id}
                            className={
                                isLast
                                    ? "bg-bg sm:col-span-2 lg:col-span-2"
                                    : "bg-bg"
                            }
                        >
                            <CategoryCard cat={cat} delay={i * 0.07} />
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

/* ── Hackathon Featured ───────────────────────────────────────────── */
function HackathonFeatured() {
    const hackathon = events.find((e) => e.id === "code-frontier");
    if (!hackathon) return null;

    return (
        <section className="bg-[#050505] border-y border-[#1a1a1a] overflow-hidden">
            <div className="max-w-6xl mx-auto section-padding py-24 lg:py-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <FadeIn>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#8A2BE2]/30 bg-[#8A2BE2]/10 mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8A2BE2] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8A2BE2]"></span>
                            </span>
                            <span className="font-mono text-[0.6rem] text-[#8A2BE2] tracking-widest uppercase">
                                Featured Event
                            </span>
                        </div>

                        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
                            Code Frontier <br />
                            <span className="text-glow-sm text-[#8A2BE2]">
                                Hackathon
                            </span>
                        </h2>

                        <p className="font-body text-base lg:text-lg text-text-muted leading-relaxed mb-8 max-w-xl">
                            {hackathon.description}
                        </p>

                        <div className="grid grid-cols-2 gap-6 mb-10">
                            <div>
                                <p className="font-mono text-[0.6rem] text-text-muted tracking-widest uppercase mb-1">
                                    Prize Pool
                                </p>
                                <p className="font-display text-2xl font-bold text-white">
                                    ₹35,000
                                </p>
                            </div>
                            <div>
                                <p className="font-mono text-[0.6rem] text-text-muted tracking-widest uppercase mb-1">
                                    Date
                                </p>
                                <p className="font-display text-2xl font-bold text-white">
                                    April 9, 2026
                                </p>
                            </div>
                            <div className="col-span-2">
                                <p className="font-mono text-[0.6rem] text-text-muted tracking-widest uppercase mb-1">
                                    Domains
                                </p>
                                <p className="font-body text-sm text-white/80">
                                    AI & ML, Web & App Dev, Cybersecurity, Open
                                    Innovation
                                </p>
                            </div>
                        </div>

                        <Link
                            to={`/events/${hackathon.id}`}
                            className="btn btn-fill"
                        >
                            View Specifics &#8594;
                        </Link>
                    </FadeIn>

                    <FadeIn delay={0.2} className="relative group">
                        {/* Image frame with decorative border */}
                        <div className="relative aspect-video lg:aspect-square overflow-hidden border border-[#2a2a2a] group-hover:border-[#8A2BE2]/50 transition-colors duration-500">
                            {hackathon.image && (
                                <img
                                    src={hackathon.image}
                                    alt="Anveshan Hackathon"
                                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                                />
                            )}
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                            {/* Scanlines for aesthetic */}
                            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
                        </div>

                        {/* Corner accents */}
                        <div className="absolute -top-3 -right-3 w-12 h-12 border-t-2 border-r-2 border-[#8A2BE2] opacity-50 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute -bottom-3 -left-3 w-12 h-12 border-b-2 border-l-2 border-[#8A2BE2] opacity-50 group-hover:opacity-100 transition-opacity" />
                    </FadeIn>
                </div>
            </div>
        </section>
    );
}

/* ── Event name marquee ───────────────────────────────────────────── */
const marqueeItems = events
    .filter((e) => e.id !== "black-box")
    .map((e) => e.name);

function EventMarquee() {
    return (
        <div className="border-t border-b border-[#1a1a1a] py-4">
            <Marquee items={marqueeItems} speed={25} />
        </div>
    );
}

/* ── Sponsor marquee ──────────────────────────────────────────────── */
function SponsorMarquee() {
    const allSponsorsWithLogos = sponsors.filter((s) => s.logo);
    // Repeat enough times so the track is wider than any viewport for seamless looping
    const repeatedSponsors = [
        ...allSponsorsWithLogos,
        ...allSponsorsWithLogos,
        ...allSponsorsWithLogos,
        ...allSponsorsWithLogos,
    ];

    return (
        <section className="py-12 bg-bg overflow-hidden opacity-50 hover:opacity-100 transition-opacity duration-700">
            <div className="container mx-auto px-6 mb-8 text-center">
                <p className="font-mono text-[0.5rem] text-text-muted tracking-[0.5em] uppercase">
                    Supported by visionary brands
                </p>
            </div>
            <Marquee
                items={repeatedSponsors.map((s, i) => (
                    <div
                        key={`${s.id}-${i}`}
                        className="flex items-center gap-4 mx-12 group"
                    >
                        {s.logo && (
                            <img
                                src={s.logo}
                                alt={s.name}
                                className="h-8 md:h-12 w-auto grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                            />
                        )}
                        <span className="font-display text-sm md:text-base text-white/20 group-hover:text-white/60 transition-colors">
                            {s.name}
                        </span>
                    </div>
                ))}
                speed={40}
            />
        </section>
    );
}

/* ── CTA band ─────────────────────────────────────────────────────── */
function CTABand() {
    return (
        <section className="border-t border-[#1a1a1a] bg-[#050505]">
            <div className="max-w-5xl mx-auto section-padding py-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
                <FadeIn>
                    <p className="font-mono text-[0.6rem] text-text-muted tracking-[0.4em] uppercase mb-2">
                        April 9–11, 2026 &mdash; JSSATE Bangalore
                    </p>
                    <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                        Find your event.
                        <br />
                        <span className="text-[#8A2BE2]">Register today.</span>
                    </p>
                </FadeIn>
                <FadeIn delay={0.1} className="shrink-0">
                    <Link to="/events" className="btn btn-fill">
                        View all events
                    </Link>
                </FadeIn>
            </div>
        </section>
    );
}

/* ── Export ───────────────────────────────────────────────────────── */
export function HomeSections() {
    return (
        <>
            <CategoryGrid />
            <HackathonFeatured />
            <EventMarquee />
            <SponsorMarquee />
            <CTABand />
        </>
    );
}
