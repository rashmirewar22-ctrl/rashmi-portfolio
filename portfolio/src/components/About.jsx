import { Layers, LayoutTemplate, Lightbulb } from "lucide-react";
import Section from "./Section.jsx";

// Three short focus areas shown beside the About text
const focus = [
  { icon: LayoutTemplate, text: "Responsive layouts that work on mobile, tablet and desktop" },
  { icon: Layers, text: "Reusable React components and state managed with hooks, Context API and Redux" },
  { icon: Lightbulb, text: "Turning an idea into a working web application" },
];

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I'm Rashmi, a frontend developer from Rajasthan, India. I enjoy creating modern, responsive and
            user-friendly web applications, and I'm looking for an entry-level Frontend Developer or Junior React
            Developer role.
          </p>
          <p>
            I've learned HTML, CSS, JavaScript, React.js, Tailwind CSS and Redux, and I've put them to work by building
            three projects: a task manager, a CRM dashboard and an issue tracker. All three are live on the web.
          </p>
          <p>
            I like solving problems and learning new technologies. I'm looking for a team where I can keep growing while
            working on real products.
          </p>
        </div>

        <ul className="space-y-4">
          {focus.map(({ icon: Icon, text }) => (
            <li key={text} className="glass flex items-start gap-4 rounded-xl p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-violet/15 text-violet">
                <Icon size={20} />
              </span>
              <span className="pt-1.5 text-soft">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
