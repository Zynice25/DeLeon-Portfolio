import { projects } from "../../data/portfolio";
import ProjectCard from "./ProjectCard";

function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[#050816] py-24 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-5xl font-bold text-white">
          Magic
          <span className="text-cyan-400"> Archive</span>
        </h2>

        <p className="text-center text-slate-400 mt-5 mb-20">
          Every project is another skill I've collected on my journey.
        </p>

        <div className="flex flex-wrap justify-center gap-12">
          {projects.map((project) => (
            <div key={project.title} className="grid w-full max-w-sm">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;