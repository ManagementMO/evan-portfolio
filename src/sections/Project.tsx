import projectData from "../ProjectData"
import { ExternalLink } from 'lucide-react'
import { useRef } from 'react'

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

interface ProjectProps {
    image: string
    title: string
    category: string
    description: string
    tags: string[]
    githubLink?: string
    otherLink?: string
    websiteLink?: string
}

const ProjectItem: React.FC<ProjectProps> = ({ image, title, category, description, tags, githubLink, otherLink, websiteLink }) => {
  const cardRef = useRef<HTMLDivElement | null>(null)

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rotateY = ((x / rect.width) - 0.5) * 10
    const rotateX = -((y / rect.height) - 0.5) * 10
    el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const onLeave = () => {
    const el = cardRef.current
    if (!el) return
    el.style.transform = "rotateX(0) rotateY(0)"
  }

  return (
    <div className="relative">
      <div className="absolute -inset-0.5 bg-gradient-to-br from-cyan-400/30 via-fuchsia-400/20 to-lime-400/20 blur-xl rounded-2xl opacity-70 group-hover:opacity-100 transition-opacity" />
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onLeave}
        className="group tilt-will-change flex flex-col glass text-white rounded-2xl p-6 gap-4 h-full mx-auto transition-transform duration-200"
        style={{ transform: "rotateX(0) rotateY(0)" }}
      >
        <div className="overflow-hidden rounded-2xl aspect-video bg-black/30">
          <img src={image} alt={title} className="w-full h-full object-cover will-change-transform transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>

        <div className="flex flex-col flex-grow gap-3">
          <div>
            <h3 className="text-lg font-semibold line-clamp-1 text-white/95">{title}</h3>
            <p className="text-xs uppercase tracking-wide text-cyan-300/90">{category}</p>
          </div>

          <p className="text-sm text-white/80 line-clamp-3 mb-2">{description}</p>

          <div className="flex flex-wrap gap-2 mt-auto">
            {tags.map((tag, index) => (
              <span key={index} className="badge-glass text-white/85 hover:text-white transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 pt-2 border-t border-white/10">
          {githubLink && (
            <a href={githubLink} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-cyan-300 transition-colors flex items-center gap-1">
              <span>GitHub</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {websiteLink && (
            <a href={websiteLink} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-cyan-300 transition-colors flex items-center gap-1">
              <span>Website</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {otherLink && (
            <a href={otherLink} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-cyan-300 transition-colors flex items-center gap-1">
              <span>Demo</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

const Projects: React.FC = () => {
  // Selection handled inside carousel context for active/inactive visuals

  return (
    <section id="projects" className="w-[92vw] pt-6 md:pt-16 mx-auto text-white" aria-label="Featured Projects">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-10">Featured Projects</h2>

        <Carousel opts={{ align: "center", loop: true }} className="max-w-[100vw]">
          <CarouselContent>
            {projectData.map((project, index) => (
              <CarouselItem key={index} className="basis-full md:basis-[48%] lg:basis-[30%] max-w-full">
                <div className="project-card-wrapper transition-all duration-500 ease-[var(--ease-out-expo)] will-change-transform carousel-item-inactive rounded-[1.4rem] origin-center">
                  <ProjectItem {...project} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex justify-center gap-4">
            <CarouselPrevious className="glass text-white border-white/10" />
            <CarouselNext className="glass text-white border-white/10" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}

export default Projects