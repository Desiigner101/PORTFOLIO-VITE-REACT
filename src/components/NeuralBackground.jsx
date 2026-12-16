import { useEffect, useRef } from "react";

// Animated neural-network / node-graph backdrop rendered on a single <canvas>.
// Nodes drift slowly; lines connect nearby nodes and brighten as they get closer,
// evoking a neural net / knowledge graph. Respects prefers-reduced-motion and
// pauses when the tab is hidden. Reads the current --primary color token so it
// stays correct in both light and dark themes.
export const NeuralBackground = () => {
    const canvasRef = useRef(null);
    const rafRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        let W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
        let nodes = [];

        // read the primary HSL token so color matches the active theme
        const readPrimary = () => {
            const raw = getComputedStyle(document.documentElement)
                .getPropertyValue("--primary").trim(); // e.g. "189 94% 43%"
            return raw || "200 90% 55%";
        };
        let primaryHSL = readPrimary();

        const nodeCount = () => {
            const base = Math.round((window.innerWidth * window.innerHeight) / 24000);
            return Math.max(28, Math.min(80, base));
        };

        const makeNodes = () => {
            const n = nodeCount();
            nodes = Array.from({ length: n }, () => ({
                x: Math.random() * W,
                y: Math.random() * H,
                vx: (Math.random() - 0.5) * 0.25,
                vy: (Math.random() - 0.5) * 0.25,
                r: Math.random() * 1.6 + 1.0,
                pulse: Math.random() * Math.PI * 2,
            }));
        };

        const resize = () => {
            W = window.innerWidth;
            H = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = W * dpr;
            canvas.height = H * dpr;
            canvas.style.width = W + "px";
            canvas.style.height = H + "px";
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            primaryHSL = readPrimary();
            makeNodes();
        };

        const LINK_DIST = 140;

        const draw = () => {
            ctx.clearRect(0, 0, W, H);

            // connections
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const a = nodes[i], b = nodes[j];
                    const dx = a.x - b.x, dy = a.y - b.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < LINK_DIST) {
                        const alpha = (1 - dist / LINK_DIST) * 0.18;
                        ctx.strokeStyle = `hsla(${primaryHSL} / ${alpha})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }

            // nodes
            for (const node of nodes) {
                node.pulse += 0.02;
                const glow = (Math.sin(node.pulse) + 1) / 2; // 0..1
                const alpha = 0.35 + glow * 0.45;
                ctx.fillStyle = `hsla(${primaryHSL} / ${alpha})`;
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
                ctx.fill();

                if (!reduceMotion) {
                    node.x += node.vx;
                    node.y += node.vy;
                    if (node.x < 0 || node.x > W) node.vx *= -1;
                    if (node.y < 0 || node.y > H) node.vy *= -1;
                }
            }
        };

        const loop = () => {
            draw();
            rafRef.current = requestAnimationFrame(loop);
        };

        const onVisibility = () => {
            if (document.hidden) {
                cancelAnimationFrame(rafRef.current);
            } else {
                rafRef.current = requestAnimationFrame(loop);
            }
        };

        resize();
        if (reduceMotion) {
            draw(); // single static frame
        } else {
            rafRef.current = requestAnimationFrame(loop);
        }

        window.addEventListener("resize", resize);
        document.addEventListener("visibilitychange", onVisibility);

        // re-read theme color when the dark class toggles
        const observer = new MutationObserver(() => { primaryHSL = readPrimary(); });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

        return () => {
            cancelAnimationFrame(rafRef.current);
            window.removeEventListener("resize", resize);
            document.removeEventListener("visibilitychange", onVisibility);
            observer.disconnect();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-70"
        />
    );
};
