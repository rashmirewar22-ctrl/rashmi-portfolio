import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, site } from "../data/site.js";
import useActiveSection from "../hooks/useActiveSection.js";
import Button from "./Button.jsx";

const sectionIds = navLinks.map((link) => link.id);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false); // is the mobile menu open?
  const active = useActiveSection(sectionIds);
  const progressRef = useRef(null);

  // Close the mobile menu when the Escape key is pressed
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Blue line along the bottom of the bar shows how far down the page you are
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const renderLink = (link, index, className = "") => {
    const isActive = active === link.id;
    return (
      <a
        href={`#${link.id}`}
        onClick={() => setMenuOpen(false)}
        aria-current={isActive ? "location" : undefined}
        className={`flex items-baseline gap-1.5 text-[13px] transition-colors duration-300 ${
          isActive ? "text-soft" : "text-muted hover:text-soft"
        } ${className}`}
      >
        <span className={`font-mono text-[10px] ${isActive ? "text-accent" : "text-faint"}`}>0{index + 1}</span>
        <span className={`border-b pb-0.5 ${isActive ? "border-accent" : "border-transparent"}`}>{link.label}</span>
      </a>
    );
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="frame mx-auto max-w-[1160px] !bg-ink/80">
        <nav className="flex h-14 items-center justify-between pl-3 pr-2" aria-label="Main">
          {/* Logo / name */}
          <a href="#home" className="group flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <span className="grid h-8 w-8 place-items-center border border-line-strong font-mono text-[11px] font-medium transition-colors group-hover:border-accent group-hover:text-accent">
              RR
            </span>
            <span className="font-serif text-lg italic text-muted transition-colors group-hover:text-soft">
              {site.name}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-6 md:flex lg:gap-8">
            {navLinks.map((link, index) => (
              <li key={link.id}>{renderLink(link, index)}</li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button href={`mailto:${site.email}`} variant="accent" className="!px-4 !py-2 !text-[13px]">
              Email me <ArrowUpRight size={14} />
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="grid h-10 w-10 place-items-center border border-line text-soft md:hidden"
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
          <div id="mobile-menu" className="border-t border-line bg-ink/90 px-4 pb-4 pt-2 md:hidden">
            <ul className="divide-y divide-line">
              {navLinks.map((link, index) => (
                <li key={link.id}>{renderLink(link, index, "py-4 !text-base")}</li>
              ))}
            </ul>
            <Button href={`mailto:${site.email}`} variant="accent" className="mt-3 w-full">
              Email me <ArrowUpRight size={16} />
            </Button>
          </div>
        )}

        <span
          ref={progressRef}
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent"
        />
      </div>
    </header>
  );
}
