import React from "react";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Reveal — animates children up + fade once they enter the viewport.
 * Use `delay` for staggering siblings.
 */
export const Reveal = ({
    children,
    delay = 0,
    y = 28,
    duration = 0.9,
    className = "",
    once = true,
    as: Tag = "div",
}) => {
    const MotionTag = motion[Tag] || motion.div;
    return (
        <MotionTag
            initial={{ y, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once, margin: "-80px" }}
            transition={{ duration, delay, ease: EASE }}
            className={className}
        >
            {children}
        </MotionTag>
    );
};

/**
 * RevealText — splits a string by word and reveals each with a tiny stagger.
 * Used for hero / large editorial headings.
 */
export const RevealText = ({
    text,
    className = "",
    delay = 0,
    stagger = 0.06,
    y = "1.1em",
    as: Tag = "span",
}) => {
    const words = text.split(" ");
    return (
        <Tag className={className}>
            {words.map((w, i) => (
                <span
                    key={i}
                    className="inline-block overflow-hidden align-bottom"
                    style={{ paddingBottom: "0.06em" }}
                >
                    <motion.span
                        className="inline-block"
                        initial={{ y, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                            duration: 1.1,
                            delay: delay + i * stagger,
                            ease: EASE,
                        }}
                    >
                        {w}
                        {i !== words.length - 1 ? "\u00A0" : ""}
                    </motion.span>
                </span>
            ))}
        </Tag>
    );
};
