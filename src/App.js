// src/App.jsx
import React from "react";

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border p-4 bg-white">
      <p className="text-xs text-neutral-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-brand">{value}</p>
    </div>
  );
}

export default function App() {
const ZAPIER_WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/12363621/umjx82t/";

const onSubmit = async (e) => {
  e.preventDefault();
  const form = new FormData(e.currentTarget);
  const payload = {
    name: form.get("name"),
    email: form.get("email"),
    company: form.get("company"),
    message: form.get("message"),
    source: "logistica-demo",
  };

  const res = await fetch("/api/lead-to-zapier", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (res.ok) {
    alert("¡Gracias! Te contactaremos en breve.");
    e.currentTarget.reset();
  } else {
    const txt = await res.text();
    console.error("Proxy error:", txt);
    alert("No se pudo enviar. Revisa la configuración.");
  }
};




  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Header */}
      <header className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-brand" />
            <span className="font-bold">Algeciras Global Logistics</span>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-brand text-white px-4 py-2 text-sm hover:bg-brand/90"
          >
            Solicitar presupuesto
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-brand text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Logística internacional desde el Puerto de Algeciras
            </h1>
            <p className="mt-4 text-white/90 text-lg">
              Transporte marítimo y terrestre para empresas nacionales e
              internacionales. Transparencia, rapidez y trazabilidad en cada envío.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                className="rounded-xl bg-white text-brand px-5 py-3 text-sm font-semibold hover:opacity-90"
              >
                Solicita presupuesto en 24h
              </a>
              <a
                href="#servicios"
                className="text-white rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold hover:bg-white/10"
              >
                Ver servicios
              </a>
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-4 text-sm text-white/90">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Cobertura ES · UK · EU
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Atención en 24h
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Seguimiento de envíos
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Informes y KPIs
              </li>
            </ul>
          </div>

          <div className="grid gap-4">
            <Stat label="Entregas a tiempo" value="98%" />
            <Stat label="Tiempo medio de respuesta" value="< 6h" />
            <Stat label="Satisfacción clientes" value="4.8/5" />
            <Stat label="Puertos operados" value="25+" />
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand">Servicios</h2>
          <p className="mt-3 text-neutral-600 max-w-2xl">
            Soluciones de transporte marítimo, terrestre y aduanas para medianas
            empresas que exportan e importan, con foco en fiabilidad y trazabilidad.
          </p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl border p-6">
              <h3 className="font-bold text-lg text-brand">Transporte marítimo</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Gestión integral de contenedores y grupajes con visibilidad de ETA/ETD.
              </p>
            </div>
            <div className="rounded-2xl border p-6">
              <h3 className="font-bold text-lg text-brand">Transporte terrestre</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Red de partners para transporte nacional e internacional puerta a puerta.
              </p>
            </div>
            <div className="rounded-2xl border p-6">
              <h3 className="font-bold text-lg text-brand">Aduanas & documentación</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Tramitación aduanera y documentación para reducir tiempos y errores.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto (formulario → CRM) */}
      <section id="contact" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-brand">
              Solicita tu presupuesto
            </h2>
            <p className="mt-3 text-neutral-600">
              Cuéntanos tu ruta, volumen y plazos. Te responderemos en menos de 24h.
            </p>
            <ul className="mt-6 space-y-2 text-neutral-700 text-sm">
              <li>• Integrado con CRM (HubSpot) para seguimiento de oportunidades.</li>
              <li>• Confirmación automática por email.</li>
              <li>• Datos protegidos y uso exclusivo para contactarte.</li>
            </ul>
          </div>

          <div className="rounded-3xl border p-6 bg-white shadow-sm">
            <form onSubmit={onSubmit} className="grid gap-4">
              <input
                name="name"
                placeholder="Nombre completo"
                required
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand/40"
              />
              <input
                type="email"
                name="email"
                placeholder="Correo electrónico"
                required
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand/40"
              />
              <input
                name="company"
                placeholder="Empresa"
                required
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand/40"
              />
              <textarea
                name="message"
                placeholder="Describe origen, destino, volumen y plazos"
                rows={4}
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-brand/40"
              />
              <button
                type="submit"
                className="rounded-xl bg-brand text-white px-5 py-3 text-sm font-semibold hover:bg-brand/90"
              >
                Enviar solicitud
              </button>
              <p className="text-xs text-neutral-500">
                Al enviar aceptas ser contactado sobre tu solicitud de transporte.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-neutral-500 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Algeciras Global Logistics</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-brand">Privacidad</a>
            <a href="#" className="hover:text-brand">Términos</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
