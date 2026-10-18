import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../Reveal";
import { EXPERIENCE } from "../../lib/data";
import { TID } from "../../lib/testIds";

const Experience = () => {
    return (
        <section
            id="experience"
            data-testid={TID.experience.root}
            className="relative w-full py-32 md:py-40 lg:py-48 border-t border-white/[0.06]"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-12">
                <Reveal>
                    <div className="flex items-center gap-3 mb-16 md:mb-24">
                        <span className="font-mono text-[0.72rem] text-ivory-muted tracking-[0.25em]">
                            04 /
                        </span>
                        <span className="eyebrow">Experience</span>
                    </div>
                </Reveal>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-16 md:mb-20">
                    <Reveal className="lg:col-span-7">
                        <h2
                            data-gsap-heading
                            className="font-display text-ivory leading-[1.04]"
                            style={{
                                fontSize: "clamp(2rem, 4.6vw, 4rem)",
                                letterSpacing: "-0.025em",
                            }}
                        >
                            Two years,{" "}
                            <span data-gsap-accent className="inline-block italic text-orange-400">
                                one consistent throughline.
                            </span>
                        </h2>
                    </Reveal>
                </div>

                <div>
                    <div className="border-t border-white/10">
                        {EXPERIENCE.map((e, i) => (
                            <Reveal key={i} delay={i * 0.05}>
                                <div
                                    data-testid={TID.experience.row(i)}
                                    className="group grid grid-cols-12 items-baseline gap-4 md:gap-6 py-8 md:py-10 border-b border-white/10 transition-colors duration-500 hover:bg-white/[0.02] cursor-default"
                                >
                                    <div className="col-span-12 md:col-span-2 font-mono text-[0.78rem] text-ivory-muted tracking-wider">
                                        {e.period}
                                    </div>
                                    <div className="col-span-12 md:col-span-5">
                                        <h3 className="font-display text-[1.6rem] md:text-[2rem] leading-[1.1] tracking-tight">
                                            <a
                                                href={e.certificateUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                data-testid={TID.experience.link(i)}
                                                aria-label={`Open certificate for ${e.role}`}
                                                className="group/link inline-flex items-center gap-2 text-blue-400 transition-colors hover:text-blue-300"
                                            >
                                                {e.role}
                                                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover/link:rotate-[-30deg]" />
                                            </a>
                                        </h3>
                                        <p className="mt-1 text-ivory-dim text-[0.95rem]">
                                            {e.company}
                                        </p>
                                    </div>
                                    <div className="col-span-7 md:col-span-3 text-ivory-dim text-[0.92rem]">
                                        {e.note}
                                    </div>
                                    <div className="col-span-5 md:col-span-2 text-right md:text-left font-mono text-[0.78rem] text-ivory-muted">
                                        {e.location}
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
