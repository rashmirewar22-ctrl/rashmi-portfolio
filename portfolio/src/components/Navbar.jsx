import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "../data/site.js";
import useActiveSection from "../hooks/useActiveSection.js";
import Button from "./Button.jsx";

const sectionIds = navLinks.map((link) => link.id);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false); // is the mobile menu open?
  const active = useActiveSection(sectionIds);

  // Close the mobile menu when the Escape key is pressed
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const linkClass = (id) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      active === id ? "text-white" : "text-muted hover:text-white"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/75 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        {/* Logo / name */}
        <a href="#home" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-linear-to-br from-violet to-electric font-display text-sm font-bold text-white">
            RR
          </span>
          <span className="font-display text-sm font-semibold">{site.name}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className={linkClass(link.id)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href={`mailto:${site.email}`} className="!py-2">
            Email me
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-line text-soft md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu: only shown on small screens, and only when open */}
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-ink/95 px-5 pb-5 pt-3 md:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`block py-3 ${linkClass(link.id)}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href={`mailto:${site.email}`} className="mt-3 w-full">
            Email me
          </Button>
        </div>
      )}
    </header>
  );
}
