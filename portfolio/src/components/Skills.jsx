import { FileCode, Palette, Braces, Atom, Wind, Layers, GitBranch, Code, Zap, Terminal, Cloud, Sparkles, MousePointer2 } from "lucide-react";
import { skillGroups } from "../data/skills.js";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

// skills.js stores icon names as text; this object turns each name into the real icon component.
const icons = { FileCode, Palette, Braces, Atom, Wind, Layers, GitBranch, Code, Zap, Terminal, Cloud, Sparkles, MousePointer2 };

export default function Skills() {
  return (
    <Section id="skills" title="Technical" accent="skills">
      <div className="border-b border-line">
        {skillGroups.map((group) => (
          <Reveal
            key={group.title}
            className="group grid gap-x-16 gap-y-6 border-t border-line py-9 lg:grid-cols-[1fr_2fr]"
          >
            <div>
              <h3 className="text-xl font-medium tracking-tight transition-colors duration-300 group-hover:text-accent">
                {group.title}
                <span className="label ml-3">{String(group.skills.length).padStart(2, "0")}</span>
              </h3>
              <p className="mt-2 text-sm text-faint">{group.description}</p>
            </div>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-4">
              {group.skills.map((skill) => {
                const Icon = icons[skill.icon];
                return (
                  <li
                    key={skill.name}
                    className="flex items-center gap-2.5 text-muted transition-colors duration-300 hover:text-soft"
                  >
                    <Icon size={17} strokeWidth={1.5} className="shrink-0 text-accent" />
                    {skill.name}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
