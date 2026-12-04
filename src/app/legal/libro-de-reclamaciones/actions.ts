"use server";

import { createHash } from "node:crypto";
import { z } from "zod";
import { Resend } from "resend";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { address, labels, provider, type Receipt } from "./sheet";

const short = z.string().trim().min(1).max(250);
const email = z.email().max(254);
const long = z.string().trim().min(1).max(4000);
const schema = z.object({
  name: short, document: short, address: short, phone: short, email,
  minor: z.enum(["Sí", "No"]),
  guardian: short.or(z.literal("")), guardianAddress: short.or(z.literal("")),
  guardianPhone: short.or(z.literal("")), guardianEmail: email.or(z.literal("")),
  item: z.enum(["Producto", "Servicio"]), description: long,
  amount: z.string().trim().max(80), kind: z.enum(["Reclamo", "Queja"]),
  detail: long, request: long, reply: z.enum(["Correo electrónico", "Carta al domicilio"]),
}).refine(v => v.minor === "No" || (v.guardian && v.guardianAddress && v.guardianEmail && v.guardianPhone));

export async function registerSheet(form: FormData, token: string): Promise<{ error: string } | { receipt: Receipt }> {
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success || !z.uuid().safeParse(token).success || form.get("confirm") !== "on") {
    return { error: "Revisa los datos de la hoja y confirma su presentación." };
  }
  const values = parsed.data;
  const key = createHash("sha256").update(JSON.stringify([token, values])).digest("hex");
  let row;
  try {
    const db = getSupabaseAdmin();
    const inserted = await db.from("complaint_sheets").insert({ submission_key: key, payload: values })
      .select("number,received_at,copy_sent_at").single();
    if (inserted.error && inserted.error.code !== "23505") throw inserted.error;
    row = inserted.data ?? (await db.from("complaint_sheets").select("number,received_at,copy_sent_at")
      .eq("submission_key", key).single()).data;
    if (!row) throw new Error("Registro no confirmado");
  } catch {
    return { error: "No pudimos confirmar el registro. Conserva esta página y vuelve a enviarlo. También puedes escribir a futiana@gmail.com." };
  }
  const code = "WEB-" + String(row.number).padStart(6, "0");
  const date = new Date(row.received_at).toLocaleString("es-PE", { timeZone: "America/Lima" });
  const text = [
    "Hoja de reclamación " + code, provider, address, "Presentada el " + date + " (hora del Perú)",
    ...Object.entries(labels).filter(([key]) => values[key as keyof typeof labels])
      .map(([key, label]) => label + ": " + values[key as keyof typeof labels]),
    "Presentación confirmada electrónicamente por el remitente.",
    "Acciones del proveedor: pendiente de atención.",
    "Plazo de respuesta: hasta 15 días hábiles improrrogables.",
  ].join("\n\n");
  let emailed = Boolean(row.copy_sent_at);
  if (!emailed) {
    try {
      const from = process.env.CONTACT_FROM_EMAIL;
      if (!from || !process.env.RESEND_API_KEY) throw new Error("Correo sin configurar");
      const result = await new Resend(process.env.RESEND_API_KEY).emails.send({
        from, to: values.email, bcc: process.env.CONTACT_TO_EMAIL,
        subject: "Futiana · Hoja de reclamación " + code, text,
      }, { idempotencyKey: "complaint-" + key });
      if (result.data && !result.error) {
        emailed = true;
        await getSupabaseAdmin().from("complaint_sheets").update({ copy_sent_at: new Date().toISOString() }).eq("submission_key", key);
      }
    } catch {
      // La hoja ya está registrada y sigue disponible para imprimir.
    }
  }
  return { receipt: { code, text, emailed } };
}
