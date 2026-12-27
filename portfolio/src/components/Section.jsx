import { navLinks } from "../data/site.js";
import Reveal from "./Reveal.jsx";

const pad = (n) => String(n).padStart(2, "0");

// Wrapper used by every section: gives it an id (for navigation links), a
// numbered label, consistent spacing, and a big heading.
// "accent" is the part of the title shown in blue italics.
export default function Section({ id, title, accent, subtitle, children }) {
  const number = navLinks.findIndex((link) => link.id === id) + 1;

  return (
    <section id={id} className="scroll-mt-20 pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal className="border-t border-line pt-5">
          <p className="label flex items-center gap-3">
            <span className="h-1 w-1 rounded-full bg-accent" />
            {pad(number)} / {pad(navLinks.length)}
          </p>
          <div className="mt-8 grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.3fr_1fr]">
            <h2 className="text-4xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-6xl">
              {title} {accent && <span className="accent tracking-[-0.02em]">{accent}</span>}
            </h2>
            {subtitle && <p className="max-w-xl leading-relaxed text-muted lg:pb-1.5">{subtitle}</p>}
          </div>
        </Reveal>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
