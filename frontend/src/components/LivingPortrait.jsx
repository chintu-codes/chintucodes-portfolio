import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * LivingPortrait
 * ------------------------------------------------------------------
 * A premium, subtle hero portrait that *appears* alive.
 *  - Idle: random natural blinks (2–5s), gentle breathing & micro-sway,
 *          occasional posture adjustments.
 *  - Hover: 3D perspective tilt that follows the cursor (max ~8°),
 *           soft forward emergence with spring physics, cursor-aware
 *           rim light, intensified shadow.
 *  - ~250ms into hover: one right-eye wink. Brief eye contact via
 *           micro head-tracking. Resets on hover exit.
 *  - Touch devices: no tilt; idle behavior still runs.
 *
 * The eyelids are SVG ellipses placed over the rasterised portrait,
 * tinted to the avatar's warm skin tone. The blink is a scaleY pop
 * + 110ms hold + relax, which the eye reads as a natural blink even
 * if the underlying pixels don't actually move.
 */

// Calibrated against the supplied portrait artwork (1:1 PNG).
const EYE_GEOMETRY = {
    // viewer's LEFT eye (subject's right)
    left:  { cx: 43.0, cy: 36.5, rx: 6.2, ry: 6.0 },
    // viewer's RIGHT eye (subject's left)
    right: { cx: 57.0, cy: 36.5, rx: 6.2, ry: 6.0 },
};

// Skin / eyelid tones sampled from the avatar's face. The closed-eyelid uses
// the lighter cheek-skin colour; the stroke is a slightly darker crease tone.
const SKIN = "#f0c8a4";
const SKIN_SHADOW = "#b87a55";

const useReducedMotion = () => {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const m = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReduced(m.matches);
        update();
        m.addEventListener?.("change", update);
        return () => m.removeEventListener?.("change", update);
    }, []);
    return reduced;
};

const useIsTouch = () => {
    const [touch, setTouch] = useState(false);
    useEffect(() => {
        const m = window.matchMedia("(hover: none), (pointer: coarse)");
        setTouch(m.matches);
        const u = () => setTouch(m.matches);
        m.addEventListener?.("change", u);
        return () => m.removeEventListener?.("change", u);
    }, []);
    return touch;
};

/* ---- Blink primitive (static ellipse; parent <g> drives the scaleY) ---- */
const Eyelid = ({ geom }) => (
    <ellipse
        cx={geom.cx}
        cy={geom.cy}
        rx={geom.rx}
        ry={geom.ry}
        fill={SKIN}
        stroke={SKIN_SHADOW}
        strokeWidth={0.3}
    />
);

