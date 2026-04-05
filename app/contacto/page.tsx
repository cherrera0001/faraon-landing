import type { Metadata } from "next"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Contacto y Ubicacion - Faraon Chillan",
  description:
    "Visitanos en Chillan o pidenos por WhatsApp. Horarios, ubicacion, delivery por Uber Eats y Rappi. Shawarma egipcio autentico.",
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Faraon",
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: "+56900000000",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.region,
    addressCountry: "CL",
  },
  servesCuisine: ["Egyptian", "Arabic", "Middle Eastern"],
  priceRange: "$$",
}

export default function ContactoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-[#2D2D2D] py-20 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-white md:text-5xl">
            Visitanos o pidenos por WhatsApp
          </h1>
          <p className="mt-4 text-lg text-[#C8A85C]">
            Estamos en Chillan, Region de Nuble
          </p>
        </div>
      </section>

      {/* Grid: Info + Mapa */}
      <section className="bg-[#FAF8F5] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Columna izquierda: Info */}
            <div className="space-y-8">
              {/* Horarios */}
              <div className="rounded-2xl border border-[#C8A85C]/20 bg-white p-8">
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A1A]">
                  Horarios
                </h2>
                <div className="mt-4 space-y-3">
                  {siteConfig.schedule.map((item) => (
                    <div
                      key={item.days}
                      className="flex justify-between border-b border-[#C8A85C]/10 pb-3 last:border-0"
                    >
                      <span className="font-medium text-[#1A1A1A]">
                        {item.days}
                      </span>
                      <span className="text-[#2D2D2D]/70">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ubicacion */}
              <div className="rounded-2xl border border-[#C8A85C]/20 bg-white p-8">
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A1A]">
                  Ubicacion
                </h2>
                <p className="mt-4 text-[#2D2D2D]/70">
                  {siteConfig.address.street}, {siteConfig.address.city},{" "}
                  {siteConfig.address.region}
                </p>
              </div>

              {/* Delivery */}
              <div className="rounded-2xl border border-[#C8A85C]/20 bg-white p-8">
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A1A]">
                  Delivery
                </h2>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(siteConfig.whatsapp.message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={siteConfig.delivery.uberEats}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[#1A1A1A] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
                  >
                    Uber Eats
                  </a>
                  <a
                    href={siteConfig.delivery.rappi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[#FF441F] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
                  >
                    Rappi
                  </a>
                </div>
              </div>
            </div>

            {/* Columna derecha: Mapa + Formulario */}
            <div className="space-y-8">
              {/* Mapa placeholder */}
              <div className="flex aspect-video items-center justify-center rounded-2xl bg-[#2D2D2D]/5 text-[#2D2D2D]/30">
                <div className="text-center">
                  <p className="text-lg font-medium">Google Maps</p>
                  <p className="mt-1 text-sm">
                    Placeholder - agregar iframe con ubicacion real
                  </p>
                </div>
              </div>

              {/* Formulario WhatsApp */}
              <div className="rounded-2xl border border-[#C8A85C]/20 bg-white p-8">
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A1A]">
                  Enviar mensaje
                </h2>
                <p className="mt-2 text-sm text-[#2D2D2D]/60">
                  Se abrira WhatsApp con tu mensaje
                </p>
                <form
                  action={`https://wa.me/${siteConfig.whatsapp.number}`}
                  method="get"
                  target="_blank"
                  className="mt-6 space-y-4"
                  onSubmit={undefined}
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#1A1A1A]"
                    >
                      Nombre
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="contact-name"
                      placeholder="Tu nombre"
                      className="mt-1 w-full rounded-lg border border-[#C8A85C]/20 bg-[#FAF8F5] px-4 py-3 text-sm text-[#1A1A1A] outline-none focus:border-[#C8A85C] focus:ring-1 focus:ring-[#C8A85C]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#1A1A1A]"
                    >
                      Mensaje
                    </label>
                    <textarea
                      id="contact-message"
                      name="text"
                      rows={4}
                      placeholder="Escribe tu mensaje..."
                      defaultValue={siteConfig.whatsapp.message}
                      className="mt-1 w-full resize-none rounded-lg border border-[#C8A85C]/20 bg-[#FAF8F5] px-4 py-3 text-sm text-[#1A1A1A] outline-none focus:border-[#C8A85C] focus:ring-1 focus:ring-[#C8A85C]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#C8A85C] px-6 py-3 font-semibold text-white transition-transform hover:scale-105"
                  >
                    Enviar por WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
