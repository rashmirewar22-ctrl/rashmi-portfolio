// One reusable button/link component, so every button on the site looks the same.
// variant="primary"   -> bright outline that fills on hover
// variant="secondary" -> quiet outline
// variant="accent"    -> gold outline
export default function Button({ href, variant = "primary", children, className = "" }) {
  const base =
    "inline-flex items-center justify-center gap-2.5 border px-6 py-3 text-sm font-medium transition-colors duration-300";

  const variants = {
    primary: "border-soft text-soft hover:bg-soft hover:text-ink",
    secondary: "border-line-strong text-muted hover:border-soft hover:text-soft",
    accent: "border-accent/60 text-accent hover:bg-accent hover:text-ink",
  };

  // Links that leave the site (http...) open in a new tab. Same-page (#...) and mailto: links don't.
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
