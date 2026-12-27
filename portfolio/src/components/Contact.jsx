import { ArrowUpRight, Mail } from "lucide-react";
import { site } from "../data/site.js";
import Button from "./Button.jsx";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";
import { GithubIcon, LinkedinIcon } from "./Icons.jsx";

const contactLinks = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "LinkedIn", value: "rashmi-rewar", href: site.linkedin, icon: LinkedinIcon },
  { label: "GitHub", value: "rashmirewar22-ctrl", href: site.github, icon: GithubIcon },
];

export default function Contact() {
  return (
    <Section
      id="contact"
      title="Get in"
      accent="touch"
      subtitle="I'm open to Junior Frontend Developer and Junior React Developer roles. Email is the fastest way to reach me."
    >
      <Reveal>
        <div className="border-b border-line">
          {contactLinks.map(({ label, value, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-4 border-t border-line py-6 transition-[padding,background-color] duration-300 hover:bg-accent/5 hover:px-4"
            >
              <Icon size={18} className="shrink-0 text-accent" />
              <span className="font-medium">{label}</span>
              <span className="ml-auto min-w-0 truncate text-sm text-muted transition-colors group-hover:text-soft sm:text-base">
                {value}
              </span>
              <ArrowUpRight size={16} className="shrink-0 text-faint transition-colors group-hover:text-accent" />
            </a>
          ))}
        </div>

        <div className="mt-10">
          <Button href={`mailto:${site.email}`} variant="accent">
            <Mail size={16} /> Send me an email
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
