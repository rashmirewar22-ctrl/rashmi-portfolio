import { ArrowDown, MapPin } from "lucide-react";
import { site } from "../data/site.js";
import Button from "./Button.jsx";
import { GithubIcon, LinkedinIcon } from "./Icons.jsx";

export default function Hero() {
  return (
    <section id="home" className="pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: text. Each piece has a small --delay so they rise in one after another. */}
        <div>
          <p
            className="rise glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-muted"
            style={{ "--delay": "0ms" }}
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Open to Junior Frontend and React roles
          </p>

          <h1
            className="rise mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ "--delay": "100ms" }}
          >
            {site.name}
          </h1>

          <p className="rise mt-4 font-display text-xl text-violet sm:text-2xl" style={{ "--delay": "200ms" }}>
            {site.title}
          </p>

          <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted" style={{ "--delay": "300ms" }}>
            I build responsive, user-friendly web applications with React.js and Tailwind CSS, and I'm looking for my
            first role as a frontend developer.
          </p>

          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ "--delay": "400ms" }}>
            <Button href="#projects">
              View my projects <ArrowDown size={16} />
            </Button>
            <Button href="#contact" variant="secondary">
              Contact me
            </Button>
          </div>

          <div className="rise mt-8 flex items-center gap-5 text-muted" style={{ "--delay": "500ms" }}>
            <span className="inline-flex items-center gap-2 text-sm">
              <MapPin size={16} /> {site.location}
            </span>
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="transition-colors hover:text-white">
              <GithubIcon />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition-colors hover:text-white">
              <LinkedinIcon />
            </a>
          </div>
        </div>

        {/* Right: a code-window card that introduces me as a JavaScript object */}
        <div className="rise" style={{ "--delay": "300ms" }}>
          <div className="glass overflow-hidden rounded-2xl shadow-2xl shadow-violet/10">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-white/20" />
              <span className="h-3 w-3 rounded-full bg-white/20" />
              <span className="h-3 w-3 rounded-full bg-white/20" />
              <span className="ml-3 text-xs text-muted">rashmi.js</span>
            </div>
            <pre className="overflow-x-auto p-5 text-[13px] leading-7 sm:text-sm">
              <code>
                <span className="text-violet">const</span> <span className="text-sky-300">rashmi</span> = {"{"}
                {"\n"}  role: <span className="text-emerald-300">"Frontend Developer"</span>,
                {"\n"}  focus: <span className="text-emerald-300">"React.js"</span>,
                {"\n"}  stack: [
                {"\n"}    <span className="text-emerald-300">"HTML5"</span>, <span className="text-emerald-300">"CSS3"</span>,{" "}
                <span className="text-emerald-300">"JavaScript"</span>,
                {"\n"}    <span className="text-emerald-300">"React"</span>, <span className="text-emerald-300">"Tailwind CSS"</span>,{" "}
                <span className="text-emerald-300">"Redux"</span>,
                {"\n"}  ],
                {"\n"}  location: <span className="text-emerald-300">"Rajasthan, India"</span>,
                {"\n"}  lookingFor: <span className="text-emerald-300">"Junior Frontend / React roles"</span>,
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
