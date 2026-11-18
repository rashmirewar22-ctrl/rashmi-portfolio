import { ListChecks, LayoutDashboard, Kanban, ExternalLink } from "lucide-react";
import Button from "./Button.jsx";
import { GithubIcon } from "./Icons.jsx";

const icons = { ListChecks, LayoutDashboard, Kanban };

// One project card. The data comes in through "project" (see data/projects.js).
export default function ProjectCard({ project }) {
  const Icon = icons[project.icon];

  return (
    <article className="glass group flex flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-violet/50">
      {/* Top banner with the project icon */}
      <div className="grid h-36 place-items-center bg-linear-to-br from-violet/25 via-panel to-electric/25">
        <Icon size={44} className="text-white/90 transition-transform duration-300 group-hover:scale-110" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold">{project.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full border border-line bg-white/5 px-3 py-1 text-xs text-soft">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={project.live}>
            Live Demo <ExternalLink size={15} />
          </Button>
          {/* The GitHub button only appears when a real repository URL exists */}
          {project.github && (
            <Button href={project.github} variant="secondary">
              <GithubIcon size={16} /> GitHub
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
