import { Layers, LayoutTemplate, Lightbulb } from "lucide-react";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

// Three short focus areas shown beside the About text
const focus = [
  { icon: LayoutTemplate, text: "Responsive layouts that work on mobile, tablet and desktop" },
  { icon: Layers, text: "Reusable React components and state managed with hooks, Context API and Redux" },
  { icon: Lightbulb, text: "Turning an idea into a working web application" },
];

export default function About() {
  return (
    <Section id="about" title="About" accent="me">
      <Reveal className="grid items-start gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className="space-y-6 text-lg leading-relaxed text-muted">
          <p className="font-serif text-2xl leading-snug text-soft sm:text-[32px]">
            I'm Rashmi, a frontend developer from Rajasthan, India. I enjoy creating modern, responsive and
            user-friendly web applications, and I'm looking for an entry-level Frontend Developer or Junior React
            Developer role.
          </p>
          <p className="max-w-2xl">
            I've learned HTML, CSS, JavaScript, React.js, Tailwind CSS and Redux, and I've put them to work by building
            three projects: a task manager, a CRM dashboard and an issue tracker. All three are live on the web.
          </p>
          <p className="max-w-2xl">
            I like solving problems and learning new technologies. I'm looking for a team where I can keep growing while
            working on real products.
          </p>
        </div>

        <ul className="frame divide-y divide-line">
          {focus.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-5 p-6 transition-colors duration-300 hover:bg-accent/5">
              <Icon size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
              <span className="leading-relaxed text-soft">{text}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
