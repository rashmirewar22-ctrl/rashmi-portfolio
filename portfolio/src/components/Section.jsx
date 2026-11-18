// Wrapper used by every section: gives it an id (for navigation links),
// consistent spacing, and a centered content width.
export default function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 max-w-xl text-muted">{subtitle}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
