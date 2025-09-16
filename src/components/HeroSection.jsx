import { ArrowDown } from "lucide-react";


export const HeroSection = () => {
    return (
        <section id="hero" className="container relative min-h-screen flex flex-row items-center px-4">
            <div className="hidden md:block flex-1">
                <img className="rounded-4xl" src="public/images/avatar.jpg" alt="Avatar" />
            </div>
            <div className="flex-2 flex flex-col items-center justify-center px-5">
                <div className="max-w-2xl mx-auto text-center z-10">
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-widest">
                            <span className="opacity-0 animate-fade-in">Hi, I'm</span>
                            <span className="opacity-0 animate-fade-in-delay-1 text-primary text-glow"> Hau Huu </span>
                        </h1>
                        <p className="text-lg md:text-xl text-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-2">
                            Final-year Software Engineering student at An Giang University.
                        </p>
                        <div>
                            <a className="cosmic-button opacity-0 animate-fade-in-delay-3" href="#projects">
                                View My Work
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
                <span>Scroll</span>
                <ArrowDown className="h-5 w-5 text-primary"></ArrowDown>
            </div>
        </section>
    );
}