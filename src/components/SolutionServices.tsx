import Image from "next/image";
import ServiceList from "./ServiceList";
import { serviceCategories } from "@/data/services";

type Service = (typeof serviceCategories)[number]["services"][number];

function ServiceCard({ service }: { service: Service }) {
  const ribbonOnRight = service.number % 2 === 1;

  return (
    <article className="my-5 lg:my-30">
      <h4
        className={`mb-[50px] mt-[50px] text-[1.375rem] leading-tight font-semibold tracking-tight text-balance wrap-break-word text-[var(--color-mute)] lg:text-2xl ${ribbonOnRight ? "sm:text-right" : "text-left"}`}
      >
        {service.title}
      </h4>
      <div
        className="service-card relative isolate overflow-hidden rounded-xl bg-[var(--color-ink)] sm:flex sm:min-h-[30rem] lg:min-h-[max(30rem,50cqw)]"
        data-ribbon-side={ribbonOnRight ? "right" : "left"}
      >
        <div className="relative aspect-[4/3] w-full sm:absolute sm:inset-0 sm:aspect-auto">
          <Image
            src={`/images/futiana-services/${service.image}`}
            alt={service.number === 1 ? "Sitio web de un restaurante en una computadora portátil y un celular." : ""}
            fill
            sizes="(min-width: 90rem) 75rem, (min-width: 64rem) 85vw, (min-width: 48rem) calc(100vw - 5rem), calc(100vw - 3rem)"
            className={service.showFullImage ? "object-contain" : "object-cover"}
          />
        </div>
        <div className="glass-light service-ribbon relative flex flex-col justify-center text-[var(--color-muted)] max-sm:mx-3 max-sm:-mt-[54px] max-sm:gap-3 max-sm:rounded-xl max-sm:p-4 sm:w-2/5 sm:max-w-[18rem] sm:gap-[40px] sm:px-[15px] sm:pb-[100px] lg:w-[28%]">
          {service.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-relaxed text-pretty">{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function SolutionServices() {
  return (
    <ServiceList>
      {serviceCategories.map((category) => (
        <section key={category.label}>
          <h3 className="mb-4 text-2xl font-semibold tracking-tight text-[var(--color-copper)] md:text-3xl">
            {category.label}
          </h3>
          <ol
            aria-label={`Servicios de ${category.label}`}
            start={category.services[0].number}
            className="@container divide-y divide-white/15 border-y border-white/15"
          >
            {category.services.map((service) => (
              <li key={service.number}>
                <ServiceCard service={service} />
              </li>
            ))}
          </ol>
        </section>
      ))}
    </ServiceList>
  );
}
