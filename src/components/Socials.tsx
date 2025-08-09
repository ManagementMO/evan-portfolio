import { Github, Linkedin, Mail } from "lucide-react";
import { useMagnetic } from "@/hooks/useMagnetic";

const Socials: React.FC = () => {
  const { ref } = useMagnetic<HTMLDivElement>(0.06);
  return (
    <div ref={ref} className="text-xl flex justify-center items-center gap-4 md:gap-6">
      <a
        href="https://github.com/EvanJYHe"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className="glass rounded-lg p-2 text-white/80 hover:text-white transition-colors hover:shadow-cyan-500/20 hover:shadow-[0_8px_30px]
        hover:bg-white/10"
      >
        <Github className="w-5 h-5" />
      </a>
      <a
        href="https://www.linkedin.com/in/evan-he-4253712a9/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="glass rounded-lg p-2 text-white/80 hover:text-white transition-colors hover:shadow-cyan-500/20 hover:shadow-[0_8px_30px]
        hover:bg-white/10"
      >
        <Linkedin className="w-5 h-5" />
      </a>
      <a
        href="mailto:e35he@uwaterloo.ca"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Email"
        className="glass rounded-lg p-2 text-white/80 hover:text-white transition-colors hover:shadow-cyan-500/20 hover:shadow-[0_8px_30px]
        hover:bg-white/10"
      >
        <Mail className="w-5 h-5" />
      </a>
    </div>
  );
};

export default Socials;
