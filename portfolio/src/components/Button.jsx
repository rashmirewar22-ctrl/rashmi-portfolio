// One reusable button/link component, so every button on the site looks the same.
// variant="primary"   -> purple-to-blue gradient
// variant="secondary" -> subtle glass button
export default function Button({ href, variant = "primary", children, className = "" }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200";

  const variants = {
    primary: "bg-linear-to-r from-violet to-electric text-white hover:brightness-110 hover:-translate-y-0.5",
    secondary: "glass text-soft hover:border-violet/60 hover:bg-white/10 hover:-translate-y-0.5",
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
