import React from "react";
import { Reveal } from "../Reveal";
import { SKILLS } from "../../lib/data";
import { TID } from "../../lib/testIds";

const Skills = () => {
    // duplicate for seamless marquee
    const loop = [...SKILLS, ...SKILLS];

    return (
        <section
            id="skills"
            data-testid={TID.skills.root}
            className="relative w-full py-32 md:py-40 lg:py-48 border-t border-white/[0.06]"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-12">
                <Reveal>
                    <div className="flex items-center gap-3 mb-16 md:mb-20">
                        <span className="font-mono text-[0.72rem] text-ivory-muted tracking-[0.25em]">
                            02 /
                        </span>
                        <span className="eyebrow">Capabilities</span>
                    </div>
                </Reveal>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20">
                    <Reveal delay={0.05} className="lg:col-span-7">
                        <h3
                            data-gsap-heading
                            className="font-display text-ivory leading-[1.05]"
                            style={{
                                fontSize: "clamp(1.8rem, 3.6vw, 3rem)",
                                letterSpacing: "-0.02em",
                            }}
                        >
                            A vertical slice of craft — design, engineering,
                            and the unhurried space{" "}
                            <span data-gsap-accent className="inline-block italic text-teal-400">
                                in between.
                            </span>
                        </h3>
                    </Reveal>
                    <Reveal
                        delay={0.12}
                        className="lg:col-span-5 lg:pt-2 text-ivory-dim"
                    >
                        <p className="text-[1.02rem] leading-[1.75] max-w-md">
                            I work as one person across the stack — which means
                            decisions stay coherent, and details survive from
                            Figma all the way to production.
                        </p>
                    </Reveal>
                </div>
            </div>

            {/* refined grid */}
            <div className="mx-auto max-w-7xl px-6 md:px-12">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-t border-l border-white/[0.07]">
                    {SKILLS.map((s, i) => (
                        <Reveal key={s} delay={0.02 * i}>
                            <div
                                data-testid={TID.skills.item(i)}
                                className="group relative border-r border-b border-white/[0.07] px-6 md:px-8 py-8 md:py-10 transition-colors duration-500 hover:bg-white/[0.02]"
                            >
                                <span className="absolute top-3 left-3 font-mono text-[0.66rem] text-ivory-muted/70">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <p className="font-display text-ivory text-[1.4rem] md:text-[1.55rem] leading-tight tracking-tight">
                                    {s}
                                </p>
                                <span className="mt-3 inline-block h-px w-6 bg-white/15 transition-all duration-500 group-hover:w-12 group-hover:bg-ivory/60" />
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>

            {/* marquee strip */}
            <div
                data-testid={TID.skills.marquee}
                className="relative mt-24 md:mt-32 overflow-hidden border-y border-white/[0.07] py-8 md:py-10"
            >
                <div className="marquee-track flex w-max items-center gap-12 whitespace-nowrap">
                    {loop.map((s, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-12 font-display text-[2rem] md:text-[2.6rem] text-ivory-dim/70 leading-none"
                        >
                            <span className="italic">{s}</span>
                            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                        </div>
                    ))}
                </div>
                {/* fade edges */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent" />
            </div>
        </section>
    );
};

export default Skills;