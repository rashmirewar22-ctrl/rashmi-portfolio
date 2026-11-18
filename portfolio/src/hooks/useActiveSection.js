import { useEffect, useState } from "react";

// A "hook" is a reusable piece of logic. This one tells us which section
// is currently on screen so the navbar can highlight the matching link.
export default function useActiveSection(ids) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      // Count a section as "active" when it crosses the middle of the screen
      { rootMargin: "-40% 0px -55% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect(); // clean up when the component goes away
  }, [ids]);

  return active;
}