const LivingPortrait = ({
    src = "/assets/portrait.png",
    size = 132, // visual diameter in px
    className = "",
}) => {
    const reducedMotion = useReducedMotion();
    const isTouch = useIsTouch();

    /* ------------------------------------------------------------------ */
    /*  Motion values: tilt & emergence                                    */
    /* ------------------------------------------------------------------ */
    const mx = useMotionValue(0); // -1..1 relative to portrait
    const my = useMotionValue(0);

    const springCfg = { stiffness: 170, damping: 14, mass: 0.45 };
    const sx = useSpring(mx, springCfg);
    const sy = useSpring(my, springCfg);

    // Pronounced ~14° rotation so the 3D tilt reads clearly at small sizes
    const rotateY = useTransform(sx, [-1, 1], [-14, 14]);
    const rotateX = useTransform(sy, [-1, 1], [10, -10]);

    // Light position derived from cursor
    const lightX = useTransform(sx, [-1, 1], [10, 90]);
    const lightY = useTransform(sy, [-1, 1], [10, 90]);

    // Z emergence on hover (smooth spring)
    const zRaw = useMotionValue(0);
    const z = useSpring(zRaw, { stiffness: 120, damping: 18, mass: 0.7 });

    // Pupil/face micro-tracking (very small — illusion of eye contact)
    const faceShiftX = useTransform(sx, [-1, 1], [-1.6, 1.6]);
    const faceShiftY = useTransform(sy, [-1, 1], [-1, 1]);

    /* ------------------------------------------------------------------ */
    /*  Blink state                                                        */
    /* ------------------------------------------------------------------ */
    // Blink animation is driven by key change on the <motion.g> wrappers.
    // We track an integer counter to retrigger.
    const [blinkSignal, setBlinkSignal] = useState({ k: 0, slow: false });
    const [winkSignal, setWinkSignal] = useState(0);

    const blinkTimerRef = useRef(null);

    const scheduleNextBlink = useCallback(() => {
        if (reducedMotion) return;
        const delay = 2000 + Math.random() * 3000; // 2–5s
        const slow = Math.random() < 0.18;
        blinkTimerRef.current = setTimeout(() => {
            setBlinkSignal((s) => ({ k: s.k + 1, slow }));
            scheduleNextBlink();
        }, delay);
    }, [reducedMotion]);

    useEffect(() => {
        scheduleNextBlink();
        return () => {
            if (blinkTimerRef.current) clearTimeout(blinkTimerRef.current);
        };
    }, [scheduleNextBlink]);

    /* ------------------------------------------------------------------ */
    /*  Hover lifecycle                                                    */
    /* ------------------------------------------------------------------ */
    const [hovered, setHovered] = useState(false);
    const winkTimerRef = useRef(null);

    const onEnter = () => {
        if (isTouch) return;
        setHovered(true);
        zRaw.set(56);
        // schedule a single wink ~250ms in
        if (winkTimerRef.current) clearTimeout(winkTimerRef.current);
        winkTimerRef.current = setTimeout(() => {
            setWinkSignal((n) => n + 1);
        }, 260);
    };

    const onLeave = () => {
        setHovered(false);
        zRaw.set(0);
        mx.set(0);
        my.set(0);
        if (winkTimerRef.current) {
            clearTimeout(winkTimerRef.current);
            winkTimerRef.current = null;
        }
    };

    const containerRef = useRef(null);
    const onMove = (e) => {
        if (isTouch || !containerRef.current) return;
        const r = containerRef.current.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * 2 - 1; // -1..1
        const py = ((e.clientY - r.top) / r.height) * 2 - 1;
        mx.set(Math.max(-1, Math.min(1, px)));
        my.set(Math.max(-1, Math.min(1, py)));
    };

    /* ------------------------------------------------------------------ */
    /*  Idle: subtle breathing & micro-posture                             */
    /* ------------------------------------------------------------------ */
    // Breathing is a very small Y + scale loop. Posture shifts are tiny
    // random nudges every 10–20s applied through a separate motion value.
    const postureX = useMotionValue(0);
    const postureY = useMotionValue(0);
    const postureSX = useSpring(postureX, { stiffness: 35, damping: 14 });
    const postureSY = useSpring(postureY, { stiffness: 35, damping: 14 });

    useEffect(() => {
        if (reducedMotion) return;
        let alive = true;
        const tick = () => {
            if (!alive) return;
            const next = 10000 + Math.random() * 10000;
            setTimeout(() => {
                if (!alive) return;
                postureX.set((Math.random() - 0.5) * 1.4);
                postureY.set((Math.random() - 0.5) * 1.0);
                // ease back to 0 after a beat
                setTimeout(() => {
                    if (!alive) return;
                    postureX.set(0);
                    postureY.set(0);
                }, 1400);
                tick();
            }, next);
        };
        tick();
        return () => {
            alive = false;
        };
    }, [postureX, postureY, reducedMotion]);

    /* ------------------------------------------------------------------ */
    /*  Render                                                             */
    /* ------------------------------------------------------------------ */
    return (
        <div
            ref={containerRef}
            data-testid="hero-living-portrait"
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            onMouseMove={onMove}
            style={{
                width: size,
                height: size,
                perspective: 600,
                perspectiveOrigin: "50% 50%",
                transformStyle: "preserve-3d",
            }}
            className={`relative select-none ${className}`}
        >
            {/* Ambient ring that intensifies on hover */}
            <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-full"
                animate={{
                    boxShadow: hovered
                        ? "0 30px 60px -20px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.10) inset, 0 0 60px rgba(255,235,200,0.08)"
                        : "0 14px 30px -16px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.06) inset",
                }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Tilt + emergence layer — 3D transforms driven purely by style values.
                NOTE: do NOT set transformPerspective here; the parent <div> owns
                the perspective so children share a single 3D camera. */}
            <motion.div
                className="absolute inset-0 will-change-transform"
                style={{
                    rotateX,
                    rotateY,
                    z,
                    x: postureSX,
                    y: postureSY,
                    transformStyle: "preserve-3d",
                }}
            >
                {/* Breathing layer — only this layer animates scale + float so it never
                    competes with the parent's 3D tilt transform. */}
                <motion.div
                    className="absolute inset-0"
                    style={{ transformStyle: "preserve-3d" }}
                    animate={
                        reducedMotion
                            ? {}
                            : {
                                  scale: [1, 1.012, 1],
                                  y: [0, -1.5, 0],
                              }
                    }
                    transition={
                        reducedMotion
                            ? {}
                            : {
                                  duration: 5.2,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                              }
                    }
                >
                    {/* Inner clip — circular portrait + overlays */}
                    <div className="absolute inset-0 rounded-full overflow-hidden bg-[#efe6d8]">
                    {/* Micro face shift (subtle eye-contact) */}
                    <motion.div
                        className="absolute inset-0"
                        style={{ x: faceShiftX, y: faceShiftY }}
                    >
                        <img
                            src={src}
                            alt="Portrait"
                            draggable={false}
                            className="absolute inset-0 h-full w-full object-cover pointer-events-none"
                        />

                        {/* SVG eyelid overlay (viewBox 0–100) */}
                        <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="xMidYMid slice"
                            className="absolute inset-0 h-full w-full pointer-events-none"
                            aria-hidden
                        >
                            {/* Left (idle blink + sync blink) */}
                            <motion.g
                                animate={{
                                    scaleY: [0, 1, 1, 0],
                                }}
                                transition={{
                                    duration: blinkSignal.slow ? 0.34 : 0.22,
                                    times: [0, 0.35, 0.55, 1],
                                    ease: [0.4, 0, 0.2, 1],
                                }}
                                key={`L-${blinkSignal.k}`}
                                style={{
                                    transformBox: "fill-box",
                                    transformOrigin: "center",
                                }}
                            >
                                <Eyelid geom={EYE_GEOMETRY.left} />
                            </motion.g>

                            {/* Right (idle blink) */}
                            <motion.g
                                animate={{ scaleY: [0, 1, 1, 0] }}
                                transition={{
                                    duration: blinkSignal.slow ? 0.34 : 0.22,
                                    times: [0, 0.35, 0.55, 1],
                                    ease: [0.4, 0, 0.2, 1],
                                }}
                                key={`R-${blinkSignal.k}`}
                                style={{
                                    transformBox: "fill-box",
                                    transformOrigin: "center",
                                }}
                            >
                                <Eyelid geom={EYE_GEOMETRY.right} />
                            </motion.g>

                            {/* Right (wink — only on hover) */}
                            <motion.g
                                animate={{ scaleY: [0, 1, 1, 0] }}
                                transition={{
                                    duration: 0.55,
                                    times: [0, 0.30, 0.70, 1],
                                    ease: [0.4, 0, 0.2, 1],
                                }}
                                key={`W-${winkSignal}`}
                                style={{
                                    transformBox: "fill-box",
                                    transformOrigin: "center",
                                }}
                                data-testid="portrait-wink-layer"
                            >
                                {winkSignal > 0 && (
                                    <Eyelid geom={EYE_GEOMETRY.right} />
                                )}
                            </motion.g>
                        </svg>
                    </motion.div>

                    {/* Cursor-driven rim light */}
                    <motion.div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 rounded-full mix-blend-soft-light"
                        style={{
                            background: useTransform(
                                [lightX, lightY],
                                ([x, y]) =>
                                    `radial-gradient(circle at ${x}% ${y}%, rgba(255,243,214,0.55), rgba(255,243,214,0) 55%)`,
                            ),
                            opacity: hovered ? 1 : 0,
                            transition: "opacity 600ms cubic-bezier(.16,1,.3,1)",
                        }}
                    />

                    {/* Subtle vignette */}
                    <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/10" />
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 rounded-full"
                        style={{
                            background:
                                "radial-gradient(circle at 50% 110%, rgba(0,0,0,0.35), rgba(0,0,0,0) 55%)",
                        }}
                    />
                </div>
                </motion.div>
            </motion.div>

            {/* Ground shadow */}
            <motion.div
                aria-hidden
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full blur-xl"
                style={{
                    bottom: -14,
                    width: "70%",
                    height: 14,
                    background:
                        "radial-gradient(ellipse, rgba(0,0,0,0.55), rgba(0,0,0,0) 70%)",
                }}
                animate={{
                    scaleX: hovered ? 1.15 : 1,
                    opacity: hovered ? 0.95 : 0.6,
                }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
        </div>
    );
};

export default LivingPortrait;
