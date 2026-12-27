import { ListChecks, LayoutDashboard, Kanban, ArrowUpRight } from "lucide-react";
import Button from "./Button.jsx";
import Reveal from "./Reveal.jsx";
import { GithubIcon } from "./Icons.jsx";

const icons = { ListChecks, LayoutDashboard, Kanban };

// One full-width project row. The data comes in through "project" (see data/projects.js).
export default function ProjectCard({ project, number }) {
  const Icon = icons[project.icon];

  return (
    <Reveal className="border-t border-line py-12 sm:py-16">
      <article className="group grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <h3 className="flex items-baseline gap-4 text-3xl font-medium tracking-[-0.025em] sm:text-[40px] sm:leading-tight">
            <span className="font-mono text-xs tracking-normal text-accent">{String(number).padStart(2, "0")}</span>
            {project.name}
          </h3>
          <p className="mt-5 max-w-2xl font-serif text-xl leading-snug text-muted sm:text-2xl">{project.description}</p>

          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies used">
            {project.tech.map((t) => (
              <li key={t} className="border border-line px-3 py-1.5 font-mono text-xs text-muted">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={project.live}>
              Live Demo <ArrowUpRight size={16} />
            </Button>
            {/* The GitHub button only appears when a real repository URL exists */}
            {project.github && (
              <Button href={project.github} variant="secondary">
                <GithubIcon size={16} /> GitHub
              </Button>
            )}
          </div>
        </div>

        {/* Window-style panel with the project icon */}
        <div className="frame" aria-hidden="true">
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
            <span className="h-2 w-2 rounded-full bg-line-strong" />
            <span className="h-2 w-2 rounded-full bg-line-strong" />
            <span className="h-2 w-2 rounded-full bg-line-strong" />
            <span className="ml-3 truncate font-mono text-[11px] text-faint">{new URL(project.live).host}</span>
          </div>
          <div className="grid h-52 place-items-center bg-[radial-gradient(closest-side,rgb(229_181_103/0.16),transparent)] sm:h-64">
            <Icon
              size={68}
              strokeWidth={1}
              className="text-accent transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
            />
          </div>
        </div>
      </article>
    </Reveal>
  );
}
