import { useState } from "react"
import { ArrowRight, Download, ExternalLink, Github, Grid3x3, ImageOff, List } from "lucide-react"

const projects = [
    {
        id: 1,
        title: "AkAI: Filipino Sign Language Assistant",
        description: "A published Android app that lets Deaf and hearing users hold a two-way conversation on one phone, no internet required. It fuses on-device sign-to-text recognition (a custom LSTM model over MediaPipe hand and pose landmarks) with offline speech-to-text (Vosk) into a single shared conversation thread. I built the Android inference pipeline and integrated the TensorFlow Lite model for real-time, fully offline use. Live on Google Play; awarded Best Presenter at ICEEL 2026, Tokyo.",
        image: "/projects/akai_logo.png",
        tags: ["Kotlin", "TensorFlow", "MediaPipe", "Vosk", "Offline", "Speech-to-Text"],
        playUrl: "https://play.google.com/store/apps/details?id=com.akai&pcampaignid=web_share",
        githubUrl: "https://github.com/Desiigner101/AkAI-Android",
    },
    {
        id: 2,
        title: "AkAI LSTM Recognition Model",
        description: "The deep-learning core behind AkAI: an LSTM that classifies Filipino Sign Language gestures from MediaPipe hand and pose landmarks in near real time. I designed the full pipeline, keypoint extraction, data augmentation, training, and TensorFlow Lite conversion for mobile, and validated it with a signer-independent (leave-one-signer-out) split so the reported accuracy reflects real unseen signers, not memorized data. Trained on a custom-recorded FSL dataset.",
        image: "/projects/akai_model.png",
        tags: ["Python", "TensorFlow", "Keras", "MediaPipe", "LSTM", "OpenCV"],
        demoUrl: "#",
        githubUrl: "https://github.com/Desiigner101/linkfsl-model",
        hideDemo: true,
    },
    {
        id: 3,
        title: "Quick Invoice Web App",
        description: "A full-stack SaaS invoicing platform: create and manage invoices from 10 customizable templates, generate branded PDFs, email them to clients, and unlock premium tiers through Stripe subscriptions and webhooks. Built on a React + Vite frontend talking to a Spring Boot REST API backed by MongoDB Atlas, with secure auth and payment-state handling end to end. Deployed and live.",
        image: "/projects/quickinvoice_web.png",
        tags: ["React", "Vite", "Spring Boot", "MongoDB", "Stripe", "REST API"],
        demoUrl: "https://invoice-gen-beige.vercel.app/",
        githubUrl: "https://github.com/Desiigner101/INVOICE-GEN",
    },
    {
        id: 4,
        title: "Quick Invoice Mobile",
        description: "The native Android companion to QuickInvoice, built in Kotlin on a clean MVP architecture. Full invoice CRUD, 10 HTML templates, PDF/email generation, and Stripe subscription payments, all consuming the same Spring Boot + MongoDB Atlas API as the web app via Retrofit. Shows I can ship one product across both web and mobile against a shared backend.",
        image: "/projects/quickinvoice_mobile.png",
        tags: ["Kotlin", "Android Studio", "Spring Boot", "Stripe", "Retrofit", "REST API"],
        githubUrl: "https://github.com/Desiigner101/QUICKINVOICE-MOBILE",
        apkUrl: "/apks/quickinvoice.apk",
        hideDemo: true,
    },
    {
        id: 5,
        title: "EquiTrack",
        description: "A full-stack personal-finance tracker that turns raw transactions into insight: interactive dashboards, data visualizations, and dynamic filters that let users slice their spending in real time. React + Vite frontend, Spring Boot REST API, and a PostgreSQL data layer, with a clean, responsive UI. Deployed and live.",
        image: "/projects/Equitrack.png",
        tags: ["Spring Boot", "React", "Vite", "Java", "REST API", "PostgreSQL"],
        demoUrl: "https://equitrack-webapp.vercel.app/",
        githubUrl: "https://github.com/Desiigner101/EQUITRACK-WEBAPP",
    },
    {
        id: 6,
        title: "Stunotes",
        description: "A student productivity platform that unifies assignments, deadlines, and class notes in one place, with reminders so nothing slips. Built with a Django REST backend, a JavaScript frontend, Supabase for data, and Cloudinary for media uploads. A team project where I contributed to the backend API and task-tracking features.",
        image: "/projects/stunotes.png",
        tags: ["Django", "Python", "Javascript", "REST API", "Cloudinary", "SupaBase"],
        demoUrl: "https://csit-327-g8-stunotes.vercel.app/",
        githubUrl: "https://github.com/Desiigner101/CSIT327-G8-STUNOTES",
    },
    {
        id: 7,
        title: "GenBuild POS v1.0",
        description: "A retail billing / point-of-sale system and my first full-stack build pairing a React frontend with a Spring Boot REST API. Handles products, transactions, and billing flows end to end. The project where I first connected a real frontend to a backend API, the foundation everything after it was built on.",
        image: "/projects/genbuild_version1.png",
        tags: ["Django", "Python", "Javascript", "REST API"],
        githubUrl: "https://github.com/Desiigner101/GENBUILD-POS",
        hideDemo: true,
    },
    {
        id: 8,
        title: "GenBuild: Android Mobile App",
        description: "My first solo Android application, built independently in Kotlin for Mobile Development class and translated directly from my own Figma mockups. Shipping a full app end to end on my own is where my native-mobile skills, later used in AkAI and QuickInvoice Mobile, started.",
        image: "/projects/MOBILE_APP_PROJECT3.png",
        tags: ["Kotlin", "Android Studio", "GitHub"],
        githubUrl: "https://github.com/Desiigner101/GenBuild",
        hideDemo: true,
    },
    {
        id: 9,
        title: "GenBuild: Figma Mockup Design",
        description: "The complete Figma UI/UX mockup and interactive prototype for GenBuild, designed before a single line of code. I later built the Android app directly from these screens, so this is the design half of a design-to-development workflow I took end to end.",
        image: "/projects/FIGMA_PROJECT_GENBUILD.png",
        tags: ["Figma", "Canva"],
        demoUrl: "https://www.figma.com/proto/qKyHBP0uGtCZ8kGh8rk4FB/Mobile-App--GenBuild-?t=QnitkeHVnKmX60gI-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&node-id=89-452&starting-point-node-id=89%3A452",
        githubUrl: "#",
        hideCode: true,
    },
    {
        id: 10,
        title: "Vortex: Java Game (OOP2 Finals)",
        description: "A desktop game built in Java with the libGDX framework as our OOP2 finals, developed as a team (Daniel, Sophia, Ashley, Michelle, and me). A hands-on application of core OOP principles, inheritance, polymorphism, and game-loop design, in a real codebase rather than textbook exercises.",
        image: "/projects/OOP2_PROJECT_VORTEX1.png",
        tags: ["IntelliJ", "Java", "GitHub", "libGDX"],
        githubUrl: "https://github.com/Desiigner101/Vortex",
        hideDemo: true,
    },
]

