import React from "react";
import { Reveal } from "../Reveal";
import { ABOUT_META } from "../../lib/data";
import { TID } from "../../lib/testIds";

const About = () => {
    return (
        <section
            id="about"
            data-testid={TID.about.root}
            className="relative w-full py-32 md:py-40 lg:py-48 px-6 md:px-12"
        >
            <div className="mx-auto max-w-7xl">
                <Reveal>
                    <div className="flex items-center gap-3 mb-16 md:mb-24">
                        <span className="font-mono text-[0.72rem] text-ivory-muted tracking-[0.25em]">
                            01 /
                        </span>
                        <span className="eyebrow">About</span>
                    </div>
                </Reveal>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                    {/* large editorial quote */}
                    <div className="lg:col-span-7">
                        <Reveal delay={0.05}>
                            <h2
                                data-testid={TID.about.quote}
                                data-gsap-heading
                                className="font-display text-ivory leading-[1.04]"
                                style={{
                                    fontSize: "clamp(2rem, 4.6vw, 4.25rem)",
                                    letterSpacing: "-0.025em",
                                }}
                            >
                                Engineering digital products where{" "}
                                <span data-gsap-accent className="inline-block bg-gradient-to-b from-green-300 via-green-400 to-blue-500 bg-clip-text italic text-transparent">
                                    clean code
                                </span>
                                ,{" "}
                                <span data-gsap-accent className="inline-block bg-gradient-to-b from-red-800 via-red-600 to-blue-600 bg-clip-text italic text-transparent">
                                {"  "}performance
                                </span>
                                {" "}
                                   {" "} and thoughtful design come together to create seamless user experiences.
                                  
                            </h2>
                        </Reveal>
                    </div>

                    {/* body + meta */}
                    <div className="lg:col-span-5 lg:pt-3">
                        <Reveal delay={0.12}>
                            <p
                                data-testid={TID.about.body}
                                className="text-[1.02rem] leading-[1.75] text-ivory-dim max-w-md"
                            >
Building modern web applications means balancing intuitive user experiences with robust back-end systems. Every project is developed with clean architecture, performance, and long-term maintainability at its core.                            </p>
                        </Reveal>

                        <Reveal delay={0.18}>
                            <p className="mt-6 text-[1.02rem] leading-[1.75] text-ivory-dim max-w-md">
Whether developing responsive front ends, designing APIs, or optimizing databases, the goal remains the same: create software that is reliable, scalable, and genuinely useful.                            </p>
                        </Reveal>

                        <div className="mt-12 grid grid-cols-2 gap-y-8 gap-x-6 border-t border-white/10 pt-10">
                            {ABOUT_META.map((m, i) => (
                                <Reveal key={m.k} delay={0.22 + i * 0.06}>
                                    <div
                                        data-testid={TID.about.meta(m.k)}
                                        className="flex flex-col gap-1.5"
                                    >
                                        <span className="eyebrow">
                                            {m.label}
                                        </span>
                                        <span className="text-ivory text-[0.95rem]">
                                            {m.value}
                                        </span>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
