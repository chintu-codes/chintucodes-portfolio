import React from "react";
import { ArrowUp } from "lucide-react";
import { Reveal } from "../Reveal";
import { SOCIAL } from "../../lib/data";
import { TID } from "../../lib/testIds";

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer
            data-testid={TID.footer.root}
            className="relative w-full border-t border-white/[0.06] pt-20 md:pt-28 pb-12"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-12">
                {/* monumental footer mark */}
                <Reveal>
                    <h2
                        className="font-display text-ivory leading-none tracking-tightest-2 select-none"
                        style={{
                            fontSize: "clamp(4rem, 18vw, 16rem)",
                            letterSpacing: "-0.06em",
                        }}
                    >
                        Lior<span className="italic text-ivory-dim">.</span>
                    </h2>
                </Reveal>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-white/10 pt-10">
                    <div className="md:col-span-5 max-w-sm">
                        <span className="eyebrow block mb-3">Sign-off</span>
                        <p className="text-ivory-dim text-[0.95rem] leading-[1.7]">
                            Designed and engineered in quiet. Set in
                            Instrument Serif & Geist. Built with restraint.
                        </p>
                    </div>

                    <div className="md:col-span-3">
                        <span className="eyebrow block mb-3">Elsewhere</span>
                        <ul className="space-y-2">
                            {SOCIAL.map((s) => (
                                <li key={s.k}>
                                    <a
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        data-testid={TID.footer.social(s.k)}
                                        className="link-underline text-ivory hover:text-white text-[0.95rem] transition-colors"
                                    >
                                        {s.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <span className="eyebrow block mb-3">Mail</span>
                        <a
                            href="mailto:hello@liorashkenazi.com"
                            className="link-underline text-ivory text-[0.95rem]"
                        >
                            hello@liorashkenazi.com
                        </a>
                    </div>

                    <div className="md:col-span-2 flex md:justify-end">
                        <a
                            href="#top"
                            data-testid={TID.footer.backToTop}
                            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[0.82rem] text-ivory hover:bg-white/[0.06] hover:border-white/30 transition-all duration-300"
                        >
                            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                            Back to top
                        </a>
                    </div>
                </div>

                <div className="mt-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <span className="font-mono text-[0.72rem] text-ivory-muted tracking-wider">
                        © {year} · LIOR ASHKENAZI — ALL RIGHTS QUIETLY RESERVED
                    </span>
                    <span className="font-mono text-[0.72rem] text-ivory-muted tracking-wider flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 status-dot" />
                        Available · Q2
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