const ProjectImage = ({ project, className }) => {
    if (project.isPlaceholder || !project.image) {
        return (
            <div className={`flex flex-col items-center justify-center gap-2 bg-muted/50 ${className}`}>
                <ImageOff className="h-8 w-8 text-muted-foreground/30" />
                <span className="text-xs text-muted-foreground/40 font-medium">Image coming soon</span>
            </div>
        )
    }
    return (
        <img
            src={project.image}
            alt={project.title}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${className}`}
        />
    )
}

export const ProjectsSections = () => {
    const [viewMode, setViewMode] = useState("grid")

    return (
        <section id="projects" className="py-16 md:py-24 px-4 relative">
            <div className="container mx-auto max-w-7xl">

                <div className="text-center mb-10 md:mb-16 reveal">
                    <p className="section-label mb-3">What I&apos;ve Built</p>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Featured <span className="text-primary">Projects</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                        A glimpse into some projects I&apos;ve worked on while learning and growing.
                        Each one reflects the skills I&apos;ve gained and the lessons that continue to shape me.
                    </p>

                    {/* View toggle */}
                    <div className="flex items-center justify-center gap-2">
                        <button
                            onClick={() => setViewMode("grid")}
                            className={`p-2.5 rounded-lg border transition-all duration-200 ${
                                viewMode === "grid"
                                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-primary"
                            }`}
                            aria-label="Grid view"
                        >
                            <Grid3x3 size={18} />
                        </button>
                        <button
                            onClick={() => setViewMode("list")}
                            className={`p-2.5 rounded-lg border transition-all duration-200 ${
                                viewMode === "list"
                                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-primary"
                            }`}
                            aria-label="List view"
                        >
                            <List size={18} />
                        </button>
                    </div>
                </div>

                {/* Grid view */}
                {viewMode === "grid" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="group bg-card/50 backdrop-blur-sm rounded-xl overflow-hidden border border-border/50 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 flex flex-col"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <ProjectImage project={project} className="h-full" />
                                    {!project.isPlaceholder && (
                                        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    )}
                                </div>

                                <div className="p-5 flex flex-col flex-grow">
                                    <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors duration-200">
                                        {project.title}
                                    </h3>

                                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3 flex-grow">
                                        {project.description}
                                    </p>

                                    {project.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 mb-4">
                                            {project.tags.slice(0, 4).map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2 py-0.5 text-xs font-medium rounded-md bg-primary/10 text-primary border border-primary/20"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                            {project.tags.length > 4 && (
                                                <span className="px-2 py-0.5 text-xs text-muted-foreground">
                                                    +{project.tags.length - 4}
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    <div className="flex gap-2 pt-3 border-t border-border/30 mt-auto">
                                        {project.playUrl ? (
                                            <a
                                                href={project.playUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-all duration-200"
                                            >
                                                <Download size={13} />
                                                Get on Google Play
                                            </a>
                                        ) : project.apkUrl ? (
                                            <a
                                                href={project.apkUrl}
                                                download
                                                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-all duration-200"
                                            >
                                                <Download size={13} />
                                                Download Now
                                            </a>
                                        ) : !project.hideDemo ? (
                                            <a
                                                href={project.demoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-all duration-200"
                                            >
                                                <ExternalLink size={13} />
                                                Demo
                                            </a>
                                        ) : null}
                                        {!project.hideCode && (
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-muted hover:bg-muted/80 text-foreground rounded-lg transition-all duration-200"
                                            >
                                                <Github size={13} />
                                                Code
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* List view */}
                {viewMode === "list" && (
                    <div className="space-y-5">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="group bg-card/50 backdrop-blur-sm rounded-xl overflow-hidden border border-border/50 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
                            >
                                <div className="flex flex-col md:flex-row">
                                    <div className="relative md:w-72 h-48 md:h-auto overflow-hidden flex-shrink-0">
                                        <ProjectImage project={project} className="h-full md:h-full" />
                                    </div>

                                    <div className="p-6 flex flex-col flex-grow">
                                        <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-200">
                                            {project.title}
                                        </h3>

                                        <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
                                            {project.description}
                                        </p>

                                        {project.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {project.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="px-2.5 py-1 text-xs font-medium rounded-md bg-primary/10 text-primary border border-primary/20"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                        <div className="flex gap-3 mt-auto">
                                            {project.playUrl ? (
                                                <a
                                                    href={project.playUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-all duration-200"
                                                >
                                                    <Download size={14} />
                                                    Get on Google Play
                                                </a>
                                            ) : project.apkUrl ? (
                                                <a
                                                    href={project.apkUrl}
                                                    download
                                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-all duration-200"
                                                >
                                                    <Download size={14} />
                                                    Download APK
                                                </a>
                                            ) : !project.hideDemo ? (
                                                <a
                                                    href={project.demoUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-all duration-200"
                                                >
                                                    <ExternalLink size={14} />
                                                    View Demo
                                                </a>
                                            ) : null}
                                            {!project.hideCode && (
                                                <a
                                                    href={project.githubUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-muted hover:bg-muted/80 text-foreground rounded-lg transition-all duration-200"
                                                >
                                                    <Github size={14} />
                                                    View Code
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="text-center mt-16">
                    <a
                        className="cosmic-button"
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://github.com/Desiigner101"
                    >
                        Check My GitHub
                        <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                </div>

            </div>
        </section>
    )
}
