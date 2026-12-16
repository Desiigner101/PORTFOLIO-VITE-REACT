import { Award, BadgeCheck, ExternalLink, Trophy } from "lucide-react";

// Featured award (international recognition) gets its own highlight card.
const award = {
    title: "Best Presenter",
    event: "ICEEL 2026 — 10th International Conference on Education and E-Learning",
    location: "Tokyo, Japan · November 27–29, 2026",
    paper: "“AkAI: An Offline Filipino Sign Language Conversation Assistant Toward Inclusive Communication for Deaf Learners”",
    org: "Cebu Institute of Technology – University (College of Computer Studies)",
    image: "/certs/iceel-best-presenter.jpg",
    url: "https://www.facebook.com/share/p/1Ch5VwZt8V/",
};

// AWS Academy badges, each links to its Credly verification page.
const certs = [
    {
        title: "AWS Academy Graduate — Cloud Architecting",
        issuer: "Amazon Web Services Training & Certification",
        date: "December 2026",
        image: "/certs/aws-cloud-architecting.png",
        url: "https://www.credly.com/badges/fbed5ae1-3445-4bbd-88c7-9a309545f569",
        skills: ["Architecting Solutions", "AWS Best Practices", "Building Infrastructure"],
    },
    {
        title: "AWS Academy Graduate — Cloud Foundations",
        issuer: "Amazon Web Services Training & Certification",
        date: "October 2026",
        image: "/certs/aws-cloud-foundations.png",
        url: "https://www.credly.com/badges/1598f94a-be9e-4e31-8e4a-43b7db4e3f51",
        skills: ["AWS Architecture", "Core Services", "AWS Pricing"],
    },
    {
        title: "AWS Academy Graduate — Generative AI Foundations",
        issuer: "Amazon Web Services Training & Certification",
        date: "October 2026",
        image: "/certs/aws-genai-foundations.png",
        url: "https://www.credly.com/badges/e6a444af-51c9-4915-975a-a148cc296934",
        skills: ["Generative AI", "Prompt Engineering", "Amazon Bedrock", "Responsible AI"],
    },
    {
        title: "Java Object-Oriented Programming",
        issuer: "CodeChum · CIT-U Certification Exam",
        date: "May 2025 · Score 79%",
        image: "/certs/codechum-java-oop.png",
        url: "https://citu.codechum.com/certificates/10022",
        skills: ["Java", "OOP", "Problem Solving"],
        verifyLabel: "View Certificate",
    },
];

export const CertificationsSection = () => {
    return (
        <section id="certifications" className="py-16 md:py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">

                <div className="text-center mb-10 md:mb-16 reveal">
                    <p className="section-label mb-3">Recognition</p>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Awards &amp; <span className="text-primary">Certifications</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Milestones that reflect my growth, from an international research award
                        to industry-recognized cloud and AI credentials.
                    </p>
                </div>

                {/* Featured award */}
                <a
                    href={award.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block gradient-border overflow-hidden mb-6 reveal reveal-delay-1 group card-hover"
                >
                    <div className="flex flex-col md:flex-row">
                        <div className="relative md:w-72 flex-shrink-0 overflow-hidden bg-muted/30">
                            <img
                                src={award.image}
                                alt="ICEEL 2026 Best Presenter award"
                                loading="lazy"
                                className="w-full h-56 md:h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <div className="p-6 md:p-8 flex flex-col justify-center text-left flex-grow">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-400/40 bg-amber-400/10 text-xs font-semibold text-amber-600 dark:text-amber-400 w-fit mb-4">
                                <Trophy size={13} />
                                International Award
                            </div>
                            <h3 className="text-2xl font-bold mb-1">{award.title}</h3>
                            <p className="text-sm text-primary font-medium mb-3">{award.event}</p>
                            <p className="text-sm text-muted-foreground mb-3">{award.location}</p>
                            <p className="text-sm text-foreground/80 italic leading-relaxed mb-3">
                                {award.paper}
                            </p>
                            <p className="text-xs text-muted-foreground mb-4">{award.org}</p>
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors duration-200 w-fit">
                                <ExternalLink size={12} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                                View the CCS announcement
                            </span>
                        </div>
                    </div>
                </a>

                {/* Certification cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal reveal-delay-2">
                    {certs.map((cert) => (
                        <a
                            key={cert.title}
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group gradient-border p-6 flex flex-col items-center text-center card-hover relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                            <div className="relative z-10 flex flex-col items-center h-full w-full">
                                <div className="h-28 w-full flex items-center justify-center mb-4">
                                    <img
                                        src={cert.image}
                                        alt={cert.title}
                                        loading="lazy"
                                        className="max-h-28 max-w-full object-contain rounded-md transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <h3 className="text-sm font-semibold mb-1 leading-snug">{cert.title}</h3>
                                <p className="text-xs text-muted-foreground mb-1">{cert.issuer}</p>
                                <p className="text-xs text-primary font-medium mb-4">{cert.date}</p>

                                <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                                    {cert.skills.map((s) => (
                                        <span
                                            key={s}
                                            className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-primary/10 text-primary border border-primary/20"
                                        >
                                            {s}
                                        </span>
                                    ))}
                                </div>

                                <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground group-hover:text-primary transition-colors duration-200">
                                    <BadgeCheck size={13} />
                                    {cert.verifyLabel || "Verify on Credly"}
                                    <ExternalLink size={11} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                                </span>
                            </div>
                        </a>
                    ))}
                </div>

                {/* small footnote */}
                <p className="text-center text-xs text-muted-foreground mt-8 reveal reveal-delay-3 inline-flex items-center justify-center gap-1.5 w-full">
                    <Award size={13} className="text-primary" />
                    All credentials are verifiable through their official issuer pages.
                </p>

            </div>
        </section>
    );
};
