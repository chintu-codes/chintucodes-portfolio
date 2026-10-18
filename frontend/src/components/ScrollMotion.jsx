import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ScrollMotion = () => {
    useEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        if (prefersReducedMotion) return undefined;

        const context = gsap.context(() => {
            gsap.utils.toArray("[data-gsap-heading]").forEach((heading) => {
                gsap.fromTo(
                    heading,
                    { y: 42, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: heading,
                            start: "top 88%",
                            end: "top 58%",
                            scrub: 1.4,
                        },
                    },
                );
            });

            gsap.utils.toArray("[data-gsap-accent]").forEach((accent) => {
                gsap.fromTo(
                    accent,
                    {
                        yPercent: 85,
                        opacity: 0,
                        scale: 0.82,
                        rotate: -7,
                        filter: "blur(10px)",
                        transformOrigin: "0% 100%",
                    },
                    {
                        yPercent: 0,
                        opacity: 1,
                        scale: 1,
                        rotate: 0,
                        filter: "blur(0px)",
                        ease: "none",
                        scrollTrigger: {
                            trigger: accent,
                            start: "top 92%",
                            end: "top 68%",
                            scrub: 1.2,
                        },
                    },
                );
            });
        });

        return () => context.revert();
    }, []);

    return null;
};

export default ScrollMotion;
