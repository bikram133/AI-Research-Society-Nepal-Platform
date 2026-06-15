import { features, toneStyles } from "../data/content";

const Features = () => {
  return (
    <section id="research" className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">
          What We Offer
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Everything you need to grow
        </h2>
        <span className="mx-auto mt-4 block h-1 w-12 rounded-full bg-primary" />
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, description, tone }) => (
          <article
            key={title}
            className="group rounded-2xl border border-border bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-ink/5"
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${toneStyles[tone]}`}
            >
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Features;
