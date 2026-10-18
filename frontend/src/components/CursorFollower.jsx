import React, { useEffect, useRef } from "react";
import { Hand } from "lucide-react";

const CursorFollower = () => {
    const cursorRef = useRef(null);
    const pointer = useRef({ x: -100, y: -100 });
    const position = useRef({ x: -100, y: -100 });
    const velocity = useRef({ x: 0, y: 0 });
    const frame = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor || !window.matchMedia("(pointer: fine)").matches) return undefined;

        const onPointerMove = (event) => {
            pointer.current = { x: event.clientX, y: event.clientY };
            cursor.classList.toggle(
                "cursor-follower--hover",
                Boolean(event.target.closest("a, button")),
            );
        };
        const onPointerLeave = () => cursor.classList.add("cursor-follower--hidden");
        const onPointerEnter = () => cursor.classList.remove("cursor-follower--hidden");

        const animate = () => {
            const dx = pointer.current.x - position.current.x;
            const dy = pointer.current.y - position.current.y;
            position.current.x += dx * 0.13;
            position.current.y += dy * 0.13;
            velocity.current.x += (dx - velocity.current.x) * 0.12;
            velocity.current.y += (dy - velocity.current.y) * 0.12;

            const speed = Math.min(Math.hypot(velocity.current.x, velocity.current.y), 10);
            const isHoveringInteractive = cursor.classList.contains("cursor-follower--hover");
            const angle = isHoveringInteractive
                ? 0
                : Math.atan2(velocity.current.y, velocity.current.x);
            const stretch = isHoveringInteractive ? 1 : 1 + speed * 0.02;
            const squash = 1 / Math.sqrt(stretch);

            cursor.style.transform = `translate3d(${position.current.x}px, ${position.current.y}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${stretch}, ${squash})`;
            frame.current = requestAnimationFrame(animate);
        };

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onPointerLeave);
        document.documentElement.addEventListener("pointerenter", onPointerEnter);
        frame.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("pointermove", onPointerMove);
            document.documentElement.removeEventListener("pointerleave", onPointerLeave);
            document.documentElement.removeEventListener("pointerenter", onPointerEnter);
            cancelAnimationFrame(frame.current);
        };
    }, []);

    return (
        <div ref={cursorRef} aria-hidden="true" className="cursor-follower">
            <span className="cursor-follower__ball" />
            <Hand className="cursor-follower__hand" strokeWidth={1.8} />
        </div>
    );
};

export default CursorFollower;
