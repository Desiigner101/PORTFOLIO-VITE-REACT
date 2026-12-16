import { useEffect, useRef, useState } from "react";

// ML-themed loading screen: a canvas-rendered neural network that performs a
// live "forward pass". Signals pulse along the edges between layers, nodes fire
// and glow as the wave reaches them, and the pass loops while a boot log and
// progress bar fill. Fades out to reveal the site. Shown on load and refresh.

const LAYERS = [4, 6, 6, 4, 2];
const BOOT = [
    "> initializing tensors",
    "> loading model weights",
    "> compiling computation graph",
    "> running forward pass",
    "> optimizing with gradient descent",
    "> model ready",
];

export const Loader = ({ onDone }) => {
    const canvasRef = useRef(null);
    const [progress, setProgress] = useState(0);
    const [line, setLine] = useState(0);
    const [leaving, setLeaving] = useState(false);

    // progress + boot-log driver
    useEffect(() => {
        let p = 0;
        let t1, t2;
        const id = setInterval(() => {
            p += Math.random() * 11 + 5;
            if (p >= 100) {
                p = 100;
                clearInterval(id);
                setProgress(100);
                setLine(BOOT.length - 1);
                t1 = setTimeout(() => setLeaving(true), 550);
                t2 = setTimeout(() => onDone && onDone(), 1250);
                return;
            }
            setProgress(p);
            setLine(Math.min(BOOT.length - 2, Math.floor((p / 100) * (BOOT.length - 1))));
        }, 300);
        return () => { clearInterval(id); clearTimeout(t1); clearTimeout(t2); };
    }, [onDone]);

    // canvas neural-network animation
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let raf = 0;
        let t = 0;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // read theme primary (raw HSL components)
        const primary = getComputedStyle(document.documentElement)
            .getPropertyValue("--primary").trim() || "200 90% 55%";

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = Math.min(520, window.innerWidth - 48);
            const h = 260;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = w + "px";
            canvas.style.height = h + "px";
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            return { w, h };
        };
        let { w, h } = resize();
        const onResize = () => ({ w, h } = resize());
        window.addEventListener("resize", onResize);

        // build node positions
        const nodes = []; // [layer][i] = {x,y}
        const padX = 40, padY = 30;
        LAYERS.forEach((count, li) => {
            const col = [];
            const x = padX + (li * (w - padX * 2)) / (LAYERS.length - 1);
            for (let i = 0; i < count; i++) {
                const y = count === 1
                    ? h / 2
                    : padY + (i * (h - padY * 2)) / (count - 1);
                col.push({ x, y });
            }
            nodes.push(col);
        });

        // edges with a travelling-signal phase
        const edges = [];
        for (let li = 0; li < nodes.length - 1; li++) {
            for (const a of nodes[li]) {
                for (const b of nodes[li + 1]) {
                    edges.push({ a, b, layer: li });
                }
            }
        }

        const draw = () => {
            t += reduce ? 0 : 0.012;
            ctx.clearRect(0, 0, w, h);

            // the "wave" sweeps left to right across layers, looping
            const wave = (t % 1) * (LAYERS.length - 1); // 0..(L-1)

            // edges
            for (const e of edges) {
                const dist = Math.abs(e.layer - wave);
                const active = Math.max(0, 1 - dist * 1.6); // bright near the wave
                ctx.strokeStyle = `hsla(${primary} / ${0.06 + active * 0.5})`;
                ctx.lineWidth = 0.6 + active * 1.4;
                ctx.beginPath();
                ctx.moveTo(e.a.x, e.a.y);
                ctx.lineTo(e.b.x, e.b.y);
                ctx.stroke();

                // travelling signal pulse along active edges
                if (active > 0.15) {
                    const frac = (wave - e.layer); // 0..1 as wave crosses this layer gap
                    if (frac >= 0 && frac <= 1) {
                        const px = e.a.x + (e.b.x - e.a.x) * frac;
                        const py = e.a.y + (e.b.y - e.a.y) * frac;
                        ctx.fillStyle = `hsla(${primary} / ${active})`;
                        ctx.beginPath();
                        ctx.arc(px, py, 1.8 + active * 1.5, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            }

            // nodes
            nodes.forEach((col, li) => {
                const fire = Math.max(0, 1 - Math.abs(li - wave) * 1.3);
                for (const n of col) {
                    // glow
                    if (fire > 0.1) {
                        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 16);
                        g.addColorStop(0, `hsla(${primary} / ${fire * 0.55})`);
                        g.addColorStop(1, `hsla(${primary} / 0)`);
                        ctx.fillStyle = g;
                        ctx.beginPath();
                        ctx.arc(n.x, n.y, 16, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    // core
                    ctx.fillStyle = fire > 0.4
                        ? `hsl(${primary})`
                        : `hsla(${primary} / 0.3)`;
                    ctx.beginPath();
                    ctx.arc(n.x, n.y, 3.2 + fire * 1.6, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.lineWidth = 1;
                    ctx.strokeStyle = `hsla(${primary} / ${0.3 + fire * 0.5})`;
                    ctx.stroke();
                }
            });

            raf = requestAnimationFrame(draw);
        };
        draw();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", onResize);
        };
    }, []);

    return (
        <div
            className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${
                leaving ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
            aria-hidden={leaving}
        >
            {/* ambient glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-3xl" />

            <div className="relative flex flex-col items-center px-6 w-full">
                {/* neural net canvas */}
                <canvas ref={canvasRef} className="mb-6" />

                {/* brand */}
                <p className="text-xl sm:text-2xl font-bold mb-3 tracking-tight">
                    <span className="text-foreground">Desiigner</span>
                    <span className="text-primary ml-1.5">Portfolio</span>
                </p>

                {/* boot log */}
                <p className="text-xs sm:text-sm text-primary/90 mb-5 h-5 font-mono flex items-center">
                    {BOOT[line]}
                    <span className="ml-1 inline-block w-2 h-4 bg-primary/80 animate-pulse" />
                </p>

                {/* progress */}
                <div className="w-60 sm:w-72 h-1.5 rounded-full bg-muted/40 overflow-hidden">
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-primary/70 to-primary transition-[width] duration-300 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <p className="text-[11px] text-muted-foreground/70 mt-2 font-mono tabular-nums">
                    {Math.round(progress)}% · training
                </p>
            </div>
        </div>
    );
};
