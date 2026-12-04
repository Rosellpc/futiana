import Image from "next/image";
import ComplaintForm from "./ComplaintForm";
import { address, provider } from "./sheet";

export const metadata = { title: "Libro de Reclamaciones | Futiana" };

export default function ComplaintsPage() {
  return (
    <article className="complaints-page  text-[var(--color-paper)]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-black/95 via-black/85 to-black/55" />
        <div className="mt-30">
          <h1 className="max-w-[16ch] text-4xl leading-none font-semibold tracking-tight sm:text-5xl text-[var(--color-copper)]">Libro de Reclamaciones</h1>
          <p className="mt-5 max-w-lg leading-relaxed text-white/85">Registra tu reclamo o queja y conserva tu número de hoja. Recibirás una respuesta en un máximo de 15 días hábiles improrrogables.</p>
        </div>
      <div className="my-6 border-l-2 border-[var(--color-copper-dark)] pl-4 text-sm leading-relaxed text-[var(--color-muted)] print:hidden">
        <p className="font-medium text-[var(--color-paper)]">{provider}</p>
        <p>{address}</p>
        <p className="mt-2">Presentar esta hoja es gratuito y puedes acudir a Indecopi.</p>
      </div>
      <ComplaintForm />
    </article>
  );
}
