"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  CORPORATE_EMAIL_ERROR,
  isFreeEmailDomain,
  isValidEmailFormat,
} from "@/lib/email-domains";

const GUIDE_URL = "/descargas/guia-15-habilidades-prime-10.pdf";

type State = "idle" | "loading" | "success" | "error" | "rate-limited";

const inputBase =
  "w-full px-4 py-3 rounded-lg border text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors";

function startDownload() {
  const a = document.createElement("a");
  a.href = GUIDE_URL;
  a.download = "";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export default function GuideDownloadButton() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<State>("idle");
  const [form, setForm] = useState({ name: "", role: "", email: "", company: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    firstFieldRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.gd_name = "Tu nombre es requerido";
    if (!form.role.trim()) errs.gd_role = "Tu cargo es requerido";
    if (!form.email.trim()) errs.gd_email = "Tu correo es requerido";
    else if (!isValidEmailFormat(form.email)) errs.gd_email = "Correo no válido";
    else if (isFreeEmailDomain(form.email)) errs.gd_email = CORPORATE_EMAIL_ERROR;
    if (!form.company.trim()) errs.gd_company = "Tu empresa es requerida";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setErrors({});

    // Honeypot: un humano no ve este campo. Si viene lleno, es un bot.
    if (form.website) {
      setState("success");
      return;
    }

    setState("loading");
    try {
      const res = await fetch("/api/guide-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          role: form.role,
          email: form.email,
          company: form.company,
        }),
      });
      if (res.status === 429) {
        setState("rate-limited");
        return;
      }
      if (res.status === 400) {
        const data = await res.json().catch(() => ({}));
        if (data?.error === "Corporate email required") {
          setErrors({ gd_email: CORPORATE_EMAIL_ERROR });
          setState("idle");
          return;
        }
        setState("error");
        return;
      }
      if (!res.ok) {
        setState("error");
        return;
      }

      // El correo a proyectos@augustoruiz.org se envía desde el navegador:
      // el plan gratuito de Web3Forms bloquea peticiones server-to-server.
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) {
        console.error("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY not configured");
        setState("error");
        return;
      }
      const emailRes = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Descarga Guía PRIME-10] ${form.name} — ${form.company}`,
          from_name: form.name,
          replyto: form.email,
          Nombre: form.name,
          Cargo: form.role,
          "Correo corporativo": form.email,
          Empresa: form.company,
          Origen: "Descarga de la guía 15 habilidades PRIME-10",
        }),
      });
      const emailData = await emailRes.json();
      if (!emailRes.ok || !emailData.success) {
        console.error("Web3Forms error:", emailData);
        setState("error");
        return;
      }

      setState("success");
      trackEvent("guide_download", { guia: "prime-10-15-habilidades" });
      startDownload();
    } catch {
      setState("error");
    }
  };

  const field = (
    id: string,
    label: string,
    key: "name" | "role" | "email" | "company",
    props: { type?: string; autoComplete: string; placeholder: string },
    ref?: React.Ref<HTMLInputElement>,
  ) => (
    <div>
      <label htmlFor={id} className="block font-heading font-medium text-sm text-foreground mb-1.5">
        {label} <span className="text-accent" aria-hidden="true">*</span>
      </label>
      <input
        id={id}
        ref={ref}
        type={props.type ?? "text"}
        autoComplete={props.autoComplete}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        aria-required="true"
        aria-invalid={!!errors[id]}
        aria-describedby={errors[id] ? `${id}-error` : undefined}
        className={`${inputBase} ${errors[id] ? "border-accent focus:ring-accent" : "border-border"}`}
        placeholder={props.placeholder}
      />
      {errors[id] && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-accent">
          {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2.5 bg-white hover:bg-[#F5F7FB] text-primary font-heading font-semibold text-[15px] px-7 py-4 rounded-[10px] transition-colors"
      >
        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4" />
        </svg>
        Descargar la guía gratis (PDF)
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/70 px-4 py-6 overflow-y-auto"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gd-title"
            className="relative w-full max-w-[480px] bg-white rounded-2xl p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Cerrar"
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full text-muted-foreground hover:bg-muted transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            {state === "success" ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 id="gd-title" className="font-heading font-bold text-xl text-foreground mb-2">
                  ¡Listo! Tu descarga comenzó
                </h2>
                <p className="text-sm text-muted-foreground mb-5">
                  Si no se inició automáticamente, puedes descargarla aquí:
                </p>
                <a
                  href={GUIDE_URL}
                  download
                  className="btn-primary inline-flex justify-center py-3 px-6"
                >
                  Descargar la guía (PDF)
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4" aria-labelledby="gd-title">
                <div className="pr-8">
                  <h2 id="gd-title" className="font-heading font-bold text-xl text-foreground mb-1.5">
                    Descarga la guía PRIME-10
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Déjanos tus datos y la descarga comienza al instante.
                  </p>
                </div>

                {state === "error" && (
                  <div role="alert" className="bg-accent/10 border border-accent/30 text-accent text-sm p-3 rounded-lg">
                    Hubo un error al enviar tus datos. Intenta de nuevo o escríbenos a proyectos@augustoruiz.org.
                  </div>
                )}
                {state === "rate-limited" && (
                  <div role="alert" className="bg-accent/10 border border-accent/30 text-accent text-sm p-3 rounded-lg">
                    Has enviado varias solicitudes en poco tiempo. Espera unos minutos e intenta de nuevo.
                  </div>
                )}

                {field("gd_name", "Nombre completo", "name", { autoComplete: "name", placeholder: "Tu nombre" }, firstFieldRef)}
                {field("gd_role", "Cargo", "role", { autoComplete: "organization-title", placeholder: "Ej. Directora de Innovación" })}
                {field("gd_email", "Correo corporativo", "email", { type: "email", autoComplete: "email", placeholder: "tu@empresa.com" })}
                {field("gd_company", "Empresa", "company", { autoComplete: "organization", placeholder: "Nombre de tu empresa" })}

                {/* Honeypot anti-bot: oculto para personas */}
                <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                  <label htmlFor="gd_website">Sitio web</label>
                  <input
                    id="gd_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="btn-primary w-full justify-center py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {state === "loading" ? "Enviando..." : "Descargar la guía"}
                </button>

                <p className="text-xs text-muted-foreground text-center">
                  Al enviar este formulario aceptas nuestra{" "}
                  <a href="/politica-privacidad" className="text-primary hover:underline">
                    política de privacidad
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
