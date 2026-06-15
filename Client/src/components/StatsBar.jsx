import { stats, toneStyles } from "../data/content";

const StatsBar = () => {
  return (
    <section className="mx-auto -mt-4 max-w-7xl px-6">
      <div className="grid grid-cols-2 gap-y-8 rounded-2xl border border-border bg-white p-8 shadow-xl shadow-ink/5 lg:grid-cols-4 lg:divide-x lg:divide-border">
        {stats.map(({ icon: Icon, value, label, tone }) => (
          <div
            key={label}
            className="flex items-center gap-4 px-2 lg:justify-center"
          >
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${toneStyles[tone]}`}
            >
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <p className="text-2xl font-extrabold tracking-tight text-ink">
                {value}
              </p>
              <p className="text-sm text-muted">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsBar;
