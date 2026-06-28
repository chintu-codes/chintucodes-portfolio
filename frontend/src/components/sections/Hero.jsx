import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { RevealText, Reveal } from "../Reveal";
import LivingPortrait from "../LivingPortrait";
import { TID } from "../../lib/testIds";

const EASE = [0.16, 1, 0.3, 1];

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });
    const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
    const titleOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

    // cursor-aware spotlight
    const spotRef = useRef(null);
    useEffect(() => {
        const el = spotRef.current;
        if (!el) return;
        const onMove = (e) => {
            const rect = el.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            el.style.setProperty("--mx", `${x}%`);
            el.style.setProperty("--my", `${y}%`);
        };
        window.addEventListener("mousemove", onMove);
        return () => window.removeEventListener("mousemove", onMove);
    }, []);

    return (
        <section
            id="top"
            ref={ref}
            data-testid={TID.hero.root}
            style={{ position: "relative" }}
            className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center"
        >
            {/* ambient gradient glow (parallax) */}
            <motion.div
                style={{ y: glowY }}
                className="pointer-events-none absolute inset-0 ambient-glow"
                aria-hidden="true"
            />

            {/* cursor-aware spotlight */}
            <div
                ref={spotRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(600px circle at var(--mx,50%) var(--my,40%), hsl(48 30% 80% / 0.05), transparent 60%)",
                }}
            />

            {/* subtle horizontal hairlines */}
            <div className="pointer-events-none absolute inset-x-0 top-[18%] hairline opacity-60" />
            <div className="pointer-events-none absolute inset-x-0 bottom-[18%] hairline opacity-60" />

            <motion.div
                style={{ y: titleY, opacity: titleOpacity }}
                className="relative z-10 mx-auto max-w-6xl px-6 md:px-12 text-center"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.1, delay: 0.05, ease: EASE }}
                    className="mb-10 md:mb-12 flex justify-center"
                >
                    <LivingPortrait size={132} />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
                    className="flex items-center justify-center gap-3 mb-10 md:mb-14 font-mono"
                    data-testid={TID.hero.eyebrow}
                >
                    <span className="h-px w-8 bg-white/25" />
                    <span className="eyebrow font-mono">
                        Portfolio — Volume Seven
                    </span>
                    <span className="h-px w-8 bg-white/25" />
                </motion.div>

                <h1
                    data-testid={TID.hero.headline}
                    className="font-display text-ivory leading-[0.98]"
                    style={{
                        fontSize: "clamp(3.5rem, 9.5vw, 9.5rem)",
                        letterSpacing: "-0.045em",
                    }}
                >
                    <span className="block">
                        <RevealText text="Design that speaks" delay={0.25} />
                    </span>
                    <span className="block italic text-ivory-dim">
                        <RevealText
                            text="when words go quiet."
                            delay={0.55}
                            stagger={0.07}
                        />
                    </span>
                </h1>

                <Reveal delay={1.05} y={20}>
                    <p
                        data-testid={TID.hero.sub}
                        className="mx-auto mt-10 max-w-xl text-[1.02rem] md:text-[1.08rem] leading-[1.65] text-ivory-dim"
                    >
                        Independent design engineer crafting unhurried digital
                        experiences for founders, studios, and quiet brands.
                    </p>
                </Reveal>

                <Reveal delay={1.25} y={20}>
                    <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
                        <a
                            href="#projects"
                            data-testid={TID.hero.ctaPrimary}
                            className="group inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3.5 text-[0.86rem] font-medium text-obsidian hover:bg-white transition-all duration-300"
                        >
                            <span>View selected work</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                        <a
                            href="#contact"
                            data-testid={TID.hero.ctaSecondary}
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-6 py-3.5 text-[0.86rem] text-ivory hover:bg-white/[0.06] hover:border-white/25 transition-all duration-300"
                        >
                            Start a conversation
                        </a>
                    </div>
                </Reveal>
            </motion.div>

            {/* scroll hint */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6, duration: 1 }}
                data-testid={TID.hero.scrollHint}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-ivory-muted"
            >
                <span className="eyebrow">scroll</span>
                <motion.span
                    animate={{ y: [0, 6, 0] }}
                    transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <ArrowDown className="h-4 w-4" />
                </motion.span>
            </motion.div>
        </section>
    );
};

export default Hero;
