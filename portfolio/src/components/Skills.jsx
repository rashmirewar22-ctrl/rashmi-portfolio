import { FileCode, Palette, Braces, Atom, Wind, Layers, GitBranch, Code, Zap, Terminal, Cloud, Sparkles, MousePointer2 } from "lucide-react";
import { skillGroups } from "../data/skills.js";
import Section from "./Section.jsx";

// skills.js stores icon names as text; this object turns each name into the real icon component.
const icons = { FileCode, Palette, Braces, Atom, Wind, Layers, GitBranch, Code, Zap, Terminal, Cloud, Sparkles, MousePointer2 };

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid gap-6 lg:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title} className="glass rounded-2xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold">{group.title}</h3>
            <p className="mt-1 text-sm text-muted">{group.description}</p>

            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {group.skills.map((skill) => {
                const Icon = icons[skill.icon];
                return (
                  <li
                    key={skill.name}
                    className="flex items-center gap-3 rounded-xl border border-line bg-panel/60 px-4 py-3 text-sm transition duration-200 hover:-translate-y-0.5 hover:border-electric/60"
                  >
                    <Icon size={18} className="shrink-0 text-electric" />
                    <span>{skill.name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
