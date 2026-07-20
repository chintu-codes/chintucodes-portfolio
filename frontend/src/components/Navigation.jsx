import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../lib/data";
import { TID } from "../lib/testIds";

const EASE = [0.16, 1, 0.3, 1];

const Navigation = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("work");

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const ids = NAV_LINKS.map((n) => n.href.replace("#", ""));
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        const slug = NAV_LINKS.find(
                            (n) => n.href === `#${e.target.id}`,
                        )?.slug;
                        if (slug) setActive(slug);
                    }
                });
            },
            { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
        );
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) obs.observe(el);
        });
        return () => obs.disconnect();
    }, []);

    return (
        <>
            <motion.nav
                data-testid={TID.nav.root}
                initial={{ y: -24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: EASE }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700`}
            >
                <div
                    className={`mx-auto transition-all duration-700 ease-out ${
                        scrolled
                            ? "mt-3 max-w-3xl rounded-full border border-white/10 bg-black/55 backdrop-blur-xl px-5 py-2.5"
                            : "mt-0 max-w-7xl border-b border-transparent px-6 md:px-12 py-6"
                    }`}
                >
                    <div className="flex items-center justify-between">
                        <a
                            href="#top"
                            data-testid={TID.nav.logo}
                            className="group flex items-center gap-2"
                        >
                            <span className="font-display text-[1.35rem] leading-none tracking-tight text-ivory">
                                Om 
                            </span>
                            <span className="hidden sm:inline-block font-display italic text-[1.1rem] leading-none tracking-tight text-ivory-muted">
                                Srivastava
                            </span>
                            <span className="ml-1 h-1.5 w-1.5 rounded-full bg-emerald-400/80 status-dot" />
                        </a>

                        <ul className="hidden md:flex items-center gap-9">
                            {NAV_LINKS.map((n) => (
                                <li key={n.slug}>
                                    <a
                                        href={n.href}
                                        data-testid={TID.nav.link(n.slug)}
                                        className={`text-[0.83rem] tracking-wide transition-colors duration-300 link-underline ${
                                            active === n.slug
                                                ? "text-ivory"
                                                : "text-ivory-muted hover:text-ivory"
                                        }`}
                                    >
                                        {n.label}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <div className="hidden md:block">
                            <a
                                href="#contact"
                                data-testid={TID.nav.cta}
                                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-[0.82rem] text-ivory hover:bg-white/10 hover:border-white/25 transition-all duration-300"
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-ivory" />
                                Available
                            </a>
                        </div>

                        <button
                            data-testid={TID.nav.menuToggle}
                            onClick={() => setOpen((v) => !v)}
                            aria-label="Toggle menu"
                            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-white/10 text-ivory"
                        >
                            {open ? (
                                <X className="h-4 w-4" />
                            ) : (
                                <Menu className="h-4 w-4" />
                            )}
                        </button>
                    </div>
                </div>
            </motion.nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        data-testid={TID.nav.mobileMenu}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="fixed inset-0 z-40 md:hidden bg-black/85 backdrop-blur-xl"
                    >
                        <div className="flex flex-col items-start justify-center h-full px-8 gap-6">
                            {NAV_LINKS.map((n, i) => (
                                <motion.a
                                    key={n.slug}
                                    href={n.href}
                                    onClick={() => setOpen(false)}
                                    initial={{ y: 24, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: 0.08 * i,
                                        ease: EASE,
                                    }}
                                    className="font-display text-5xl tracking-tight text-ivory"
                                >
                                    {n.label}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navigation;
