"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { registerSheet } from "./actions";
import { labels, type Receipt } from "./sheet";

const control = "contact-input mt-2";
const button = "glass-button button-primary disabled:opacity-60";
type FieldName = keyof typeof labels;

function Field({ name, options, multiline = false }: { name: FieldName; options?: string[]; multiline?: boolean }) {
  const type = /email/i.test(name) ? "email" : /phone/i.test(name) ? "tel" : "text";
  return <label className="block text-sm">{labels[name]}
    {options ? <select className={control} name={name} required defaultValue="">
      <option value="" disabled>Selecciona una opción</option>
      {options.map(value => <option key={value}>{value}</option>)}
    </select> : multiline ? <textarea className={control} name={name} required maxLength={4000} rows={3} />
    : <input className={control} name={name} type={type} required={name !== "amount"} maxLength={name === "amount" ? 80 : type === "email" ? 254 : 250} />}
  </label>;
}

export default function ComplaintForm() {
  const [minor, setMinor] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<Receipt>();
  const token = useRef("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    data.set("minor", minor ? "Sí" : "No");
    if (!minor) for (const name of ["guardian", "guardianAddress", "guardianPhone", "guardianEmail"]) data.set(name, "");
    setBusy(true);
    setError("");
    try {
      token.current ||= crypto.randomUUID();
      const result = await registerSheet(data, token.current);
      if ("receipt" in result) setReceipt(result.receipt);
      else setError(result.error);
    } catch {
      setError("No pudimos confirmar la recepción. Vuelve a enviar la hoja desde esta página.");
    } finally {
      setBusy(false);
    }
  }
  if (receipt) return <section className="complaint-receipt glass mt-8 rounded-2xl p-5 sm:p-8" aria-label="Constancia de registro">
    <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-copper)]" role="status">Hoja registrada · {receipt.code}</h2>
    <p className="my-4">{receipt.emailed ? "La copia fue remitida al servicio de correo para su envío." : "El envío de la copia por correo está pendiente. Guarda tu constancia aquí."}</p>
    <button className={button + " print:hidden"} onClick={() => window.print()}>Imprimir o guardar en PDF</button>
    <p className="mt-6 whitespace-pre-wrap break-words border-t border-white/20 pt-5 text-sm leading-relaxed">{receipt.text}</p>
  </section>;
  return <form onSubmit={submit} className="grid gap-6">
    <fieldset className="glass min-w-0 rounded-2xl p-5 sm:p-7"><legend className="px-2 text-xl font-semibold tracking-tight text-[var(--color-copper)]">Datos del consumidor</legend>
      <div className="grid gap-5 sm:grid-cols-2">
      <Field name="name" /><Field name="document" /><Field name="address" /><Field name="phone" /><Field name="email" />
      <Field name="reply" options={["Correo electrónico", "Carta al domicilio"]} />
      <label className="flex items-center gap-3 text-sm sm:col-span-2"><input className="size-4 shrink-0 accent-[var(--color-copper)]" type="checkbox" checked={minor} onChange={e => setMinor(e.target.checked)} /> El consumidor es menor de edad</label>
      {minor && <div className="grid gap-4 sm:col-span-2 sm:grid-cols-2"><Field name="guardian" /><Field name="guardianAddress" /><Field name="guardianPhone" /><Field name="guardianEmail" /></div>}
      </div>
    </fieldset>
    <fieldset className="glass min-w-0 rounded-2xl p-5 sm:p-7"><legend className="px-2 text-xl font-semibold tracking-tight text-[var(--color-copper)]">Producto o servicio</legend>
      <div className="grid gap-5">
      <Field name="item" options={["Producto", "Servicio"]} /><Field name="description" multiline /><Field name="amount" />
      </div>
    </fieldset>
    <fieldset className="glass min-w-0 rounded-2xl p-5 sm:p-7"><legend className="px-2 text-xl font-semibold tracking-tight text-[var(--color-copper)]">Detalle y pedido</legend>
      <div className="grid gap-5">
      <p>Elige reclamo si tu disconformidad se refiere al producto o servicio. Elige queja si se refiere a la atención recibida.</p>
      <Field name="kind" options={["Reclamo", "Queja"]} /><Field name="detail" multiline /><Field name="request" multiline />
      </div>
    </fieldset>
    <p className="text-sm leading-relaxed text-[var(--color-muted)]">Usaremos estos datos para registrar y atender tu hoja. Consulta el <Link className="text-[var(--color-copper)] underline underline-offset-4" href="/legal/aviso-de-privacidad" target="_blank">Aviso de Privacidad</Link>.</p>
    <label className="flex items-center gap-3 text-sm"><input className="size-4 shrink-0 accent-[var(--color-copper)]" name="confirm" type="checkbox" required /> Confirmo los datos y presento esta hoja de reclamación.</label>
    {error && <p className="rounded-xl border border-red-300/40 bg-red-950/30 p-4 text-red-100" role="alert">{error}</p>}
    <button disabled={busy} className={button + " justify-self-start"}>{busy ? "Registrando…" : "Registrar hoja"}</button>
  </form>;
}
