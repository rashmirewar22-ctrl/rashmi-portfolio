import { ListChecks, LayoutDashboard, Kanban, Store, ArrowUpRight, Lock } from "lucide-react";
import Button from "./Button.jsx";
import Reveal from "./Reveal.jsx";
import ProjectPanel from "./ProjectPanel.jsx";
import { GithubIcon } from "./Icons.jsx";

const icons = { ListChecks, LayoutDashboard, Kanban, Store };

// One full-width project row. The data comes in through "project" (see data/projects.js).
export default function ProjectCard({ project, number }) {
  const Icon = icons[project.icon];

  return (
    <Reveal className="border-t border-line py-12 sm:py-16">
      <article className="group grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="min-w-0">
          {project.type && <p className="label mb-4">{project.type}</p>}
          <h3 className="flex items-baseline gap-4 text-3xl font-medium tracking-[-0.025em] sm:text-[40px] sm:leading-tight">
            <span className="font-mono text-xs tracking-normal text-accent">{String(number).padStart(2, "0")}</span>
            {project.name}
          </h3>
          <p className="mt-5 max-w-2xl font-serif text-xl leading-snug text-muted sm:text-2xl">{project.description}</p>

          {project.role && (
            <div className="mt-7 max-w-2xl border-l border-accent pl-5">
              <p className="font-medium">{project.role.title}</p>
              <p className="mt-2 leading-relaxed text-muted">{project.role.summary}</p>
            </div>
          )}

          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies used">
            {project.tech.map((t) => (
              <li key={t} className="border border-line px-3 py-1.5 font-mono text-xs text-muted">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={project.live}>
              {project.liveLabel ?? "Live Demo"} <ArrowUpRight size={16} />
            </Button>
            {/* The GitHub button only appears when a real repository URL exists */}
            {project.github && (
              <Button href={project.github} variant="secondary">
                <GithubIcon size={16} /> GitHub
              </Button>
            )}
            {project.liveNote && (
              <span className="inline-flex items-center gap-2 py-2 text-sm text-muted sm:ml-2">
                <Lock size={14} className="shrink-0 text-accent" /> {project.liveNote}
              </span>
            )}
          </div>
        </div>

        <ProjectPanel project={project} icon={Icon} />
      </article>
    </Reveal>
  );
}
