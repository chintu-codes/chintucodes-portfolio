import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../Reveal";
import { PROJECTS } from "../../lib/data";
import { TID } from "../../lib/testIds";

const EASE = [0.16, 1, 0.3, 1];

const ProjectCard = ({ p, i }) => {
    return (
        <Reveal delay={0.04 * i}>
            <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                data-testid={TID.projects.cardLink(i)}
                className="group block"
            >
                <div
                    data-testid={TID.projects.card(i)}
                    className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02]"
                    style={{ aspectRatio: p.ratio }}
                >
                    <motion.img
                        src={p.image}
                        alt={p.title}
                        loading="lazy"
                        initial={false}
                        className="absolute inset-0 h-full w-full object-cover will-change-transform transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                    {/* gradient veil */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                    {/* top meta */}
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                        <span className="font-mono text-[0.68rem] tracking-[0.25em] text-white/70 uppercase">
                            {p.index} · {p.category}
                        </span>
                        <span className="font-mono text-[0.68rem] text-white/70">
                            {p.year}
                        </span>
                    </div>

                    {/* bottom content */}
                    <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                        <div>
                            <h3 data-gsap-heading className="font-display text-white text-[1.6rem] md:text-[2rem] leading-tight tracking-tight">
                                {p.title}
                            </h3>
                            <p className="mt-1.5 max-w-md text-[0.92rem] text-white/70 leading-relaxed">
                                {p.summary}
                            </p>
                        </div>
                        <span className="ml-4 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-all duration-500 group-hover:bg-white group-hover:text-obsidian group-hover:rotate-[-30deg]">
                            <ArrowUpRight className="h-4 w-4" />
                        </span>
                    </div>
                </div>
            </a>
        </Reveal>
    );
};

const Projects = () => {
    return (
        <section
            id="projects"
            data-testid={TID.projects.root}
            className="relative w-full py-32 md:py-40 lg:py-48 border-t border-white/[0.06]"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-12">
                <Reveal>
                    <div className="flex items-end justify-between gap-6 mb-16 md:mb-20">
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <span className="font-mono text-[0.72rem] text-ivory-muted tracking-[0.25em]">
                                    03 /
                                </span>
                                <span className="eyebrow">Selected Work</span>
                            </div>
                            <h2
                                data-gsap-heading
                                className="font-display text-ivory leading-[1.02]"
                                style={{
                                    fontSize: "clamp(2.4rem, 5.4vw, 4.5rem)",
                                    letterSpacing: "-0.03em",
                                }}
                            >
                                A few projects, made{" "}
                                <span data-gsap-accent className="inline-block italic text-green-400">
                                    slowly.
                                </span>
                            </h2>
                        </div>
                        <a
                            href="#contact"
                            data-testid={TID.projects.viewAll}
                            className="hidden md:inline-flex items-center gap-2 text-[0.86rem] text-ivory-dim hover:text-ivory transition-colors link-underline"
                        >
                            Full archive on request
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                    </div>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {PROJECTS.map((p, i) => (
                        <ProjectCard key={p.index} p={p} i={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
