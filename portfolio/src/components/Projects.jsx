import { projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";
import Section from "./Section.jsx";

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      subtitle="Three React applications I built and deployed. Each one has a live demo you can try."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
