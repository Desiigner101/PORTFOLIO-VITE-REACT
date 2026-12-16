import { BrainCircuit, Server, Code2, Cpu, Database, GitBranch, Cloud, Boxes, Workflow, Smartphone, Layers } from "lucide-react";

// Three-pillar "focus" band that frames the whole identity: Machine Learning,
// Software Engineering, and Backend Engineering. Placed right after the hero so a
// visitor's first takeaway is exactly those strengths.
const pillars = [
    {
        icon: BrainCircuit,
        title: "Machine Learning",
        blurb:
            "I build real ML systems end to end, from keypoint pipelines and model training to on-device deployment. My LSTM sign-language model runs offline inside a published Android app.",
        chips: [
            { icon: Cpu, label: "LSTM / Deep Learning" },
            { icon: Workflow, label: "TensorFlow + Keras" },
            { icon: Boxes, label: "TensorFlow Lite (on-device)" },
        ],
        accent: "from-primary/15 to-transparent",
    },
    {
        icon: Code2,
        title: "Software Engineering",
        blurb:
            "I build complete, working software, from full-stack web and mobile apps to desktop tools, caring about clean architecture, usable interfaces, and shipping features that actually run.",
        chips: [
            { icon: Layers, label: "Full-stack web & desktop" },
            { icon: Smartphone, label: "Native Android apps" },
            { icon: GitBranch, label: "Clean code & Git" },
        ],
        accent: "from-violet-500/15 to-transparent",
    },
    {
        icon: Server,
        title: "Backend Engineering",
        blurb:
            "I design and ship the APIs and data layers that power applications, with clean architecture, secure auth, and payment flows, backed by AWS cloud fundamentals and three AWS Academy credentials.",
        chips: [
            { icon: Database, label: "Spring Boot / Django APIs" },
            { icon: Cloud, label: "AWS (3 Academy badges)" },
            { icon: GitBranch, label: "REST, SQL & NoSQL" },
        ],
        accent: "from-cyan-500/15 to-transparent",
    },
];

export const FocusSection = () => {
    return (
        <section id="focus" className="py-16 md:py-20 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-12 reveal">
                    <p className="section-label mb-3">What I Do</p>
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Where I do my <span className="text-primary">best work</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal reveal-delay-1">
                    {pillars.map(({ icon: Icon, title, blurb, chips, accent }) => (
                        <div
                            key={title}
                            className="group relative overflow-hidden gradient-border p-7 card-hover"
                        >
                            <div
                                className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
                            />
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-3 rounded-xl bg-primary/10 group-hover:scale-110 transition-transform duration-300">
                                        <Icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-bold">{title}</h3>
                                </div>

                                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                                    {blurb}
                                </p>

                                <div className="flex flex-col gap-2">
                                    {chips.map(({ icon: ChipIcon, label }) => (
                                        <div
                                            key={label}
                                            className="inline-flex items-center gap-2 text-sm text-foreground/80"
                                        >
                                            <ChipIcon className="h-4 w-4 text-primary flex-shrink-0" />
                                            <span>{label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
