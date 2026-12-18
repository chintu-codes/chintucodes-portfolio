import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORD = "ChintuCodes";

/* -------------------------------------------------------------------------- */
/*  FooterMark                                                                 */
/*  "AKA ChintuCodes." sign-off:                                               */
/*   - word is fitted to the full footer width                                 */
/*   - hollow outline letters that fill with warm gold ink as you scroll       */
/*   - travelling gold sheen across each filled letter (CSS)                   */
/*   - cursor-follow spotlight + nearby letters lift, scale and tilt           */
/* -------------------------------------------------------------------------- */
const FooterMark = () => {
  const rootRef = useRef(null);

  // Fit the word to the full width of the footer mark.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const word = root.querySelector("[data-footer-word]");
    if (!word) return undefined;

    let frame = 0;
    const fit = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        word.style.fontSize = "100px";
        const natural = word.scrollWidth;
        const width = root.clientWidth;
        if (!natural || !width) return;
        word.style.fontSize = `${(width / natural) * 100}px`;
      });
    };

    fit();

    const observer = new ResizeObserver(fit);
    observer.observe(root);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fit).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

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
          <p data-footer-aka className="footer-mark__aka">
            AKA
          </p>
          <span
            data-footer-line
            aria-hidden="true"
            className="footer-mark__line"
          />
        </div>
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
