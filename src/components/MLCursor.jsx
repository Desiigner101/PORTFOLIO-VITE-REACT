import { useEffect, useRef } from "react";

// ML-themed custom cursor: a solid "neuron" dot that sits exactly on the pointer,
// plus an outer ring that follows with a slight smooth ease and grows over
// clickable elements. No canvas trail (that caused stray/duplicate dots).
// Disabled on touch devices and for reduced-motion users.

export const MLCursor = () => {
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
        const fine = window.matchMedia("(pointer: fine)").matches;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!fine || reduce) return;

        const dot = dotRef.current;
        const ring = ringRef.current;
        if (!dot || !ring) return;

        const readPrimary = () =>
            getComputedStyle(document.documentElement)
                .getPropertyValue("--primary").trim() || "200 90% 55%";

        const paint = () => {
            const p = readPrimary();
            dot.style.background = `hsl(${p})`;
            dot.style.boxShadow = `0 0 10px 2px hsl(${p} / 0.55)`;
            ring.style.borderColor = `hsl(${p} / 0.9)`;
        };
        paint();
        const themeObserver = new MutationObserver(paint);
        themeObserver.observe(document.documentElement, {
            attributes: true, attributeFilter: ["class"],
        });

        let shown = false;
        const show = (on) => {
            dot.style.opacity = on ? "1" : "0";
            ring.style.opacity = on ? "0.75" : "0";
            shown = on;
        };

        const onMove = (e) => {
            const x = e.clientX, y = e.clientY;
            const t = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
            dot.style.transform = t;
            ring.style.transform = t;
            if (!shown) show(true);

            const el = e.target;
            const hovering = !!(el && el.closest && el.closest(
                'a,button,[role="button"],input,textarea,select,label,.cursor-pointer,.cursor-zoom-in'
            ));
            ring.style.width = ring.style.height = hovering ? "36px" : "26px";
            ring.style.opacity = hovering ? "1" : "0.75";
        };
        const onWindowLeave = (e) => { if (!e.relatedTarget && !e.toElement) show(false); };
        const onBlur = () => show(false);

        window.addEventListener("mousemove", onMove, { passive: true });
        document.addEventListener("mouseleave", onWindowLeave);
        window.addEventListener("blur", onBlur);
        document.body.classList.add("ml-cursor-active");

        return () => {
            themeObserver.disconnect();
            window.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseleave", onWindowLeave);
            window.removeEventListener("blur", onBlur);
            document.body.classList.remove("ml-cursor-active");
        };
    }, []);

    return (
        <>
            {/* instant head neuron */}
            <div
                ref={dotRef}
                className="fixed top-0 left-0 z-[152] h-2.5 w-2.5 rounded-full opacity-0"
                style={{ pointerEvents: "none", willChange: "transform" }}
                aria-hidden="true"
            />
            {/* outer ring, eases toward the dot and grows on hover */}
            <div
                ref={ringRef}
                className="fixed top-0 left-0 z-[151] rounded-full border opacity-0"
                style={{
                    pointerEvents: "none",
                    width: "26px",
                    height: "26px",
                    willChange: "transform, width, height",
                    transition: "transform 0.1s ease-out, width 0.18s ease, height 0.18s ease, opacity 0.2s ease",
                }}
                aria-hidden="true"
            />
        </>
    );
};
