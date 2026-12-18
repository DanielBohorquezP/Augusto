import { NextRequest, NextResponse } from "next/server";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";
import { isFreeEmailDomain, isValidEmailFormat } from "@/lib/email-domains";

const RATE_LIMIT = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

interface GuidePayload {
  name?: string;
  role?: string;
  email?: string;
  company?: string;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(`guide:${ip}`, RATE_LIMIT, RATE_LIMIT_WINDOW_MS)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: GuidePayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const role = body.role?.trim() ?? "";
  const email = body.email?.trim().toLowerCase() ?? "";
  const company = body.company?.trim() ?? "";

  if (!name || !role || !email || !company) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if ([name, role, email, company].some((v) => v.length > 200)) {
    return NextResponse.json({ error: "Field too long" }, { status: 400 });
  }
  if (!isValidEmailFormat(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  if (isFreeEmailDomain(email)) {
    return NextResponse.json({ error: "Corporate email required" }, { status: 400 });
  }

  // El correo a proyectos@augustoruiz.org lo envía el navegador por Web3Forms
  // (su plan gratuito bloquea server-to-server, ver docs/INTEGRACIONES.md).
  // Aquí solo se valida y se guarda el respaldo en la misma hoja de Sheets del
  // formulario de contacto, reutilizando sus columnas: el cargo va en "mensaje".
  const sheetsWebhookUrl = process.env.GOOGLE_SHEETS_CONTACT_WEBHOOK_URL;
  if (sheetsWebhookUrl) {
    try {
      const sheetsRes = await fetch(sheetsWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: name,
          email,
          empresa: company,
          servicio: "Descarga guía PRIME-10",
          mensaje: `Cargo: ${role}`,
          newsletter: "No",
          fecha: new Date().toISOString(),
        }),
        redirect: "follow",
        signal: AbortSignal.timeout(8000),
      });
      if (!sheetsRes.ok) {
        console.error("Google Sheets guide webhook error:", sheetsRes.status);
      }
    } catch (err) {
      console.error("Google Sheets guide webhook error:", err);
    }
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
