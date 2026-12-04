import Link from "next/link";

export default function LegalPage() {
  return (
    <>
      <h1 className="my-8 text-4xl font-semibold">Información legal</h1>
      <nav aria-label="Documentos legales" className="grid gap-4 underline underline-offset-4">
        <Link id="terminos" href="/legal/terminos-y-condiciones">Términos y condiciones</Link>
        <Link id="privacidad" href="/legal/aviso-de-privacidad">Aviso de privacidad</Link>
        <Link href="/legal/libro-de-reclamaciones">Libro de Reclamaciones</Link>
      </nav>
    </>
  );
}
