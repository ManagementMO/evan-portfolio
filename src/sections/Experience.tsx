import experienceData from "../ExperienceData";
import { useInView } from "@/hooks/useInView";

interface ExperienceProps {
    logo: string;
    company: string;
    role: string;
    dates: string;
    description: string;
}

const ExperienceItem: React.FC<ExperienceProps> = ({ logo, company, role, dates, description }) => {
  return (
    <div className="glass rounded-2xl p-5 md:p-6 flex flex-col md:flex-row gap-4 md:gap-8 items-start">
      <div className="flex-shrink-0 flex items-start gap-4">
        <img
          src={logo}
          className="w-16 h-16 md:w-20 md:h-20 rounded-xl flex-shrink-0 object-contain bg-white/80"
        />
        <div className="min-w-[17rem]">
          <h2 className="text-lg md:text-xl font-bold text-white/90">{company}</h2>
          <h3 className="text-base md:text-lg font-medium text-white/80">{role}</h3>
          <p className="text-sm text-white/60">{dates}</p>
        </div>
      </div>
      <p className="text-base md:text-lg leading-relaxed text-white/80">{description}</p>
    </div>
  );
};

const Experiences: React.FC = () => {
  const { ref, isInView } = useInView<HTMLDivElement>();
  return (
    <section id="experience" className="flex items-center justify-center min-h-[65vh] w-screen p-6 md:p-10">
      <div className="flex flex-col items-start justify-center md:max-w-5xl w-full mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-4 text-white/90">Experience</h2>
        <div ref={ref} className={`flex flex-col gap-5 transition-all duration-700 ${isInView ? "animate-fade-up" : "opacity-0 translate-y-3"}`}>
          {experienceData.map((exp, index) => (
            <ExperienceItem
              key={index}
              logo={exp.logo}
              company={exp.company}
              role={exp.role}
              dates={exp.dates}
              description={exp.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experiences;
