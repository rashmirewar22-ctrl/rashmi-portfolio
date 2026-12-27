import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { site } from "../data/site.js";
import Button from "./Button.jsx";
import { GithubIcon, LinkedinIcon } from "./Icons.jsx";

const [firstName, lastName] = site.name.split(" ");

// Colors for the code window: gold for text values, white for the variable name
const Str = ({ children }) => <span className="text-accent">"{children}"</span>;

export default function Hero() {
  return (
    <section id="home" className="flex min-h-svh items-center pb-16 pt-32">
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        {/* Left: text. Each piece has a small --delay so they rise in one after another. */}
        <div className="min-w-0">
          <h1
            className="rise text-6xl font-medium leading-[0.98] tracking-[-0.04em] sm:text-8xl"
            style={{ "--delay": "0ms" }}
          >
            {firstName} <span className="accent tracking-[-0.02em]">{lastName}</span>
          </h1>

          <p className="rise mt-6 font-serif text-2xl text-soft sm:text-3xl" style={{ "--delay": "100ms" }}>
            {site.title}
          </p>

          <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted" style={{ "--delay": "200ms" }}>
            I build responsive, user-friendly web applications with React.js and Tailwind CSS, and I'm looking for my
            first role as a frontend developer.
          </p>

          <p className="rise mt-8 flex items-center gap-4 font-medium text-accent" style={{ "--delay": "300ms" }}>
            <span className="h-px w-10 shrink-0 bg-accent" />
            Open to Junior Frontend and React roles
          </p>

          <div
            className="rise mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-line py-4 text-muted"
            style={{ "--delay": "400ms" }}
          >
            <span className="inline-flex items-center gap-2 text-sm">
              <MapPin size={16} className="text-accent" /> {site.location}
            </span>
            <span className="flex items-center gap-5 sm:ml-auto">
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="transition-colors hover:text-accent">
                <GithubIcon />
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition-colors hover:text-accent">
                <LinkedinIcon />
              </a>
            </span>
          </div>

          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ "--delay": "500ms" }}>
            <Button href="#projects">
              View my projects <ArrowDown size={16} />
            </Button>
            <Button href="#contact" variant="secondary">
              Contact me <ArrowUpRight size={16} />
            </Button>
          </div>
        </div>

        {/* Right: a code-window panel that introduces me as a JavaScript object */}
        <div className="rise min-w-0" style={{ "--delay": "300ms" }}>
          <div className="frame">
            <div className="flex items-center gap-1.5 border-b border-line px-5 py-3.5">
              <span className="h-2 w-2 rounded-full bg-line-strong" />
              <span className="h-2 w-2 rounded-full bg-line-strong" />
              <span className="h-2 w-2 rounded-full bg-line-strong" />
              <span className="ml-3 font-mono text-[11px] text-faint">rashmi.js</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-8 text-muted sm:p-8 sm:text-[15px] sm:leading-9">
              <code>
                <span className="text-faint">const</span> <span className="text-soft">rashmi</span> = {"{"}
                {"\n"}  role: <Str>Frontend Developer</Str>,
                {"\n"}  focus: <Str>React.js</Str>,
                {"\n"}  stack: [
                {"\n"}    <Str>HTML5</Str>, <Str>CSS3</Str>, <Str>JavaScript</Str>,
                {"\n"}    <Str>React</Str>, <Str>Tailwind CSS</Str>, <Str>Redux</Str>,
                {"\n"}  ],
                {"\n"}  location: <Str>Rajasthan, India</Str>,
                {"\n"}  lookingFor: <Str>Junior Frontend / React roles</Str>,
                {"\n"}
                {"}"};
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
