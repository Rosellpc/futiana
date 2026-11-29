import HeroBackground from "@/components/HeroBackground";
import Navbar from "@/components/Navbar";
import BrandVideo from "@/components/BrandVideo";
import Reveal from "@/components/Reveal";
import SolutionServices from "@/components/SolutionServices";
import HowWeWork from "@/components/HowWeWork";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Navbar />
      <main className="site-shell text-white">
      <section id="inicio" className="hero-section relative isolate flex min-h-svh flex-col">
        <HeroBackground />

        <div
          id="contenido"
          className="hero-content mx-auto my-auto grid w-[calc(100%-2rem)] max-w-3xl gap-4 sm:w-[calc(100%-4rem)] lg:max-w-[90rem]"
        >

          <div className="hero-panel glass grid w-full grid-cols-1 rounded-[2rem] p-3 max-lg:gap-y-4 sm:p-6 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:gap-x-8 lg:p-8">
            <BrandVideo />

            <a href="#contacto" className="hero-meeting glass-button button-primary justify-self-center self-center lg:col-start-2 lg:row-start-3 lg:mt-4">
              Agendar una reunión
            </a>

            <p className="hero-label hero-caption w-full rounded-full text-center uppercase lg:col-start-2 lg:row-start-1">
              Diseño <span>·</span> Desarrollo <span>·</span> Automatización
            </p>

            <Reveal className="hero-card glass min-w-0 lg:col-start-1 lg:row-start-2">
              <h1
                className="hero-title max-w-2xl text-5xl font-semibold leading-[1.02]
                          tracking-tight sm:text-6xl xl:text-7xl"
              >
                El futuro empieza con Software en el núcleo de tu empresa.
              </h1>

              <p className="hero-copy mt-7 max-w-xl text-lg leading-relaxed">
                Diseñamos software, experiencias y automatizaciones con modelos de LLMs
                que conectan tu operación y cuidan cada momento del servicio.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="soluciones"
        aria-labelledby="solutions-title"
        className="solutions-section mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24 lg:py-32"
      >
        <p className="section-label">Lo que hacemos</p>

        <h2
          id="solutions-title"
          className="section-title mt-4 text-4xl font-semibold tracking-tight md:text-5xl"
        >
          Cada detalle, conectado.
        </h2>

        <SolutionServices />
      </section>

      <HowWeWork />

      <About />

      <Contact />
      </main>
      <Footer />
    </>

  );
}
