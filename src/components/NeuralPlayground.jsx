import { useEffect, useRef, useState, useCallback } from "react";
import { Play, Pause, RotateCcw, BrainCircuit, Circle, Info, X } from "lucide-react";

// A real neural network trained live in the browser, no libraries. A small
// feed-forward net (2 -> 8 -> 8 -> 1) learns to separate two classes of points
// the visitor places. The canvas paints the network's decision field so you can
// literally watch it carve the plane into regions as it learns. This mirrors
// what I actually build: a classifier, trained by backprop, running on-device.

const H1 = 8; // hidden layer 1 size
const H2 = 8; // hidden layer 2 size
const LR = 0.08; // learning rate
const GRID = 36; // decision-field resolution (GRID x GRID cells)

const tanh = Math.tanh;
const dtanh = (t) => 1 - t * t; // derivative given the tanh output t
const sigmoid = (z) => 1 / (1 + Math.exp(-z));

// He-ish random init
const randMat = (rows, cols) => {
    const s = Math.sqrt(2 / cols);
    return Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => (Math.random() * 2 - 1) * s)
    );
};
const zeros = (n) => Array.from({ length: n }, () => 0);

function makeNet() {
    return {
        W1: randMat(H1, 2), b1: zeros(H1),
        W2: randMat(H2, H1), b2: zeros(H2),
        W3: randMat(1, H2), b3: zeros(1),
    };
}

// forward pass; returns activations for backprop and the prediction
function forward(net, x) {
    const a1 = net.b1.map((b, i) => tanh(b + net.W1[i][0] * x[0] + net.W1[i][1] * x[1]));
    const a2 = net.b2.map((b, i) => {
        let s = b;
        for (let j = 0; j < H1; j++) s += net.W2[i][j] * a1[j];
        return tanh(s);
    });
    let z3 = net.b3[0];
    for (let j = 0; j < H2; j++) z3 += net.W3[0][j] * a2[j];
    const out = sigmoid(z3);
    return { a1, a2, out };
}

// one full-batch gradient-descent step (binary cross-entropy); returns loss
function trainStep(net, data) {
    if (data.length === 0) return null;
    // accumulate grads
    const gW1 = randMat(H1, 2).map((r) => r.map(() => 0));
    const gb1 = zeros(H1);
    const gW2 = randMat(H2, H1).map((r) => r.map(() => 0));
    const gb2 = zeros(H2);
    const gW3 = [zeros(H2)];
    const gb3 = zeros(1);
    let loss = 0;

    for (const d of data) {
        const x = [d.x, d.y], y = d.label;
        const { a1, a2, out } = forward(net, x);
        const eps = 1e-7;
        loss += -(y * Math.log(out + eps) + (1 - y) * Math.log(1 - out + eps));

        // output layer
        const dz3 = out - y; // dL/dz3 for BCE + sigmoid
        for (let j = 0; j < H2; j++) gW3[0][j] += dz3 * a2[j];
        gb3[0] += dz3;

        // hidden 2
        const dz2 = zeros(H2);
        for (let i = 0; i < H2; i++) {
            dz2[i] = dz3 * net.W3[0][i] * dtanh(a2[i]);
            for (let j = 0; j < H1; j++) gW2[i][j] += dz2[i] * a1[j];
            gb2[i] += dz2[i];
        }

        // hidden 1
        for (let i = 0; i < H1; i++) {
            let s = 0;
            for (let k = 0; k < H2; k++) s += dz2[k] * net.W2[k][i];
            const dz1 = s * dtanh(a1[i]);
            gW1[i][0] += dz1 * x[0];
            gW1[i][1] += dz1 * x[1];
            gb1[i] += dz1;
        }
    }

    const n = data.length;
    const scale = LR / n;
    for (let i = 0; i < H1; i++) {
        net.W1[i][0] -= scale * gW1[i][0];
        net.W1[i][1] -= scale * gW1[i][1];
        net.b1[i] -= scale * gb1[i];
    }
    for (let i = 0; i < H2; i++) {
        for (let j = 0; j < H1; j++) net.W2[i][j] -= scale * gW2[i][j];
        net.b2[i] -= scale * gb2[i];
    }
    for (let j = 0; j < H2; j++) net.W3[0][j] -= scale * gW3[0][j];
    net.b3[0] -= scale * gb3[0];

    return loss / n;
}

