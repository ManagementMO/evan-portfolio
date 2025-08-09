import Socials from "./Socials";
import { useEffect, useState } from "react";
import NavOrnament from "./NavOrnament";

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav className={`fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[min(96vw,1100px)] transition-all ${scrolled ? "opacity-100" : "opacity-95"}`}>
            <div className={`glass glass-inner rounded-2xl ${scrolled ? "bg-white/10" : "bg-white/5"}`}>
                <div className="flex justify-between items-center px-5 py-3">
                    <NavOrnament/>
                    <div className="flex items-center gap-6 ml-auto">
                        <a href="#projects" className="hidden md:inline text-white/75 hover:text-white text-sm transition-colors">Projects</a>
                        <a href="#about" className="hidden md:inline text-white/75 hover:text-white text-sm transition-colors">About</a>
                        <a href="#experience" className="hidden md:inline text-white/75 hover:text-white text-sm transition-colors">Experience</a>
                        <a href="#contact" className="hidden md:inline text-white/75 hover:text-white text-sm transition-colors">Contact</a>
                        <Socials/>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;