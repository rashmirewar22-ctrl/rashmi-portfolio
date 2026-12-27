import { GraduationCap } from "lucide-react";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

export default function Education() {
  return (
    <Section id="education" accent="Education">
      <Reveal className="grid items-center gap-x-16 gap-y-3 border-y border-line py-9 sm:grid-cols-[1fr_auto] lg:grid-cols-[1fr_1fr_auto]">
        <h3 className="flex items-center gap-4 text-2xl font-medium tracking-tight">
          <GraduationCap size={24} strokeWidth={1.5} className="shrink-0 text-accent" />
          Bachelor of Arts
        </h3>
        <p className="text-muted sm:order-last sm:col-span-2 lg:order-none lg:col-span-1">MDSU, Ajmer</p>
        <p className="font-mono text-sm text-accent">2023 – 2026</p>
      </Reveal>
    </Section>
  );
}