export const NeuralPlayground = () => {
    const canvasRef = useRef(null);
    const netRef = useRef(makeNet());
    const rafRef = useRef(0);
    const [data, setData] = useState(() => seedData());
    const dataRef = useRef(data);
    dataRef.current = data;

    const [brush, setBrush] = useState(1); // which class the next click places
    const [training, setTraining] = useState(false);
    const [epoch, setEpoch] = useState(0);
    const [loss, setLoss] = useState(null);
    const [acc, setAcc] = useState(null);
    const [flipped, setFlipped] = useState(false);

    const computeAcc = useCallback(() => {
        const d = dataRef.current;
        if (!d.length) return null;
        let correct = 0;
        for (const p of d) {
            const { out } = forward(netRef.current, [p.x, p.y]);
            if ((out >= 0.5 ? 1 : 0) === p.label) correct++;
        }
        return correct / d.length;
    }, []);

    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.round(rect.width * dpr)) {
            canvas.width = Math.round(rect.width * dpr);
            canvas.height = Math.round(rect.height * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const W = rect.width, H = rect.height;
        ctx.clearRect(0, 0, W, H);

        // decision field: sample the net on a grid, paint each cell by confidence
        const cw = W / GRID, ch = H / GRID;
        for (let gx = 0; gx < GRID; gx++) {
            for (let gy = 0; gy < GRID; gy++) {
                const nx = (gx + 0.5) / GRID;
                const ny = 1 - (gy + 0.5) / GRID;
                const { out } = forward(netRef.current, [nx, ny]);
                // out ~1 => class A (cyan), out ~0 => class B (rose)
                const a = Math.abs(out - 0.5) * 2; // confidence 0..1
                if (out >= 0.5) {
                    ctx.fillStyle = `hsla(190 90% 55% / ${0.08 + a * 0.32})`;
                } else {
                    ctx.fillStyle = `hsla(340 80% 60% / ${0.08 + a * 0.32})`;
                }
                ctx.fillRect(gx * cw, gy * ch, cw + 1, ch + 1);
            }
        }

        // points
        for (const p of dataRef.current) {
            const px = p.x * W, py = (1 - p.y) * H;
            ctx.beginPath();
            ctx.arc(px, py, 5, 0, Math.PI * 2);
            ctx.fillStyle = p.label === 1 ? "hsl(190 95% 60%)" : "hsl(340 85% 62%)";
            ctx.fill();
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = "hsla(0 0% 100% / 0.85)";
            ctx.stroke();
        }
    }, []);

    // training loop
    useEffect(() => {
        if (!training) return;
        const loop = () => {
            // a few steps per frame so learning is visibly fast
            let l = null;
            for (let k = 0; k < 3; k++) l = trainStep(netRef.current, dataRef.current);
            setLoss(l);
            setEpoch((e) => e + 3);
            setAcc(computeAcc());
            draw();
            rafRef.current = requestAnimationFrame(loop);
        };
        rafRef.current = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(rafRef.current);
    }, [training, draw, computeAcc]);

    useEffect(() => { if (!training) draw(); }, [data, training, draw]);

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
        setData((prev) => [...prev, { x: clamp(x), y: clamp(y), label: brush }]);
    };

    const reset = () => {
        setTraining(false);
        netRef.current = makeNet();
        setEpoch(0);
        setLoss(null);
        setAcc(null);
        setData(seedData());
    };

    const clearPoints = () => {
        setTraining(false);
        netRef.current = makeNet();
        setEpoch(0);
        setLoss(null);
        setAcc(null);
        setData([]);
    };

    return (
        <section id="nn-demo" className="py-16 md:py-20 px-4 relative">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-10 reveal">
                    <p className="section-label mb-3 inline-flex items-center justify-center gap-2">
                        <BrainCircuit size={14} /> Flagship Demo
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold mb-3">
                        Watch a neural net <span className="text-primary">learn</span>
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto text-sm">
                        A real neural network (2 to 8 to 8 to 1), trained with backpropagation in your
                        browser, no libraries. Drop two colors of points, press Train, and watch the
                        network carve the plane into regions as it figures out the pattern.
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
                        {/* decision field */}
                        <div className="relative">
                            <canvas
                                ref={canvasRef}
                                onClick={addPoint}
                                className="w-full h-72 md:h-96 rounded-lg border border-border/60 bg-card/40 cursor-crosshair"
                            />
                            <span className="absolute bottom-2 right-3 text-[10px] text-muted-foreground/60 pointer-events-none">
                                click to add a point
                            </span>
                        </div>

                        {/* controls + readouts */}
                        <div className="flex flex-col justify-between gap-4 lg:w-56">
                            {/* class brush toggle */}
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    onClick={() => setBrush(1)}
                                    disabled={training}
                                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                                        brush === 1
                                            ? "border-primary text-primary bg-primary/10"
                                            : "border-border text-muted-foreground hover:border-primary/50"
                                    } disabled:opacity-50`}
                                >
                                    <Circle size={11} className="fill-current text-cyan-400" /> Class A
                                </button>
                                <button
                                    onClick={() => setBrush(0)}
                                    disabled={training}
                                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                                        brush === 0
                                            ? "border-primary text-primary bg-primary/10"
                                            : "border-border text-muted-foreground hover:border-primary/50"
                                    } disabled:opacity-50`}
                                >
                                    <Circle size={11} className="fill-current text-rose-400" /> Class B
                                </button>
                            </div>

                            <div className="space-y-3">
                                <Stat label="Epoch" value={epoch} />
                                <Stat label="Loss (BCE)" value={loss === null ? "—" : loss.toFixed(4)} />
                                <Stat label="Accuracy" value={acc === null ? "—" : `${(acc * 100).toFixed(0)}%`} />
                                <Stat label="Points" value={data.length} />
                            </div>

                            <div className="flex lg:flex-col gap-2">
                                <button
                                    onClick={() => setTraining((t) => !t)}
                                    className="cosmic-button flex-1 justify-center"
                                >
                                    {training ? <Pause size={15} /> : <Play size={15} />}
                                    {training ? "Pause" : "Train"}
                                </button>
                                <div className="flex gap-2 flex-1">
                                    <button
                                        onClick={reset}
                                        className="flex-1 px-3 py-2.5 rounded-full border border-border hover:border-primary hover:text-primary text-muted-foreground transition-all duration-200 inline-flex items-center justify-center gap-1.5 text-xs font-medium"
                                    >
                                        <RotateCcw size={13} /> Reset
                                    </button>
                                    <button
                                        onClick={clearPoints}
                                        className="flex-1 px-3 py-2.5 rounded-full border border-border hover:border-primary hover:text-primary text-muted-foreground transition-all duration-200 text-xs font-medium"
                                    >
                                        Clear
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    </div>

                    {/* BACK: the explanation */}
                    <div className="flip-back flip-face gradient-border p-6 md:p-8 text-left">
                        <div className="flex items-center justify-between gap-3 mb-4">
                            <div className="flex items-center gap-2">
                                <BrainCircuit className="h-5 w-5 text-primary" />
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
                            This is a small feed-forward neural network, written from scratch in plain
                            JavaScript, no ML libraries. It learns to tell your two colors apart the
                            same way real models do.
                        </p>

                        <ol className="space-y-3">
                            {[
                                ["Inputs", "Each point's (x, y) position is fed into the network as two input values."],
                                ["Hidden layers", "Two layers of 8 neurons each (with tanh activation) combine those inputs to detect non-linear patterns, which is why the boundary can curve, not just draw a straight line."],
                                ["Output", "A final neuron uses a sigmoid to output a probability: close to 1 means Class A, close to 0 means Class B."],
                                ["Loss", "Binary cross-entropy measures how wrong each guess is. Lower loss means better predictions."],
                                ["Backpropagation", "The error is sent backward through the layers to compute how each weight should change."],
                                ["Gradient descent", "Every weight nudges a little against its gradient. Repeat thousands of times and the colored decision field forms before your eyes."],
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
                            The same ideas (layers, activations, backprop, gradient descent) power the
                            on-device model behind my AkAI sign-language app.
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

// seed with two separable clusters so the field forms a clear boundary fast
function seedData() {
    const pts = [];
    const blob = (cx, cy, label, n) => {
        for (let i = 0; i < n; i++) {
            pts.push({
                x: clamp(cx + (Math.random() - 0.5) * 0.3),
                y: clamp(cy + (Math.random() - 0.5) * 0.3),
                label,
            });
        }
    };
    blob(0.28, 0.72, 1, 8);
    blob(0.72, 0.28, 0, 8);
    return pts;
}
