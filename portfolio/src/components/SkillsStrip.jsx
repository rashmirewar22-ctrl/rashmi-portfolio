import { skillGroups } from "../data/skills.js";

const names = skillGroups.flatMap((group) => group.skills.map((skill) => skill.name));

// Slow moving strip of skill names under the hero. It's decorative (the real
// list is in the Skills section), so screen readers skip it.
export default function SkillsStrip() {
  return (
    <div aria-hidden="true" className="marquee-mask overflow-hidden border-y border-line py-5">
      <div className="marquee flex w-max">
        {/* Four copies so the strip is wider than any screen; it loops at the halfway point */}
        {[0, 1, 2, 3].map((copy) =>
          names.map((name) => (
            <span key={`${copy}-${name}`} className="label whitespace-nowrap px-7">
              {name}
            </span>
          ))
        )}
      </div>
    </div>
  );
}
