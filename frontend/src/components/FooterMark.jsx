import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORD = "ChintuCodes";

const goToTop = () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
};

/* -------------------------------------------------------------------------- */
/*  FooterMark                                                                 */
/*  "AKA ChintuCodes." sign-off:                                               */
/*   - hollow outline letters that fill with warm gold ink as you scroll       */
/*   - travelling gold sheen across each filled letter (CSS)                   */
/*   - cursor-follow spotlight + nearby letters lift, scale and tilt           */
/*   - rotating "back to top" ring badge, spark icon and gradient rule         */
/* -------------------------------------------------------------------------- */
const FooterMark = () => {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      const slots = gsap.utils.toArray("[data-footer-slot]", root);
      const fills = gsap.utils.toArray("[data-footer-fill]", root);
      const aka = root.querySelector("[data-footer-aka]");
      const line = root.querySelector("[data-footer-line]");
      const badge = root.querySelector("[data-footer-badge]");
      const word = root.querySelector("[data-footer-word]");
      const glow = root.querySelector("[data-footer-glow]");

      // Entrance — tied to scroll position so the user drives the reveal.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 94%",
          end: "top 45%",
          scrub: 1.1,
        },
      });

      if (line) {
        tl.fromTo(
          line,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.5, ease: "power3.out" },
          0,
        );
      }

      if (aka) {
        tl.fromTo(
          aka,
          { opacity: 0, x: -18, letterSpacing: "0.7em" },
          {
            opacity: 1,
            x: 0,
            letterSpacing: "0.34em",
            duration: 0.5,
            ease: "power2.out",
          },
          0.05,
        );
      }

      if (badge) {
        tl.fromTo(
          badge,
          { opacity: 0, scale: 0.55, rotate: -90 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.6, ease: "back.out(1.8)" },
          0.1,
        );
      }

      tl.fromTo(
        slots,
        {
          yPercent: 60,
          opacity: 0,
          rotateX: -70,
          transformOrigin: "50% 100%",
        },
        {
          yPercent: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.55,
          stagger: 0.05,
          ease: "power3.out",
        },
        0.02,
      );

      // Gold ink rises inside each hollow letter.
      tl.fromTo(
        fills,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.85,
          stagger: 0.07,
          ease: "power2.inOut",
        },
        0.12,
      );

      // Slow idle drift for the whole word.
      if (word) {
        gsap.to(word, {
          y: -6,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Cursor proximity — nearby letters lift, scale and tilt a little.
      const finePointer = window.matchMedia("(pointer: fine)").matches;
      if (finePointer && slots.length) {
        const movers = slots.map((el, i) => ({
          el,
          i,
          y: gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" }),
          scale: gsap.quickTo(el, "scale", { duration: 0.6, ease: "power3.out" }),
          rotate: gsap.quickTo(el, "rotate", { duration: 0.6, ease: "power3.out" }),
        }));

        const onMove = (e) => {
          if (glow) {
            const rootRect = root.getBoundingClientRect();
            root.style.setProperty("--mx", `${e.clientX - rootRect.left}px`);
            root.style.setProperty("--my", `${e.clientY - rootRect.top}px`);
          }
          movers.forEach(({ el, i, y, scale, rotate }) => {
            const r = el.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const d = Math.hypot(e.clientX - cx, e.clientY - cy);
            const reach = 190;
            const pull = Math.max(0, 1 - d / reach);
            y(-pull * 22);
            scale(1 + pull * 0.07);
            rotate((i % 2 === 0 ? -1 : 1) * pull * 4);
          });
        };

        const onLeave = () => {
          movers.forEach(({ y, scale, rotate }) => {
            y(0);
            scale(1);
            rotate(0);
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
      <div data-footer-glow aria-hidden="true" className="footer-mark__glow" />

      <div className="footer-mark__head">
        <div className="footer-mark__aka-row">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="footer-mark__spark"
          >
            <path
              fill="currentColor"
              d="M12 1c.8 6.6 4.4 10.2 11 11-6.6.8-10.2 4.4-11 11-.8-6.6-4.4-10.2-11-11 6.6-.8 10.2-4.4 11-11z"
            />
          </svg>
          <p data-footer-aka className="footer-mark__aka">
            AKA
          </p>
          <span
            data-footer-line
            aria-hidden="true"
            className="footer-mark__line"
          />
        </div>

        <button
          type="button"
          data-footer-badge
          onClick={goToTop}
          aria-label="Back to top"
          className="footer-mark__top"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="footer-mark__ring"
          >
            <defs>
              <path
                id="footer-ring-path"
                d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0"
              />
            </defs>
            <text>
              <textPath href="#footer-ring-path" startOffset="0">
                BACK TO TOP &#8226; BACK TO TOP &#8226; BACK TO TOP &#8226;
              </textPath>
            </text>
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="footer-mark__arrow"
          >
            <path d="M12 19V5" />
            <path d="M5 12l7-7 7 7" />
          </svg>
        </button>
      </div>

      <div
        data-footer-word
        className="footer-mark__word font-display"
        style={{
          fontSize: "clamp(2.8rem, 14.2vw, 13.5rem)",
          letterSpacing: "-0.055em",
        }}
      >
        {WORD.split("").map((ch, i) => (
          <span
            key={i}
            data-footer-slot
            aria-hidden="true"
            className="footer-mark__slot"
          >
            <span className="footer-mark__ghost">{ch}</span>
            <span
              data-footer-fill
              className="footer-mark__fill"
              style={{ animationDelay: `${1.2 + i * 0.12}s` }}
            >
              {ch}
            </span>
          </span>
        ))}
        <span
          data-footer-slot
          aria-hidden="true"
          className="footer-mark__slot footer-mark__slot--dot"
        >
          <span className="footer-mark__ghost">.</span>
          <span
            data-footer-fill
            className="footer-mark__fill footer-mark__fill--dot"
            style={{ animationDelay: "2.6s" }}
          >
            .
          </span>
        </span>
      </div>
    </div>
  );
};

export default FooterMark;
