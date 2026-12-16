import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORD = "ChintuCodes";

/* -------------------------------------------------------------------------- */
/*  FooterMark                                                                 */
/*  "AKA ChintuCodes." sign-off with:                                          */
/*   - scroll-scrubbed 3D flip-in per letter                                   */
/*   - travelling gold sheen across each letter (CSS)                          */
/*   - cursor-proximity lift on each letter                                    */
/*   - slow floating drift + pulsing dot                                       */
/* -------------------------------------------------------------------------- */
const FooterMark = () => {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray("[data-footer-slide]", root);
      const letters = gsap.utils.toArray("[data-footer-letter]", root);
      const aka = root.querySelector("[data-footer-aka]");
      const dot = root.querySelector("[data-footer-dot]");
      const word = root.querySelector("[data-footer-word]");

      // Entrance — tied to scroll position so the user drives the reveal.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 92%",
          end: "top 55%",
          scrub: 1.1,
        },
      });

      if (aka) {
        tl.fromTo(
          aka,
          { opacity: 0, letterSpacing: "0.55em", y: 14 },
          {
            opacity: 1,
            letterSpacing: "0.22em",
            y: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          0,
        );
      }

      tl.fromTo(
        slides,
        {
          yPercent: 120,
          opacity: 0,
          rotateX: -85,
          transformOrigin: "50% 100%",
        },
        {
          yPercent: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.045,
          ease: "power3.out",
        },
        0.02,
      );

      if (dot) {
        tl.fromTo(
          dot,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2.2)" },
          "-=0.3",
        );
      }

      // Slow idle drift for the whole word.
      if (word) {
        gsap.to(word, {
          y: -7,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Cursor proximity — nearby letters lift and scale a little.
      const finePointer = window.matchMedia("(pointer: fine)").matches;
      if (finePointer && letters.length) {
        const movers = letters.map((el) => ({
          el,
          y: gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" }),
          scale: gsap.quickTo(el, "scale", { duration: 0.5, ease: "power3.out" }),
        }));

        const onMove = (e) => {
          movers.forEach(({ el, y, scale }) => {
            const r = el.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const d = Math.hypot(e.clientX - cx, e.clientY - cy);
            const reach = 180;
            const pull = Math.max(0, 1 - d / reach);
            y(-pull * 20);
            scale(1 + pull * 0.06);
          });
        };

        const onLeave = () => {
          movers.forEach(({ y, scale }) => {
            y(0);
            scale(1);
          });
        };

        root.addEventListener("pointermove", onMove);
        root.addEventListener("pointerleave", onLeave);

        return () => {
          root.removeEventListener("pointermove", onMove);
          root.removeEventListener("pointerleave", onLeave);
        };
      }
      return undefined;
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-label="AKA ChintuCodes."
      className="footer-mark relative w-full select-none"
    >
      <p
        data-footer-aka
        className="footer-mark__aka font-display text-ivory/90 pl-[0.14em] mb-3 md:mb-5"
      >
        AKA
      </p>

      <div
        data-footer-word
        className="footer-mark__word font-display leading-[0.85] whitespace-nowrap"
        style={{
          fontSize: "clamp(3.25rem, 17vw, 15rem)",
          letterSpacing: "-0.055em",
          perspective: "900px",
        }}
      >
        {WORD.split("").map((ch, i) => (
          <span
            key={i}
            data-footer-slide
            aria-hidden="true"
            className="footer-mark__slide inline-block"
          >
            <span
              data-footer-letter
              className="footer-mark__letter inline-block will-change-transform"
              style={{ "--i": i, animationDelay: `${1.6 + i * 0.11}s` }}
            >
              {ch}
            </span>
          </span>
        ))}
        <span
          data-footer-slide
          aria-hidden="true"
          className="footer-mark__slide inline-block"
        >
          <span
            data-footer-dot
            aria-hidden="true"
            className="footer-mark__dot inline-block italic text-ivory-dim"
          >
            .
          </span>
        </span>
      </div>
    </div>
  );
};

export default FooterMark;
