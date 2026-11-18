import { GraduationCap } from "lucide-react";
import Section from "./Section.jsx";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="glass flex max-w-2xl items-start gap-5 rounded-2xl p-6 sm:p-8">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-electric/15 text-electric">
          <GraduationCap size={24} />
        </span>
        <div>
          <h3 className="font-display text-xl font-semibold">Bachelor of Arts</h3>
          <p className="mt-1 text-muted">MDSU, Ajmer</p>
          <p className="mt-1 text-sm text-muted">2023 – 2026</p>
        </div>
      </div>
    </Section>
  );
}
