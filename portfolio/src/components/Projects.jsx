import { projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";
import Section from "./Section.jsx";

export default function Projects() {
  return (
    <Section
      id="projects"
      accent="Projects"
      subtitle="A SaaS platform I contributed to at Serviwo, plus three React applications I built and deployed. Each of those three has a live demo you can try."
    >
      <div className="border-b border-line">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} number={index + 1} />
        ))}
      </div>
    </Section>
  );
}
