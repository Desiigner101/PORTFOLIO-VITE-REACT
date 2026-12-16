import { useState, useEffect } from "react";
import { Cpu, Gamepad2, X, Maximize2, ChevronLeft, ChevronRight, Leaf, Waves, Users, ExternalLink, Dumbbell, Wrench, Gauge, Lightbulb } from "lucide-react";

// ----- PC build data -----
const pcBanner = { src: "/pc/cooler.jpg", alt: "DeepCool AK620 Digital SE cooler installed on the board" };
const pcGallery = [
    { src: "/pc/internals.jpg", alt: "Inside my build: ASUS PRIME B450M board and RTX 5060" },
    { src: "/pc/setup.jpg", alt: "My desk setup running" },
    { src: "/pc/gpu.jpg", alt: "Me holding the ASUS DUAL RTX 5060" },
];
const pcPhotos = [pcBanner, ...pcGallery];

// ----- Environmental advocacy data -----
const envBanner = { src: "/env/group.jpg", alt: "Volunteer group after a coastal clean-up drive" };
const envGallery = [
    { src: "/env/divers.jpg", alt: "Scuba divers with trash collected underwater" },
    { src: "/env/indoor.jpg", alt: "Volunteers with the Laudato Si clean-up drive banner" },
    { src: "/env/group.jpg", alt: "The full volunteer team on the beach" },
];
const envPhotos = [envBanner, envGallery[0], envGallery[1]];

const envFacts = [
    { icon: Waves, label: "Land & underwater clean-up drives" },
    { icon: Leaf, label: "Scuba diving for coastal cleanups" },
    { icon: Users, label: "Volunteer, community-driven work" },
];

// ----- Fitness data -----
const gymBanner = { src: "/gym/gym.jpg", alt: "At the gym between training sets" };
const gymStats = { src: "/gym/liftx_stats.jpg", alt: "My LIFT X training rank card: Gold III" };
const gymPhotos = [gymBanner, gymStats];

// ----- Gaming data -----
// Each game: cover art banner, story, and clickable in-game stat screenshots.
const games = [
    {
        img: "/games/dota.jpg",
        alt: "Dota 2 key art",
        title: "Dota 2",
        tag: "Childhood game",
        story:
            "My childhood game. I grew up on the original DotA, the Warcraft III custom map that started the whole MOBA genre, then moved to Dota 2. Years later it still never tires me, no matter how stressful the team clashes get.",
        stats: [
            { src: "/games/dota_stats_profile.jpg", alt: "My Dota 2 profile: rank and signature heroes" },
            { src: "/games/dota_stats_history.jpg", alt: "My Dota 2 ranked match history and MMR" },
        ],
    },
    {
        img: "/games/apex.jpg",
        alt: "Apex Legends key art",
        title: "Apex Legends",
        tag: "Grind & heart",
        story:
            "Special to me: my old PC could barely run it for the lag. When I finally got a rig that could, I played with heart and grind, pushing through every bit of free time to climb the ranked ladder, reaching the top 0.3% to 1.55% of active players.",
        stats: [
            { src: "/games/apex_stats_career.jpg", alt: "My Apex Legends career and ranked season stats" },
            { src: "/games/apex_stats_melee.jpg", alt: "My Apex Legends loadout and Mythic melee" },
        ],
    },
];

