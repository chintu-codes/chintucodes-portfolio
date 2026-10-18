import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "../Reveal";
import { HACKATHONS } from "../../lib/data";
import { TID } from "../../lib/testIds";

const HackathonRow = ({ hackathon, i, isListExpanded }) => {
    const images = useMemo(() => {
        return Array.isArray(hackathon.images)
            ? hackathon.images.filter(Boolean)
            : [];
    }, [hackathon.images]);
    const eventName = hackathon.event || `Hackathon ${i + 1}`;
    const marqueeImages = [...images, ...images];

    return (
        <>
            <Reveal delay={i * 0.05}>
                <article
                    data-testid={TID.hackathons.row(i)}
                    onClick={(event) => {
                        if (event.target.closest("a")) return;
                        window.open(hackathon.url, "_blank", "noopener,noreferrer");
                    }}
                    onKeyDown={(event) => {
                        if (event.key !== "Enter" && event.key !== " ") return;
                        event.preventDefault();
                        window.open(hackathon.url, "_blank", "noopener,noreferrer");
                    }}
                    role="link"
                    tabIndex={0}
                    className="group grid cursor-pointer grid-cols-12 gap-4 border-b border-white/10 py-7 transition-colors duration-500 hover:bg-white/[0.02] md:gap-6 md:py-8"
                >
                    <div className="col-span-2 font-mono text-[0.78rem] tracking-wider text-ivory-muted">
                        {hackathon.index}
                    </div>
                    <div className="col-span-10 min-w-0 md:col-span-6">
                        <div className="flex items-start justify-between gap-4">
                            <a
                                href={hackathon.url}
                                target="_blank"
                                rel="noreferrer"
                                data-testid={TID.hackathons.link(i)}
                                aria-label={`Open ${eventName}`}
                                className="group/link inline-flex items-center gap-2 font-display text-[1.55rem] leading-[1.1] tracking-tight text-sky-400 transition-colors hover:text-sky-300 md:text-[1.8rem]"
                            >
                                {eventName}
                                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-sky-400 transition-transform duration-500 group-hover/link:rotate-[-30deg] group-hover/link:text-sky-300" />
                            </a>
                        </div>
                        {hackathon.role && <p className="mt-2 text-[0.9rem] text-ivory-muted">{hackathon.role}</p>}
                        <p className="mt-4 max-w-md break-words text-[0.92rem] leading-relaxed text-ivory-dim">{hackathon.note}</p>
                    </div>
                    <div className={`col-span-10 col-start-3 mt-1 min-w-0 overflow-hidden rounded-xl md:col-span-4 md:col-start-auto ${
                        isListExpanded && images.length > 0
                            ? "opacity-100"
                            : "opacity-0"
                    } transition-opacity duration-700`}>
                        <div className="relative h-28 w-full overflow-hidden md:h-36">
                            <div className="marquee-track flex h-full w-max gap-3 py-2">
                                {marqueeImages.map((image, imageIndex) => (
                                    <img
                                        key={`${image}-${imageIndex}`}
                                        src={image}
                                        alt=""
                                        aria-hidden={imageIndex >= images.length}
                                        className="h-full w-44 shrink-0 rounded-lg object-cover md:w-56"
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                    <div
                        data-testid={TID.hackathons.details(i)}
                        className="col-span-12 grid max-h-0 min-w-0 grid-cols-1 overflow-hidden opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:mt-5 group-hover:max-h-[32rem] group-hover:opacity-100 sm:grid-cols-2 md:col-start-3 md:col-span-10 md:grid-cols-4"
                    >
                        {hackathon.team && <div className="border-t border-white/10 pt-3 pr-5">
                            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ivory-muted">Team</span>
                            <p className="mt-2 text-[0.84rem] text-ivory-dim">{hackathon.team}</p>
                        </div>}
                        {hackathon.location && <div className="border-t border-white/10 pt-3 pr-5">
                            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ivory-muted">Location</span>
                            <p className="mt-2 text-[0.84rem] text-ivory-dim">{hackathon.location}</p>
                        </div>}
                        {hackathon.stack && <div className="border-t border-white/10 pt-3 pr-5">
                            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ivory-muted">Stack</span>
                            <p className="mt-2 text-[0.84rem] text-ivory-dim">{hackathon.stack}</p>
                        </div>}
                        {hackathon.outcome && <div className="border-t border-white/10 pt-3">
                            <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ivory-muted">Outcome</span>
                            <p className="mt-2 text-[0.84rem] leading-relaxed text-ivory-dim">{hackathon.outcome}</p>
                        </div>}
                        {hackathon.problem && <div className="col-span-full mt-4 border-l border-white/20 pl-3 text-[0.84rem] leading-relaxed text-ivory-dim">
                            <span className="mr-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ivory-muted">Problem</span>
                            {hackathon.problem}
                        </div>}
                    </div>
                </article>
            </Reveal>
        </>
    );
};

const Hackathons = () => {
    const [isListExpanded, setIsListExpanded] = useState(false);

    useEffect(() => {
        if (!isListExpanded) return undefined;

        const onKeyDown = (event) => {
            if (event.key === "Escape") setIsListExpanded(false);
        };

        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isListExpanded]);

    return (
        <section
            id="hackathons"
            data-testid={TID.hackathons.root}
            className="relative w-full border-t border-white/[0.06] py-32 md:py-40 lg:py-48"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-12">
                <Reveal>
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
                        <div className="lg:col-span-5">
                            <div className="mb-6 flex items-center gap-3">
                                <span className="font-mono text-[0.72rem] tracking-[0.25em] text-ivory-muted">
                                    03 /
                                </span>
                                <span className="eyebrow">Hackathons</span>
                            </div>
                            <h2
                                data-gsap-heading
                                className={`font-display leading-[1.04] text-ivory transition-all duration-500 ${
                                    isListExpanded
                                        ? "blur-[3px] opacity-45"
                                        : "blur-0 opacity-100"
                                }`}
                                style={{
                                    fontSize: "clamp(2.4rem, 5vw, 4.2rem)",
                                    letterSpacing: "-0.03em",
                                    
                                }}
                            >
                                I like building{" "}
                                <span data-gsap-accent className="inline-block italic text-red-400">under pressure.</span>
                            </h2>
                            <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-ivory-dim">
                                Hackathons keep me close to the problem: think clearly, collaborate quickly, and ship something people can use.
                            </p>
                        </div>

                        <div
                            className="lg:col-span-7"
                            onMouseEnter={() => setIsListExpanded(true)}
                            onMouseLeave={() => setIsListExpanded(false)}
                        >
                            <motion.div
                                aria-hidden="true"
                                initial={false}
                                animate={{
                                    opacity: isListExpanded ? 1 : 0,
                                    pointerEvents: isListExpanded ? "auto" : "none",
                                }}
                                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                                className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-sm"
                            />
                            <motion.div
                                layout
                                layoutId="hackathon-list"
                                aria-label="Hackathon events"
                                className={`${
                                    isListExpanded
                                        ? "fixed left-6 right-6 top-[8vh] z-[80] h-[84vh] max-h-none rounded-2xl border border-white/15 bg-black/95 p-6 shadow-2xl shadow-black/60 backdrop-blur-xl md:left-[8vw] md:right-[8vw] md:top-[8vh] md:h-[84vh] md:p-10 lg:left-[10vw] lg:right-[10vw] lg:top-[10vh] lg:h-[80vh] lg:p-12"
                                        : "max-h-[min(82vh,60rem)] border-t border-white/10"
                                } overflow-y-auto overscroll-contain pr-2`}
                                transition={{
                                    layout: {
                                        duration: 0.8,
                                        ease: [0.16, 1, 0.3, 1],
                                    },
                                }}
                                role="region"
                                tabIndex={0}
                            >
                                {HACKATHONS.map((hackathon, i) => (
                                    <HackathonRow
                                        key={hackathon.index}
                                        hackathon={hackathon}
                                        i={i}
                                        isListExpanded={isListExpanded}
                                    />
                                ))}
                                <div>
                                    
                                </div>
                            </motion.div>
                            </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default Hackathons;