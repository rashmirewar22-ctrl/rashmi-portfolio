// Window-style panel beside each project. Projects with a "features" list show
// their modules; the others show a large icon.
export default function ProjectPanel({ project, icon: Icon }) {
  const { features } = project;

  return (
    <div className="frame min-w-0">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="h-2 w-2 rounded-full bg-line-strong" />
        <span className="ml-3 truncate font-mono text-[11px] text-faint">{new URL(project.live).host}</span>
      </div>

      {features ? (
        <div className="p-5 sm:p-7">
          <h4 className="flex items-center gap-3 font-medium">
            <Icon size={22} strokeWidth={1.5} className="shrink-0 text-accent" />
            Modules & features I developed
          </h4>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {features.map((feature, index) => (
              <li
                key={feature}
                className="flex items-baseline gap-3 border-t border-line py-3 text-sm text-muted transition-colors duration-300 hover:text-soft"
              >
                <span className="font-mono text-[10px] text-accent" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div
          className="grid h-52 place-items-center bg-[radial-gradient(closest-side,rgb(96_165_250/0.16),transparent)] sm:h-64"
          aria-hidden="true"
        >
          <Icon
            size={68}
            strokeWidth={1}
            className="text-accent transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
          />
        </div>
      )}
    </div>
  );
}
