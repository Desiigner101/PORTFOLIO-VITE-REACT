import { ThemeToggle } from "../components/ThemeToggle"
import { NeuralBackground } from "../components/NeuralBackground"
import { Navbar } from "../components/Navbar"
import { HeroSection } from "../components/HeroSection"
import { FocusSection } from "../components/FocusSection"
import { LiveMLDemo } from "../components/LiveMLDemo"
import { NeuralPlayground } from "../components/NeuralPlayground"
import { AboutSection } from "../components/AboutSection"
import { HobbiesSection } from "../components/HobbiesSection"
import { SkillsSection } from "../components/SkillsSection"
import { ProjectsSections } from "../components/ProjectsSection"
import { CertificationsSection } from "../components/CertificationsSection"
import { ContactSection } from "../components/ContactSection"
import { Footer } from "../components/Footer"
import { ScrollProgress } from "../components/ScrollProgress"
import { useScrollReveal } from "../lib/useScrollReveal"

export const Home = () => {
    useScrollReveal();

    return (
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
            {/* Scroll progress bar */}
            <ScrollProgress />

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Background Effects */}
            <NeuralBackground />

            {/* Navbar */}
            <Navbar />

            {/* Main Content */}
            <main>
                <HeroSection />
                <FocusSection />
                <LiveMLDemo />
                <NeuralPlayground />
                <AboutSection />
                <SkillsSection />
                <ProjectsSections />
                <CertificationsSection />
                <HobbiesSection />
                <ContactSection />
            </main>

            {/* Footer */}
            <Footer />
        </div>
    )
}