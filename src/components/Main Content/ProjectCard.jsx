import { FaBoxOpen } from "react-icons/fa";

function Detail({ label, children }) {
  return (
    <div className="mt-4">
      <p className="text-cyan-300 text-xs font-semibold uppercase tracking-wider">
        {label}
      </p>
      <p className="text-slate-300 mt-1 leading-7">{children}</p>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="archive-card group flex flex-col">
      <div className="archive-glow"></div>

      <div className="archive-crystal"></div>

      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="w-full h-52 object-cover object-top rounded-2xl"
        />
      ) : (
        <div className="w-full h-52 rounded-2xl bg-gradient-to-br from-cyan-900/60 to-blue-950 flex items-center justify-center text-6xl text-cyan-300">
          <FaBoxOpen />
        </div>
      )}

      <h3 className="text-white text-2xl font-bold mt-6">{project.title}</h3>

      <Detail label="Problem">{project.problem}</Detail>
      <Detail label="Solution">{project.solution}</Detail>
      <Detail label="My Role">{project.role}</Detail>

      <div className="flex flex-wrap gap-2 mt-5">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-sm"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ProjectCard;