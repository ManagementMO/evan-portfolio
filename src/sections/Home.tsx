import { useInView } from "@/hooks/useInView";

const Home: React.FC = () => {
  const { ref, isInView } = useInView<HTMLDivElement>();
  return (
    <section id="home" className="w-screen min-h-[65vh] text-white flex items-center justify-center pt-28">
      <div ref={ref} className={`text-center px-6 transition-all duration-700 ${isInView ? "animate-fade-up" : "opacity-0 translate-y-3"}`}>
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-4 tracking-tight">
          <span className="bg-clip-text text-transparent bg-[linear-gradient(90deg,hsl(var(--accent-cyan)),hsl(var(--accent-magenta)),hsl(var(--accent-lime)))] animate-gradient-x glass-text">
            &lt;Evan He/&gt;
          </span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-xl mx-auto">
          Sometimes I make things that work
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a href="#projects" className="btn-glow">View Projects</a>
          <a href="#about" className="glass rounded-xl px-5 py-3 text-sm text-white/80 hover:text-white transition-colors">About Me</a>
        </div>
      </div>
    </section>
  );
};

export default Home;