export const HobbiesSection = () => {
    // Lightbox holds { photos, index } so every gallery can share it.
    const [lightbox, setLightbox] = useState(null);
    const openAt = (photos, photo) =>
        setLightbox({ photos, index: photos.findIndex((p) => p.src === photo.src) });
    const close = () => setLightbox(null);
    const next = () =>
        setLightbox((lb) => lb && { ...lb, index: (lb.index + 1) % lb.photos.length });
    const prev = () =>
        setLightbox((lb) => lb && { ...lb, index: (lb.index - 1 + lb.photos.length) % lb.photos.length });

    // Keyboard controls + scroll lock while open.
    useEffect(() => {
        if (!lightbox) return;
        const onKey = (e) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") prev();
        };
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [lightbox]);

    return (
        <section id="hobbies" className="py-16 md:py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">

                <div className="text-center mb-12 reveal">
                    <p className="section-label mb-3">Off the Clock</p>
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Beyond the <span className="text-primary">Code</span>
                    </h2>
                    <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
                        Life outside the editor: caring for the environment, staying active at the
                        gym, the hardware I build, and the games I play.
                    </p>
                </div>

                {/* Environmental Advocacy */}
                <div className="gradient-border overflow-hidden card-hover reveal mb-6">

                    <button
                        type="button"
                        onClick={() => openAt(envPhotos, envBanner)}
                        aria-label="View clean-up drive photo full size"
                        className="group/banner relative block w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden text-left cursor-zoom-in focus:outline-none"
                    >
                        <img
                            src={envBanner.src}
                            alt={envBanner.alt}
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/banner:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                            <div className="flex items-center gap-2 mb-2">
                                <Leaf className="h-5 w-5 text-primary" />
                                <span className="section-label">Giving Back</span>
                            </div>
                            <h3 className="text-2xl sm:text-3xl font-bold">Environmental Advocacy</h3>
                            <p className="text-sm text-muted-foreground mt-1 max-w-lg">
                                I care deeply about the environment and volunteer for clean-up drives
                                on land and underwater, even scuba diving to clear coastal waters.
                            </p>
                        </div>

                        <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 backdrop-blur px-3 py-1.5 text-xs text-foreground/90 opacity-0 group-hover/banner:opacity-100 transition-opacity">
                            <Maximize2 className="h-3.5 w-3.5" /> View
                        </span>
                    </button>

                    <div className="p-5 sm:p-7 border-t border-border">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-5">
                            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Organization</span>
                            <span className="hidden sm:inline text-muted-foreground">·</span>
                            <span className="text-sm font-medium text-foreground">
                                Cebu Archdiocesan Commission on Environmental Concerns
                            </span>
                            <span className="text-sm text-muted-foreground">(Bayanihan sa Kalikasan)</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {envFacts.map(({ icon: Icon, label }) => (
                                <div
                                    key={label}
                                    className="flex items-center gap-3 rounded-xl border border-border bg-card/40 p-3.5 transition-colors duration-300 hover:border-primary/50"
                                >
                                    <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                                        <Icon className="h-4 w-4 text-primary" />
                                    </div>
                                    <p className="text-sm font-medium text-foreground leading-snug">{label}</p>
                                </div>
                            ))}
                        </div>

                        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mt-7 mb-3">
                            From the Field
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                            {[envGallery[0], envGallery[1]].map((photo) => (
                                <button
                                    key={photo.src}
                                    type="button"
                                    onClick={() => openAt(envPhotos, photo)}
                                    aria-label="View photo full size"
                                    className="relative aspect-square overflow-hidden rounded-xl border border-border group/thumb cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                    <img
                                        src={photo.src}
                                        alt={photo.alt}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-110"
                                    />
                                    <span className="absolute inset-0 bg-background/0 group-hover/thumb:bg-background/20 transition-colors flex items-center justify-center">
                                        <Maximize2 className="h-5 w-5 text-white opacity-0 group-hover/thumb:opacity-100 transition-opacity drop-shadow" />
                                    </span>
                                </button>
                            ))}
                            <a
                                href="https://cebudailynews.inquirer.net/473454/be-resorts-mactan-in-partnership-with-cacec-conducts-underwater-clean-up-drive"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Read the news coverage of the clean-up drive"
                                className="flex flex-col items-center justify-center text-center gap-2 aspect-square rounded-xl border border-border bg-card/40 p-3 hover:border-primary/50 transition-colors group/news"
                            >
                                <ExternalLink className="h-5 w-5 text-primary group-hover/news:scale-110 transition-transform" />
                                <span className="text-xs text-muted-foreground leading-snug">Read the news coverage</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* PC Building */}
                <div className="gradient-border overflow-hidden card-hover reveal mb-6">

                    {/* Immersive hero banner with title overlaid */}
                    <button
                        type="button"
                        onClick={() => openAt(pcPhotos, pcBanner)}
                        aria-label="View setup photo full size"
                        className="group/banner relative block w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden text-left cursor-zoom-in focus:outline-none"
                    >
                        <img
                            src={pcBanner.src}
                            alt={pcBanner.alt}
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/banner:scale-105"
                        />
                        {/* Readability gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                            <div className="flex items-center gap-2 mb-2">
                                <Cpu className="h-5 w-5 text-primary" />
                                <span className="section-label">The Rig</span>
                            </div>
                            <h3 className="text-2xl sm:text-3xl font-bold">PC Building</h3>
                            <p className="text-sm text-muted-foreground mt-1 max-w-md">
                                A huge PC enthusiast. I pick the parts, build the rig, and tune every
                                detail for performance, right down to the cable management.
                            </p>
                        </div>

                        {/* Expand hint */}
                        <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 backdrop-blur px-3 py-1.5 text-xs text-foreground/90 opacity-0 group-hover/banner:opacity-100 transition-opacity">
                            <Maximize2 className="h-3.5 w-3.5" /> View
                        </span>
                    </button>

                    {/* What I love about it */}
                    <div className="p-5 sm:p-7 border-t border-border">
                        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                            Why I Love It
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {[
                                { icon: Wrench, title: "The hands-on craft", desc: "Planning a build, picking parts that fit together, then assembling it myself." },
                                { icon: Gauge, title: "Tuning for performance", desc: "Dialing in airflow, temps, and cable management until it runs clean and quiet." },
                                { icon: Lightbulb, title: "Problem solving", desc: "Diagnosing issues and learning how every component actually works together." },
                            ].map(({ icon: Icon, title, desc }) => (
                                <div
                                    key={title}
                                    className="group/why flex flex-col items-center text-center rounded-2xl border border-border bg-card/40 p-5 transition-all duration-300 hover:border-primary/50 hover:bg-card/70 hover:-translate-y-0.5"
                                >
                                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20 transition-colors group-hover/why:bg-primary/20">
                                        <Icon className="h-5 w-5 text-primary" />
                                    </div>
                                    <p className="text-sm font-semibold text-foreground mb-1.5">{title}</p>
                                    <p className="text-xs text-muted-foreground leading-relaxed max-w-[22ch]">{desc}</p>
                                </div>
                            ))}
                        </div>

                        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mt-7 mb-3">
                            Build Gallery
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                            {pcGallery.map((photo) => (
                                <button
                                    key={photo.src}
                                    type="button"
                                    onClick={() => openAt(pcPhotos, photo)}
                                    aria-label="View photo full size"
                                    className="relative aspect-square overflow-hidden rounded-xl border border-border group/thumb cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                    <img
                                        src={photo.src}
                                        alt={photo.alt}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-110"
                                    />
                                    <span className="absolute inset-0 bg-background/0 group-hover/thumb:bg-background/20 transition-colors flex items-center justify-center">
                                        <Maximize2 className="h-5 w-5 text-white opacity-0 group-hover/thumb:opacity-100 transition-opacity drop-shadow" />
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Gaming */}
                <div className="gradient-border overflow-hidden card-hover reveal reveal-delay-1 mb-6">
                    <div className="p-5 sm:p-7">
                        <div className="flex items-center gap-3 mb-1">
                            <div className="p-3 rounded-xl bg-primary/10">
                                <Gamepad2 className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="text-2xl sm:text-3xl font-bold">Gaming</h3>
                        </div>
                        <p className="text-sm text-muted-foreground mb-6 ml-1">
                            My way to switch off, compete, and get lost in a good world for a few hours.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {games.map((game) => (
                                <div
                                    key={game.title}
                                    className="group/game overflow-hidden rounded-2xl border border-border bg-card/30 flex flex-col transition-colors duration-300 hover:border-primary/50"
                                >
                                    <div className="relative aspect-[16/9] overflow-hidden">
                                        <img
                                            src={game.img}
                                            alt={game.alt}
                                            loading="lazy"
                                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/game:scale-105"
                                        />
                                        <span className="absolute top-3 left-3 rounded-full bg-background/70 backdrop-blur px-3 py-1 text-xs font-medium text-foreground">
                                            {game.tag}
                                        </span>
                                    </div>

                                    <div className="p-5 flex flex-col flex-1">
                                        <h4 className="text-lg font-bold mb-2">{game.title}</h4>
                                        <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                                            {game.story}
                                        </p>

                                        {game.stats.length > 0 && (
                                            <div className="mt-4">
                                                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                                                    My in-game stats
                                                </p>
                                                <div className="grid grid-cols-2 gap-2.5">
                                                    {game.stats.map((shot) => (
                                                        <button
                                                            key={shot.src}
                                                            type="button"
                                                            onClick={() => openAt(game.stats, shot)}
                                                            aria-label="View stats screenshot full size"
                                                            className="relative aspect-video overflow-hidden rounded-lg border border-border group/shot cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                                        >
                                                            <img
                                                                src={shot.src}
                                                                alt={shot.alt}
                                                                loading="lazy"
                                                                className="h-full w-full object-cover transition-transform duration-500 group-hover/shot:scale-105"
                                                            />
                                                            <span className="absolute inset-0 bg-background/0 group-hover/shot:bg-background/20 transition-colors flex items-center justify-center">
                                                                <Maximize2 className="h-5 w-5 text-white opacity-0 group-hover/shot:opacity-100 transition-opacity drop-shadow" />
                                                            </span>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Fitness */}
                <div className="gradient-border overflow-hidden card-hover reveal p-5 sm:p-7">
                    <div className="flex items-center gap-3 mb-1">
                        <div className="p-3 rounded-xl bg-primary/10">
                            <Dumbbell className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <span className="section-label">Touch Grass</span>
                            <h3 className="text-2xl sm:text-3xl font-bold leading-tight">Fitness</h3>
                        </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed text-left mt-3 mb-6 max-w-xl">
                        I hit the gym to take care of my body, not just sit for hours facing a monitor.
                        Lifting is how I step away from the screen, touch grass, and reset.
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-5 items-stretch">

                        {/* Gym photo */}
                        <button
                            type="button"
                            onClick={() => openAt(gymPhotos, gymBanner)}
                            aria-label="View gym photo full size"
                            className="lg:col-span-3 relative aspect-[16/10] overflow-hidden rounded-2xl border border-border group/shot cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                            <img
                                src={gymBanner.src}
                                alt={gymBanner.alt}
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/shot:scale-105"
                            />
                            <span className="absolute inset-0 bg-background/0 group-hover/shot:bg-background/20 transition-colors flex items-center justify-center">
                                <Maximize2 className="h-5 w-5 text-white opacity-0 group-hover/shot:opacity-100 transition-opacity drop-shadow" />
                            </span>
                        </button>

                        {/* Training rank panel: readable achievement + clickable screenshot */}
                        <div className="lg:col-span-2 rounded-2xl border border-border bg-card/40 p-5 flex flex-col">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <p className="text-[11px] uppercase tracking-widest text-muted-foreground">LIFT X Rank</p>
                                    <p className="text-2xl font-bold text-gradient leading-none mt-1">Gold III</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Score</p>
                                    <p className="text-2xl font-bold leading-none mt-1">63.0</p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => openAt(gymPhotos, gymStats)}
                                aria-label="View training rank card full size"
                                className="relative flex-1 min-h-[150px] overflow-hidden rounded-xl border border-border group/shot cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                                <img
                                    src={gymStats.src}
                                    alt={gymStats.alt}
                                    loading="lazy"
                                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover/shot:scale-105"
                                />
                                <span className="absolute inset-0 bg-background/0 group-hover/shot:bg-background/20 transition-colors flex items-center justify-center">
                                    <Maximize2 className="h-5 w-5 text-white opacity-0 group-hover/shot:opacity-100 transition-opacity drop-shadow" />
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Lightbox */}
            {lightbox && (
                <div
                    onClick={close}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-background/92 backdrop-blur-md p-4"
                    role="dialog"
                    aria-modal="true"
                >
                    <button
                        type="button"
                        onClick={close}
                        aria-label="Close"
                        className="absolute top-5 right-5 p-2 rounded-full border border-border bg-card/60 text-foreground hover:text-primary hover:border-primary transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>

                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); prev(); }}
                        aria-label="Previous photo"
                        className="absolute left-3 sm:left-6 p-2.5 rounded-full border border-border bg-card/60 text-foreground hover:text-primary hover:border-primary transition-colors"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); next(); }}
                        aria-label="Next photo"
                        className="absolute right-3 sm:right-6 p-2.5 rounded-full border border-border bg-card/60 text-foreground hover:text-primary hover:border-primary transition-colors"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>

                    <div onClick={(e) => e.stopPropagation()} className="flex flex-col items-center gap-3">
                        <img
                            src={lightbox.photos[lightbox.index].src}
                            alt={lightbox.photos[lightbox.index].alt}
                            className="max-h-[82vh] max-w-[88vw] rounded-xl border border-border object-contain shadow-2xl"
                        />
                        <p className="text-xs text-muted-foreground">
                            {lightbox.index + 1} / {lightbox.photos.length}
                        </p>
                    </div>
                </div>
            )}
        </section>
    );
};
