import { Mail } from "lucide-react";
import { site } from "../data/site.js";
import Button from "./Button.jsx";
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
      title="Get in touch"
      subtitle="I'm open to Junior Frontend Developer and Junior React Developer roles. Email is the fastest way to reach me."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {contactLinks.map(({ label, value, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="glass flex items-center gap-4 rounded-xl p-5 transition duration-200 hover:-translate-y-1 hover:border-violet/50"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-violet/15 text-violet">
              <Icon size={20} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted">{label}</span>
              <span className="block truncate text-soft">{value}</span>
            </span>
          </a>
        ))}
      </div>

      <div className="mt-8">
        <Button href={`mailto:${site.email}`}>
          <Mail size={16} /> Send me an email
        </Button>
      </div>
    </Section>
  );
}
