import { useInView } from "@/hooks/useInView";

const About: React.FC = () => {
  const { ref, isInView } = useInView<HTMLDivElement>();
  return (
    <section id="about" className="flex flex-col items-center justify-center min-h-[60vh] w-screen my-10 px-6">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white/90">About Me</h2>

      <div
        ref={ref}
        className={`glass glass-inner rounded-3xl p-6 sm:p-8 md:p-10 max-w-5xl w-full transition-all duration-700 ${
          isInView ? "animate-fade-up" : "opacity-0 translate-y-3"
        }`}
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          <img
            src="/selfie.jpg"
            className="w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-2xl object-cover shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          />
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <p className="text-base sm:text-lg md:text-xl mb-4 leading-relaxed text-white/85">
              Hi! I'm Evan He, a Management Engineering student at the University of Waterloo. I'm passionate about
              programming, game development, and creating innovative solutions to complex problems.
            </p>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-white/75">
              When I'm not coding or studying, you can find me reading a good book, playing badminton, enjoying video
              games, or spending time with my cat. I believe in continuous learning and always strive to expand my
              skills and knowledge in the ever-evolving world of technology.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "TypeScript",
                "React",
                "Tailwind",
                "Node.js",
                "Python",
                "SQL",
              ].map((s) => (
                <span key={s} className="badge-glass text-white/85 hover:text-white transition-colors">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
