import { useCountUp } from "../lib/useCountUp";

// A single stat that counts up from 0 to its value when scrolled into view.
const StatCard = ({ value, label }) => {
    const { ref, display } = useCountUp(value);
    return (
        <div className="gradient-border p-5 text-center card-hover">
            <p ref={ref} className="text-3xl md:text-4xl font-bold text-gradient mb-1">
                {display}
            </p>
            <p className="text-xs md:text-sm text-muted-foreground">{label}</p>
        </div>
    );
};

// My journey, newest at the bottom so it reads as forward motion.
const timeline = [
    {
        year: "2024",
        title: "Started building for real",
        desc: "Moved from coursework to shipping full-stack web and mobile apps end to end.",
    },
    {
        year: "2025",
        title: "Went deep on machine learning",
        desc: "Began my capstone: an LSTM Filipino Sign Language model with TensorFlow and MediaPipe.",
    },
    {
        year: "2026",
        title: "AkAI, live on Google Play",
        desc: "Shipped the on-device sign-language assistant from trained model to published Android app.",
    },
    {
        year: "2026",
        title: "Best Presenters, Tokyo",
        desc: "Presented AkAI at ICEEL 2026 and our team was recognized as Best Presenters.",
    },
    {
        year: "2026",
        title: "AWS Academy certified",
        desc: "Earned Cloud Foundations, Cloud Architecting, and Generative AI badges.",
    },
    {
        year: "Now",
        title: "Looking for my first role",
        desc: "Seeking an internship in machine learning, software, or backend engineering.",
    },
];

const stats = [
    { value: "10+", label: "Projects Built" },
    { value: "1", label: "Published App" },
    { value: "1", label: "Int'l Award (ICEEL)" },
    { value: "4th", label: "Year BSIT" },
];

export const AboutSection = () => {
    return (
        <section id="about" className="py-16 md:py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">

                <div className="text-center mb-10 md:mb-16 reveal">
                    <p className="section-label mb-3">Who I Am</p>
                    <h2 className="text-3xl md:text-4xl font-bold">
                        About <span className="text-primary">Me</span>
                    </h2>
                </div>

                {/* Stats strip, counts up on scroll into view */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 reveal">
                    {stats.map((stat) => (
                        <StatCard key={stat.label} value={stat.value} label={stat.label} />
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">

                    {/* Bio */}
                    <div className="space-y-5 reveal text-left flex flex-col">
                        {/* Intro */}
                        <div>
                            <p className="text-sm text-muted-foreground mb-1">Hi, I&apos;m</p>
                            <h3 className="text-2xl font-bold">
                                Kervin Gino <span className="text-primary">Sarsonas</span>
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1">
                                Machine Learning Enthusiast, Software &amp; Backend Engineer
                            </p>
                        </div>

                        {/* Quick facts */}
                        <div className="flex flex-wrap gap-2">
                            {[
                                "4th-year BSIT",
                                "Cebu Institute of Technology - University",
                                "Based in Cebu City, PH",
                                "Open to internships",
                            ].map((fact) => (
                                <span
                                    key={fact}
                                    className="inline-flex items-center rounded-full border border-border bg-card/40 px-3 py-1 text-xs text-foreground/80"
                                >
                                    {fact}
                                </span>
                            ))}
                        </div>

                        <p className="text-muted-foreground leading-relaxed">
                            I am a passionate IT student who loves turning ideas into real, working
                            software. It started with a simple question: could I build something people
                            would actually use? That curiosity pulled me from my first clumsy full-stack
                            app into the deep end of machine learning, where I spent months training,
                            breaking, and retraining models until they finally worked.
                        </p>

                        <p className="text-muted-foreground leading-relaxed">
                            That obsession became AkAI, an on-device Filipino Sign Language assistant
                            now live on Google Play. Building it taught me both halves of my craft:
                            the ML side of designing and validating a real model, and the engineering
                            side of serving it reliably. It also took our team to Tokyo, where we were
                            recognized as Best Presenters at an international conference.
                        </p>

                        <p className="text-muted-foreground leading-relaxed">
                            Today I focus on machine learning, software, and backend engineering, the
                            layers where ideas quietly turn into systems that work. Away from the
                            screen, I build PCs, hit the gym, and join environmental clean-up drives,
                            because the best debugging usually happens away from the keyboard.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 pt-2 mt-auto">
                            <a
                                href="https://www.facebook.com/gino.sarsonas"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cosmic-button"
                            >
                                Get In Touch
                            </a>
                            <a
                                href="/Kervin_Gino_Sarsonas_Resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-2.5 rounded-full border border-border hover:border-primary text-foreground hover:text-primary transition-all duration-300 font-medium inline-flex items-center justify-center"
                            >
                                Download CV
                            </a>
                        </div>
                    </div>

                    {/* Journey timeline */}
                    <div className="reveal reveal-delay-1 text-left">
                        <h3 className="text-xl font-semibold mb-6">My journey so far</h3>
                        <ol className="relative border-l border-border ml-2">
                            {timeline.map((item, i) => (
                                <li key={i} className="relative pl-6 pb-7 last:pb-0">
                                    <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />
                                    <p className="text-xs font-semibold text-primary mb-0.5">{item.year}</p>
                                    <h4 className="font-semibold leading-snug">{item.title}</h4>
                                    <p className="text-muted-foreground text-sm leading-relaxed mt-0.5">{item.desc}</p>
                                </li>
                            ))}
                        </ol>
                    </div>

                </div>
            </div>
        </section>
    );
}
