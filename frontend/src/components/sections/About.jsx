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
                                className="font-display text-ivory leading-[1.04]"
                                style={{
                                    fontSize: "clamp(2rem, 4.6vw, 4.25rem)",
                                    letterSpacing: "-0.025em",
                                }}
                            >
                                A practice built on{" "}
                                <span className="italic text-ivory-dim">
                                    restraint
                                </span>
                                ,{" "}
                                <span className="italic text-ivory-dim">
                                    rigor
                                </span>
                                , and an obsession with the small details no
                                one is supposed to notice.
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
                                I design and engineer digital products end to
                                end — from the first sketch to the last
                                animation curve. My work tends toward quiet
                                interfaces, considered typography, and motion
                                that earns its place on the page.
                            </p>
                        </Reveal>

                        <Reveal delay={0.18}>
                            <p className="mt-6 text-[1.02rem] leading-[1.75] text-ivory-dim max-w-md">
                                Currently partnering with founders and small
                                studios on a handful of projects per year.
                            </p>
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
