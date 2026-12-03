import Image from "next/image";
import Reveal from "@/components/Reveal";

const principles = [
  {
    number: "01",
    title: "Pensamos desde el servicio",
    description:
      "Partimos de lo que ocurre en cocina, sala y administración para diseñar herramientas que tengan sentido en el día a día.",
  },
  {
    number: "02",
    title: "Trabajamos con claridad",
    description:
      "Explicamos las decisiones, definimos prioridades y compartimos los avances para que sepas qué estamos construyendo y por qué.",
  },
  {
    number: "03",
    title: "Innovamos con propósito",
    description:
      "Elegimos cada tecnología por su utilidad: simplificar una tarea, conectar información o mejorar una experiencia.",
  },
];

export default function About() {
    return (
        <section
            id="nosotros"
            aria-labelledby="about-title"
            className="about-section border-t border-white/10"
        >
            <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24 lg:py-32">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                    <Reveal className="min-w-0">
                        <p className="section-label">Nosotros · Futiana</p>

                        <h2
                            id="about-title"
                            className="section-title mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-5xl"
                        >
                            Tecnología en el ADN
                            <span className="block text-white/60">
                                de tu empresa.
                            </span>
                        </h2>

                        <div className="mt-7 space-y-5 text-base leading-relaxed text-white/75 md:text-lg">
                            <p>
                                Futiana nace de conectar dos mundos: el desarrollo de software y la operación gastronómica. Entendemos tu negocio desde el plato, y usamos esa perspectiva para crear herramientas y experiencias que respondan a sus necesidades
                            </p>

                            <p>
                                Nuestra especialidad es el desarrollo de software para negocios de alimentos y bebidas. La complementamos con estrategia de marca y diseño de producto gastronómico para que la tecnología tenga sentido dentro de tu operación.
                            </p>

                            <p>
                                Nuestro propósito es convertir el producto y servicio en información útil y de fácil acceso para el consumidor en el saturado mercado.
                            </p>

                        </div>

                    </Reveal>

                    <Reveal delay={0.1} className="min-w-0">
                        <figure>
                            <div className="relative isolate aspect-[4/5] overflow-hidden rounded-3xl border border-white/15">
                                <Image
                                    src="/images/futiana-inovation.jpeg"
                                    alt="Interior de una oficina de inspiración con mesas de madera y divisiones de cristal."
                                    fill
                                    sizes="(min-width: 1280px) 560px, (min-width: 1024px) 50vw, 100vw"
                                    className="object-cover"
                                />

                                <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                                />

                                <div className="absolute inset-x-5 bottom-5 md:inset-x-7 md:bottom-7">
                                    <div className="glass about-photo-card rounded-2xl p-5 md:p-6">
                                        <p className="text-xs uppercase tracking-[0.2em] text-white/70">Nuestra perspectiva</p>

                                        <p className="text-xs mt-3 text-white/70">Criterio de innovación. Empujando fronteras de mercado</p>
                                       
                                    </div>
                                </div>
                            
                            </div>

                            <figcaption className="mt-3 px-1 text-xs leading-relaxed text-white/50">
                                Imagen conceptual de la identidad de Futiana.
                            </figcaption>
                        </figure>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
