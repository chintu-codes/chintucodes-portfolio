import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../Reveal";
import { PROJECTS } from "../../lib/data";
import { TID } from "../../lib/testIds";

const EASE = [0.16, 1, 0.3, 1];

const ProjectRow = ({ p, i }) => {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const flip = i % 2 === 1;

  return (
    <Reveal delay={0.04} y={36}>
      <article
        ref={rowRef}
        data-testid={TID.projects.card(i)}
        className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center border-t border-white/10 pt-10 md:pt-14"
      >
        {/* IMAGE */}
        <div
          className={`lg:col-span-7 ${flip ? "lg:order-2" : "lg:order-1"}`}
        >
          <a
            href={p.url}
            target="_blank"
            rel="noreferrer"
            data-testid={TID.projects.cardLink(i)}
            aria-label={`${p.title} — ${p.category}`}
            className="relative block overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.02] aspect-[4/3] sm:aspect-[16/11]"
          >
            <motion.img
              src={p.image}
              alt={p.title}
              loading="lazy"
              style={{ y: imgY }}
              className="absolute left-0 right-0 -top-[8%] h-[116%] w-full object-cover will-change-transform transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
            {/* gradient veil */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
            {/* inner hairline frame */}
            <div className="pointer-events-none absolute inset-3 rounded-[20px] border border-white/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

            {/* top meta */}
            <div className="absolute top-5 left-6 right-6 flex items-center justify-between">
              <span className="font-mono text-[0.66rem] tracking-[0.25em] text-white/75 uppercase">
                {p.category}
              </span>
              <span className="font-mono text-[0.66rem] text-white/70">
                {p.year}
              </span>
            </div>

            {/* bottom arrow */}
            <div className="absolute bottom-5 right-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white backdrop-blur-sm transition-all duration-500 group-hover:bg-ivory group-hover:text-obsidian group-hover:rotate-[-35deg]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </a>
        </div>

        {/* TEXT */}
        <div
          className={`lg:col-span-5 ${flip ? "lg:order-1" : "lg:order-2"}`}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.72rem] text-ivory-muted tracking-[0.25em]">
              {p.index}
            </span>
            <span className="h-px w-10 bg-white/20" />
            <span className="eyebrow">Project</span>
          </div>

          <div className="relative mt-5">
            {/* ghost oversized index */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -left-2 font-display italic text-white/[0.045] leading-none select-none"
              style={{ fontSize: "clamp(5rem, 11vw, 9.5rem)" }}
            >
              {p.index}
            </span>
            <h3
              data-gsap-heading
              className="relative font-display text-ivory leading-[0.95]"
              style={{
                fontSize: "clamp(2.3rem, 4.6vw, 4rem)",
                letterSpacing: "-0.03em",
              }}
            >
              {p.title}
            </h3>
          </div>

          <p className="mt-5 max-w-md text-[1rem] leading-[1.7] text-ivory-dim">
            {p.summary}
          </p>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group/btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-6 py-3 text-[0.86rem] text-ivory transition-all duration-300 hover:bg-ivory hover:text-obsidian hover:border-ivory"
            >
              View project
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
            <span
              aria-hidden="true"
              className="hidden sm:block h-px flex-1 bg-gradient-to-r from-white/15 to-transparent"
            />
          </div>
        </div>
      </article>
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
          <div className="flex items-end justify-between gap-6 mb-16 md:mb-24">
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
                <span
                  data-gsap-accent
                  className="inline-block italic text-green-400"
                >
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

        <div className="flex flex-col gap-20 md:gap-28 lg:gap-36">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.index} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
