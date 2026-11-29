import { serviceCategories } from "@/data/services";

export default function SolutionServices() {
  return (
    <div className="mt-8 space-y-12 md:mt-12 md:space-y-16">
      {serviceCategories.map((category) => (
        <section key={category.label}>
          <h3 className="mb-4 text-2xl font-semibold tracking-tight text-[var(--color-copper)] md:text-3xl">
            {category.label}
          </h3>
          <ol
            aria-label={`Servicios de ${category.label}`}
            start={category.services[0].number}
            className="divide-y divide-white/15 border-y border-white/15"
          >
            {category.services.map((service) => (
              <li key={service.number}>
                <article className="solution-row">
                  <span aria-hidden="true" className="pt-1 text-sm tracking-[0.15em] tabular-nums text-[var(--color-copper)]">
                    {String(service.number).padStart(2, "0")}
                  </span>
                  <h4 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                    {service.title}
                  </h4>
                  <div className="col-span-full max-w-prose space-y-3 leading-relaxed text-white/70 md:col-span-1">
                    {service.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
