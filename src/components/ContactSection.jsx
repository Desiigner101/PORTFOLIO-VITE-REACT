import { useEffect, useState } from "react";
import {
    ArrowUpRight, Check, Clock, Copy, Facebook, Github,
    Instagram, Linkedin, Mail, MapPin,
} from "lucide-react";
import { cn } from "../lib/utils";

const EMAIL = "desiigner4074@gmail.com";

// Secondary channel cards. Every one is a real link, no mail-client dependency.
const channels = [
    {
        icon: Linkedin,
        label: "LinkedIn",
        value: "in/kervingino-sarsonas",
        href: "https://www.linkedin.com/in/kervingino-sarsonas/",
        accent: "group-hover:from-sky-500/25 group-hover:to-sky-500/5",
    },
    {
        icon: Github,
        label: "GitHub",
        value: "Desiigner101",
        href: "https://github.com/Desiigner101",
        accent: "group-hover:from-violet-500/25 group-hover:to-violet-500/5",
    },
    {
        icon: Facebook,
        label: "Facebook",
        value: "gino.sarsonas",
        href: "https://www.facebook.com/gino.sarsonas",
        accent: "group-hover:from-blue-500/25 group-hover:to-blue-500/5",
    },
    {
        icon: Instagram,
        label: "Instagram",
        value: "@ginowithhaki",
        href: "https://www.instagram.com/ginowithhaki/",
        accent: "group-hover:from-pink-500/25 group-hover:to-pink-500/5",
    },
];

export const ContactSection = () => {
    const [copied, setCopied] = useState(false);
    const [localTime, setLocalTime] = useState("");

    // Live local time (Philippines) so visitors in other timezones know
    // when you're likely reachable. Updates every 30s.
    useEffect(() => {
        const update = () => {
            const t = new Date().toLocaleTimeString("en-PH", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
                timeZone: "Asia/Manila",
            });
            setLocalTime(t);
        };
        update();
        const id = setInterval(update, 30000);
        return () => clearInterval(id);
    }, []);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
        } catch {
            const ta = document.createElement("textarea");
            ta.value = EMAIL;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); } catch { /* no-op */ }
            document.body.removeChild(ta);
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section id="contacts" className="py-16 md:py-24 px-4 relative bg-secondary/30 overflow-hidden">
            {/* ambient glow */}
            <div className="glow-orb w-[26rem] h-[26rem] bg-primary/10 -top-20 -right-20 animate-float pointer-events-none" />

            <div className="container mx-auto max-w-4xl relative z-10">

                <div className="text-center mb-14 reveal">
                    <p className="section-label mb-3">Let&apos;s Talk</p>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Get In <span className="text-primary">Touch</span>
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto">
                        I&apos;m open to internships, collaborations, and new opportunities.
                        Pick whichever channel works for you, I usually reply within a day.
                    </p>

                    {/* status chips */}
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm text-sm text-primary">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                            </span>
                            Available for opportunities
                        </span>
                        {localTime && (
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card/60 backdrop-blur-sm text-sm text-muted-foreground">
                                <Clock size={14} className="text-primary" />
                                {localTime} my time (Cebu, PH)
                            </span>
                        )}
                    </div>
                </div>

                {/* Featured email panel */}
                <div className="gradient-border p-6 md:p-8 mb-5 reveal reveal-delay-1 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-60 pointer-events-none" />
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6">
                        <div className="flex items-start gap-4 flex-grow">
                            <div className="p-3.5 rounded-xl bg-primary/15 flex-shrink-0">
                                <Mail className="h-6 w-6 text-primary" />
                            </div>
                            <div className="text-left min-w-0">
                                <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-1">
                                    Best way to reach me
                                </p>
                                <p className="text-lg md:text-xl font-semibold break-all">{EMAIL}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                            <a
                                href={`mailto:${EMAIL}?subject=${encodeURIComponent("Hello Gino - Opportunity")}`}
                                className="cosmic-button whitespace-nowrap"
                            >
                                <Mail size={15} />
                                Email Me
                            </a>
                            <button
                                onClick={copyEmail}
                                aria-label="Copy email address"
                                className={cn(
                                    "p-2.5 rounded-full border transition-all duration-200",
                                    copied
                                        ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-500"
                                        : "border-border hover:border-primary/50 hover:bg-primary/5 hover:text-primary text-muted-foreground"
                                )}
                            >
                                {copied ? <Check size={18} /> : <Copy size={18} />}
                            </button>
                        </div>
                    </div>
                    {copied && (
                        <p className="relative z-10 mt-3 text-xs text-emerald-500 text-center md:text-right animate-fade-in">
                            Email copied to clipboard, paste it anywhere.
                        </p>
                    )}
                </div>

                {/* Channel cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 reveal reveal-delay-2">
                    {channels.map(({ icon: Icon, label, value, href, accent }) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative overflow-hidden gradient-border p-5 flex flex-col items-start text-left card-hover"
                        >
                            <div className={cn(
                                "absolute inset-0 bg-gradient-to-br from-transparent to-transparent transition-all duration-300",
                                accent
                            )} />
                            <ArrowUpRight className="absolute top-3 right-3 h-4 w-4 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                            <div className="relative z-10">
                                <div className="p-2.5 rounded-lg bg-primary/10 mb-3 w-fit group-hover:scale-110 transition-transform duration-300">
                                    <Icon className="h-5 w-5 text-primary" />
                                </div>
                                <p className="font-semibold text-sm mb-0.5">{label}</p>
                                <p className="text-xs text-muted-foreground break-all">{value}</p>
                            </div>
                        </a>
                    ))}
                </div>

                {/* Location footer */}
                <div className="mt-8 flex items-center justify-center gap-3 text-sm text-muted-foreground reveal reveal-delay-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                        <MapPin className="h-4 w-4 text-primary" />
                    </div>
                    <span>Based in Cebu City, Philippines</span>
                </div>

            </div>
        </section>
    );
};
