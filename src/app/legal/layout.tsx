import Link from "next/link";
import Footer from "@/components/Footer";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="min-h-screen bg-neutral-950 px-6 py-16 text-white md:px-10">
        <div className="mx-auto max-w-3xl">
          <Link href="/" className="text-sm underline underline-offset-4">Volver a Futiana</Link>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
