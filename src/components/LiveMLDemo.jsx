import { useEffect, useRef, useState, useCallback } from "react";
import { Play, Pause, RotateCcw, Sparkles, Info, X } from "lucide-react";

// A real, in-browser machine-learning demo: linear regression trained with
// gradient descent. Visitors click the plot to add data points, press Train, and
// watch the fitted line move and the loss (MSE) drop in real time. No libraries,
// the math is implemented from scratch, which is exactly the point.
export const LiveMLDemo = () => {
    const canvasRef = useRef(null);
    const [points, setPoints] = useState(() => seedPoints());
    const [training, setTraining] = useState(false);
    const [epoch, setEpoch] = useState(0);
    const [loss, setLoss] = useState(null);
    const [flipped, setFlipped] = useState(false);

    // model params (slope m, intercept b), kept in a ref so the RAF loop can
    // mutate them without re-rendering every frame
    const model = useRef({ m: 0, b: 0.5 });
    const rafRef = useRef(0);
    const pointsRef = useRef(points);
    pointsRef.current = points;

    const LR = 0.08; // learning rate

    // one gradient-descent step over all points (normalized 0..1 space)
    const step = useCallback(() => {
        const pts = pointsRef.current;
        if (pts.length < 2) return;
        let dm = 0, db = 0, mse = 0;
        const { m, b } = model.current;
        for (const p of pts) {
            const pred = m * p.x + b;
            const err = pred - p.y;
            dm += err * p.x;
            db += err;
            mse += err * err;
        }
        const n = pts.length;
        model.current.m -= LR * (2 / n) * dm;
        model.current.b -= LR * (2 / n) * db;
        setLoss(mse / n);
    }, []);

    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== rect.width * dpr) {
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const W = rect.width, H = rect.height;
        ctx.clearRect(0, 0, W, H);

        const primary = getComputedStyle(document.documentElement)
            .getPropertyValue("--primary").trim() || "200 90% 55%";
        const muted = getComputedStyle(document.documentElement)
            .getPropertyValue("--muted-foreground").trim() || "215 20% 60%";

        // grid
        ctx.strokeStyle = `hsla(${muted} / 0.12)`;
        ctx.lineWidth = 1;
        for (let i = 1; i < 6; i++) {
            const gx = (W / 6) * i, gy = (H / 6) * i;
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
        }

        // fitted line (data space y is flipped for screen)
        const { m, b } = model.current;
        const y0 = m * 0 + b;       // x=0
        const y1 = m * 1 + b;       // x=1
        ctx.strokeStyle = `hsl(${primary})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, H - y0 * H);
        ctx.lineTo(W, H - y1 * H);
        ctx.stroke();

        // points
        for (const p of pointsRef.current) {
            const px = p.x * W, py = H - p.y * H;
            ctx.fillStyle = `hsl(${primary})`;
            ctx.globalAlpha = 0.9;
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }, []);

    // training loop
    useEffect(() => {
        if (!training) return;
        let frame = 0;
        const loop = () => {
            step();
            setEpoch((e) => e + 1);
            draw();
            frame = requestAnimationFrame(loop);
            rafRef.current = frame;
        };
        rafRef.current = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(rafRef.current);
    }, [training, step, draw]);

    // redraw when points change while not training
    useEffect(() => {
        if (!training) draw();
    }, [points, training, draw]);

    // initial draw + on resize
    useEffect(() => {
        draw();
        const onResize = () => draw();
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, [draw]);

    const addPoint = (e) => {
        if (training) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = 1 - (e.clientY - rect.top) / rect.height;
        setPoints((prev) => [...prev, { x: clamp(x), y: clamp(y) }]);
    };

    const reset = () => {
        setTraining(false);
        model.current = { m: 0, b: 0.5 };
        setEpoch(0);
        setLoss(null);
        setPoints(seedPoints());
    };

    return (
        <section id="ml-demo" className="py-16 md:py-20 px-4 relative">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-10 reveal">
                    <p className="section-label mb-3 inline-flex items-center justify-center gap-2">
                        <Sparkles size={13} /> Try It Live
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold mb-3">
                        Train a model, <span className="text-primary">right here</span>
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto text-sm">
                        This is real machine learning running in your browser, linear regression
                        trained with gradient descent, no libraries. Click the plot to add data
                        points, then press Train and watch the line fit and the loss drop.
                    </p>
                </div>

                <div className={`flip-card ${flipped ? "is-flipped" : ""}`}>
                  <div className="flip-inner">
                    {/* FRONT: the live demo */}
                    <div className="flip-face flip-front gradient-border p-5 md:p-6 relative">
                    <div className="flex justify-end mb-4">
                        <button
                            type="button"
                            onClick={() => setFlipped(true)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary/20 hover:border-primary transition-colors"
                        >
                            <Info size={14} /> How it works
                        </button>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-stretch">
                        {/* plot */}
                        <div className="relative">
                            <canvas
                                ref={canvasRef}
                                onClick={addPoint}
                                className="w-full h-64 md:h-80 rounded-lg border border-border/60 bg-card/40 cursor-crosshair"
                            />
                            <span className="absolute bottom-2 right-3 text-[10px] text-muted-foreground/60 pointer-events-none">
                                click to add points
                            </span>
                        </div>

                        {/* controls + readouts */}
                        <div className="flex flex-col justify-between gap-4 lg:w-52">
                            <div className="space-y-3">
                                <Stat label="Epoch" value={epoch} />
                                <Stat
                                    label="Loss (MSE)"
                                    value={loss === null ? "—" : loss.toFixed(5)}
                                />
                                <Stat label="Weight (m)" value={model.current.m.toFixed(3)} />
                                <Stat label="Bias (b)" value={model.current.b.toFixed(3)} />
                            </div>

                            <div className="flex lg:flex-col gap-2">
                                <button
                                    onClick={() => setTraining((t) => !t)}
                                    className="cosmic-button flex-1 justify-center"
                                >
                                    {training ? <Pause size={15} /> : <Play size={15} />}
                                    {training ? "Pause" : "Train"}
                                </button>
                                <button
                                    onClick={reset}
                                    className="flex-1 px-4 py-2.5 rounded-full border border-border hover:border-primary hover:text-primary text-muted-foreground transition-all duration-200 inline-flex items-center justify-center gap-2 text-sm font-medium"
                                >
                                    <RotateCcw size={14} />
                                    Reset
                                </button>
                            </div>
                        </div>
                    </div>
                    </div>

                    {/* BACK: the explanation */}
                    <div className="flip-back flip-face gradient-border p-6 md:p-8 text-left">
                        <div className="flex items-center justify-between gap-3 mb-4">
                            <div className="flex items-center gap-2">
                                <Sparkles className="h-5 w-5 text-primary" />
                                <h3 className="text-lg font-bold">How this works</h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setFlipped(false)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs font-semibold text-muted-foreground hover:text-primary hover:border-primary transition-colors flex-shrink-0"
                            >
                                <X size={14} /> Back to demo
                            </button>
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed mb-5 max-w-2xl">
                            This is linear regression, one of the most fundamental machine-learning
                            models, written from scratch with no libraries. It finds the straight line
                            that best fits your points.
                        </p>

                        <ol className="space-y-3">
                            {[
                                ["The model", "A simple line, y = m·x + b, where m is the slope (weight) and b is the intercept (bias)."],
                                ["Prediction", "For each point's x, the line predicts a y. The gap between that and the real y is the error."],
                                ["Loss (MSE)", "Mean Squared Error averages all those errors squared. Lower means the line fits better."],
                                ["Gradient descent", "On each step, m and b shift a little in the direction that reduces the loss."],
                                ["Convergence", "Repeat many times and the line settles onto the trend while the loss drops toward its minimum."],
                            ].map(([term, desc], i) => (
                                <li key={term} className="flex gap-3">
                                    <span className="flex-shrink-0 mt-0.5 h-6 w-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                                        {i + 1}
                                    </span>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        <span className="font-semibold text-foreground">{term}:</span> {desc}
                                    </p>
                                </li>
                            ))}
                        </ol>

                        <p className="text-xs text-muted-foreground/80 mt-5 italic">
                            Same core loop, predict, measure error, adjust, that trains far larger
                            models, just with more parameters.
                        </p>
                    </div>
                  </div>
                </div>
            </div>
        </section>
    );
};

const Stat = ({ label, value }) => (
    <div className="flex items-center justify-between rounded-lg border border-border/50 bg-card/50 px-3 py-2">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-sm font-semibold font-mono tabular-nums">{value}</span>
    </div>
);

function clamp(v) {
    return Math.max(0, Math.min(1, v));
}

// a noisy upward trend so the demo has something to fit on first load
function seedPoints() {
    const pts = [];
    for (let i = 0; i < 12; i++) {
        const x = (i + 0.5) / 12;
        const y = clamp(0.15 + x * 0.7 + (Math.random() - 0.5) * 0.18);
        pts.push({ x, y });
    }
    return pts;
}
