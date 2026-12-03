import Image from "next/image";
import ServiceList from "./ServiceList";
import { serviceCategories } from "@/data/services";

type Service = (typeof serviceCategories)[number]["services"][number];

function ServiceCard({ service }: { service: Service }) {
  const ribbonOnRight = service.number % 2 === 0;

  return (
    <article
      className="service-card relative isolate my-5 flex min-h-[27rem] overflow-hidden bg-[var(--color-ink)] sm:min-h-[30rem] lg:min-h-[max(30rem,50cqw)]"
      data-ribbon-side={ribbonOnRight ? "right" : "left"}
    >
      <Image
        src={`/images/futiana-services/${service.image}`}
        alt={service.number === 1 ? "Sitio web de un restaurante en una computadora portátil y un celular." : ""}
        fill
        sizes="(min-width: 90rem) 75rem, (min-width: 64rem) 85vw, 100vw"
        className={service.showFullImage ? "object-contain" : "service-photo object-cover"}
      />
      <div className="glass-light service-ribbon relative flex w-[55%] max-w-[18rem] flex-col justify-center gap-[40px] px-[15px] pb-[100px] text-white sm:w-2/5 lg:w-[28%]">
        <h4 className="text-xl leading-tight font-semibold tracking-tight text-balance wrap-break-word">
          {service.title}
        </h4>
        {service.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-[0.8125rem] leading-relaxed text-pretty sm:text-sm">{paragraph}</p>
        ))}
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
