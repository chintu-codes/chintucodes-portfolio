import React, { useRef } from "react";
import {
    motion,
    useMotionValue,
    useSpring,
    useTransform,
    useScroll,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { RevealText, Reveal } from "../Reveal";
import { TID } from "../../lib/testIds";
import { SOCIAL } from "../../lib/data";

const EASE = [0.16, 1, 0.3, 1];

/* -------------------------------------------------------------------------- */
/*  PortraitFrame                                                              */
/*  A glass-bezel card that houses the portrait. Cursor-driven 3D tilt,        */
/*  ambient glow, and orbital rings — no eye / blink / wink animations.        */
/* -------------------------------------------------------------------------- */
const PortraitFrame = () => {
    const ref = useRef(null);

    // cursor → normalized [-1, 1]
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const spring = { stiffness: 140, damping: 18, mass: 0.6 };
    const sx = useSpring(mx, spring);
    const sy = useSpring(my, spring);

    // subtle premium 3D tilt (max ±10° / ±7°)
    const rotY = useTransform(sx, [-1, 1], [-10, 10]);
    const rotX = useTransform(sy, [-1, 1], [7, -7]);

    // Cursor-following highlight position
    const lightX = useTransform(sx, [-1, 1], [15, 85]);
    const lightY = useTransform(sy, [-1, 1], [15, 85]);
    const lightBg = useTransform(
        [lightX, lightY],
        ([x, y]) =>
            `radial-gradient(circle at ${x}% ${y}%, rgba(255,236,196,0.22), rgba(255,236,196,0) 55%)`,
    );

    // Parallax offset for the portrait *inside* the frame (image drifts opposite to
    // the tilt to reinforce depth — the frame turns, the subject stays engaged).
    const imgX = useTransform(sx, [-1, 1], [8, -8]);
    const imgY = useTransform(sy, [-1, 1], [5, -5]);

    const onMove = (e) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        mx.set(Math.max(-1, Math.min(1, nx)));
        my.set(Math.max(-1, Math.min(1, ny)));
    };
    const onLeave = () => {
        mx.set(0);
        my.set(0);
    };

    return (
        <div
            ref={ref}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            data-testid="hero-portrait-frame"
            className="group relative w-full aspect-[4/5] max-w-[440px] sm:max-w-[480px] mx-auto"
            style={{ perspective: 1200, perspectiveOrigin: "50% 50%" }}
        >
            {/* Orbital rings — sit behind the card and rotate slowly, faster on hover */}
            <motion.svg
                aria-hidden
                viewBox="0 0 400 500"
                className="pointer-events-none absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
                animate={{ rotate: 360 }}
                transition={{
                    duration: 60,
                    ease: "linear",
                    repeat: Infinity,
                }}
            >
                <defs>
                    <linearGradient id="orbitA" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="rgba(240,220,180,0)" />
                        <stop offset="50%" stopColor="rgba(240,220,180,0.35)" />
                        <stop offset="100%" stopColor="rgba(240,220,180,0)" />
                    </linearGradient>
                </defs>
                <ellipse
                    cx="200"
                    cy="250"
                    rx="190"
                    ry="240"
                    fill="none"
                    stroke="url(#orbitA)"
                    strokeWidth="1"
                    transform="rotate(-14 200 250)"
                />
                <circle cx="392" cy="380" r="3" fill="rgba(240,220,180,0.55)" />
            </motion.svg>

            <motion.svg
                aria-hidden
                viewBox="0 0 400 500"
                className="pointer-events-none absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
                animate={{ rotate: -360 }}
                transition={{
                    duration: 90,
                    ease: "linear",
                    repeat: Infinity,
                }}
            >
                <ellipse
                    cx="200"
                    cy="250"
                    rx="205"
                    ry="230"
                    fill="none"
                    stroke="rgba(240,220,180,0.10)"
                    strokeWidth="1"
                    strokeDasharray="1 6"
                    transform="rotate(20 200 250)"
                />
            </motion.svg>

            {/* Ambient bloom behind card */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                    background:
                        "radial-gradient(ellipse 70% 55% at 50% 45%, rgba(240,220,180,0.10), rgba(240,220,180,0) 65%)",
                }}
            />

            {/* Tilt / emergence layer — style-based transforms only (no animate) */}
            <motion.div
                className="relative h-full w-full will-change-transform"
                style={{
                    rotateX: rotX,
                    rotateY: rotY,
                    transformStyle: "preserve-3d",
                }}
            >
                {/* Idle floating layer — animates translateY only so it never
                    competes with the parent 3D tilt. */}
                <motion.div
                    className="relative h-full w-full"
                    style={{ transformStyle: "preserve-3d" }}
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    {/* The glass card */}
                    <div className="absolute inset-0 rounded-[36px] overflow-hidden border border-[#d8bf8a]/30 bg-white/[0.015] backdrop-blur-[2px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-700 group-hover:border-[#e6c98a]/60">
                        {/* Inner golden hairline */}
                        <div className="absolute inset-[6px] rounded-[30px] border border-[#e6c98a]/15 pointer-events-none" />

                        {/* Subtle top gloss */}
                        <div
                            className="pointer-events-none absolute inset-x-0 top-0 h-1/3 rounded-t-[36px]"
                            style={{
                                background:
                                    "linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(255,255,255,0))",
                            }}
                        />

                        {/* Portrait — the full figure fits inside the card via
                            object-contain, anchored to the bottom so the head sits
                            in the upper-middle of the frame. Parallax on inner div. */}
                        <div className="absolute inset-0 flex items-end justify-center overflow-hidden rounded-[36px]">
                            <motion.div
                                className="relative h-full w-full"
                                style={{ x: imgX, y: imgY }}
                            >
                                <img
                                    src="/assets/portrait.png"
                                    alt="Portrait"
                                    draggable={false}
                                    className="absolute inset-0 h-full w-full object-contain object-bottom select-none pointer-events-none transition-[filter] duration-700 group-hover:[filter:drop-shadow(0_30px_40px_rgba(0,0,0,0.55))_brightness(1.05)]"
                                />
                            </motion.div>
                        </div>

                        {/* Cursor-driven soft light */}
                        <motion.div
                            aria-hidden
                            className="pointer-events-none absolute inset-0 rounded-[30px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                            style={{ background: lightBg }}
                        />

                        {/* Deep vignette to bond image into card */}
                        <div
                            aria-hidden
                            className="pointer-events-none absolute inset-0 rounded-[36px]"
                            style={{
                                background:
                                    "radial-gradient(120% 90% at 50% 110%, rgba(0,0,0,0.7), rgba(0,0,0,0) 55%)",
                            }}
                        />
                    </div>

                    {/* Scroll-to-explore rotating badge */}
                    <a
                        href="#about"
                        data-testid="hero-scroll-badge"
                        className="absolute -bottom-6 -right-2 md:-right-6 h-24 w-24 rounded-full border border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-center overflow-hidden group/badge"
                    >
                        <motion.svg
                            viewBox="0 0 100 100"
                            className="absolute inset-0 h-full w-full"
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 18,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        >
                            <defs>
                                <path
                                    id="scrollArc"
                                    d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
                                />
                            </defs>
                            <text
                                fill="hsl(48 15% 80%)"
                                fontFamily="Geist Mono, monospace"
                                fontSize="7.5"
                                letterSpacing="2.6"
                            >
                                <textPath href="#scrollArc" startOffset="0">
                                    SCROLL · TO · EXPLORE ·  · 
                                </textPath>
                            </text>
                        </motion.svg>
                        <motion.span
                            className="relative z-[1] text-ivory"
                            animate={{ y: [0, 4, 0] }}
                            transition={{
                                duration: 2.2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <ArrowDown className="h-4 w-4" />
                        </motion.span>
                    </a>
                </motion.div>
            </motion.div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/*  Hero                                                                       */
/* -------------------------------------------------------------------------- */
const Hero = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

    return (
        <section
            id="top"
            ref={sectionRef}
            data-testid={TID.hero.root}
            style={{ position: "relative" }}
            className="relative min-h-[100svh] w-full overflow-hidden"
        >
            {/* ambient bg glow parallax */}
            <motion.div
                aria-hidden
                style={{ y: bgY }}
                className="pointer-events-none absolute inset-0 ambient-glow"
            />

            {/* hairlines */}
            <div className="pointer-events-none absolute inset-x-0 top-[18%] hairline opacity-40" />

            {/* Top-centered eyebrow */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
                className="relative z-10 pt-28 md:pt-32 flex items-center justify-center gap-3 font-mono"
                data-testid={TID.hero.eyebrow}
            >
                <span className="h-px w-10 bg-white/25" />
                <span className="eyebrow font-mono">
                    Portfolio — ChintuCodes
                </span>
                <span className="h-px w-10 bg-white/25" />
            </motion.div>

            {/* Split content */}
            <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 pt-16 md:pt-20 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
                    {/* LEFT */}
                    <div className="lg:col-span-7 order-2 lg:order-1">
                        <h1
                            data-testid={TID.hero.headline}
                            className="font-display text-ivory leading-[0.98]"
                            style={{
                                fontSize: "clamp(2.75rem, 7.4vw, 6.75rem)",
                                letterSpacing: "-0.04em",
                            }}
                        >
                            <span className="block">
                                <RevealText
                                    text="Building software"
                                    delay={0.2}
                                />
                            </span>
                            <span className="block italic text-ivory-dim">
                                <RevealText
                                    text="& products "
                                    delay={0.5}
                                    stagger={0.06}
                                />
                            </span>
                            <span className="block italic text-ivory-dim">
                                <RevealText
                                    text="that feels effortless."
                                    delay={0.5}
                                    stagger={0.06}
                                />
                            </span>
                        </h1>

                        <Reveal delay={0.95} y={16}>
                            <p
                                data-testid={TID.hero.sub}
                                className="mt-8 max-w-lg text-[1.02rem] md:text-[1.08rem] leading-[1.65] text-ivory-dim"
                            >
                                Creating responsive frontends, reliable backends, and scalable applications with a focus on performance, usability, and maintainable code.
                            </p>
                        </Reveal>

                        <Reveal delay={1.1} y={16}>
                            <div className="mt-10 flex flex-wrap items-center gap-3">
                                <a
                                    href="#projects"
                                    data-testid={TID.hero.ctaPrimary}
                                    className="group inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-[0.9rem] font-medium text-obsidian hover:bg-white transition-all duration-300"
                                >
                                    View selected work
                                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>
                                <a
                                    href="#contact"
                                    data-testid={TID.hero.ctaSecondary}
                                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-7 py-3.5 text-[0.9rem] text-ivory hover:bg-white/[0.06] hover:border-white/25 transition-all duration-300"
                                >
                                    Start a conversation
                                </a>
                            </div>
                        </Reveal>

                        <Reveal delay={1.25} y={12}>
                            <div className="mt-12 flex items-center gap-5 text-[0.86rem] text-ivory-muted">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 status-dot" />
                                {SOCIAL.map((s, i) => (
                                    <React.Fragment key={s.k}>
                                        <a
                                            href={s.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            data-testid={`hero-social-${s.k}`}
                                            className="link-underline text-ivory-dim hover:text-ivory transition-colors"
                                        >
                                            {s.label}
                                        </a>
                                        {i < SOCIAL.length - 1 && (
                                            <span className="text-ivory-muted/40">
                                                |
                                            </span>
                                        )}
                                    </React.Fragment>
                                ))}
                            </div>
                        </Reveal>
                    </div>

                    {/* RIGHT — Portrait frame */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1, delay: 0.6, ease: EASE }}
                        className="lg:col-span-5 order-1 lg:order-2"
                    >
                        <PortraitFrame />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
