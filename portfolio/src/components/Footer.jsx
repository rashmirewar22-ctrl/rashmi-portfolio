import { site } from "../data/site.js";
import { GithubIcon, LinkedinIcon } from "./Icons.jsx";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line py-8 sm:mt-32">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. Built with React, Tailwind CSS and Vite.
        </p>
        <div className="flex items-center gap-5 text-muted">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="transition-colors hover:text-accent">
            <GithubIcon />
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition-colors hover:text-accent">
            <LinkedinIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
