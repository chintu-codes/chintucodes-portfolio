import React from "react";

/**
 * Subtle film-grain overlay rendered globally above content.
 * Kept lightweight — SVG fractal noise, fixed, pointer-events:none.
 */
const NoiseGrain = () => {
    return <div className="noise-grain" aria-hidden="true" />;
};

export default NoiseGrain;
