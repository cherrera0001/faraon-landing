import type { Metadata } from "next"
import { cafeProducts, cafeProcess } from "@/data/cafe"
import { formatPrice } from "@/data/menu"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Cafe con Cardamomo Faraon - El Primer Cafe Arabe Artesanal de Nuble",
  description:
    "Cafe arabica tostado en Chillan con cardamomo egipcio. Disponible en el local y en bolsas para llevar. El primer cafe arabe artesanal de la Region de Nuble.",
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Cafe con Cardamomo Faraon",
  description:
    "Cafe arabica tostado en Chillan con cardamomo egipcio. Granos seleccionados, tueste medio, molido al momento.",
  brand: { "@type": "Brand", name: "Faraon" },
  offers: {
    "@type": "Offer",
    priceCurrency: "CLP",
    price: "5990",
    availability: "https://schema.org/InStock",
  },
}

export default function CafePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-[#2D2D2D] py-24 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-white md:text-5xl">
            Cafe con cardamomo, tostado en Chillan
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/80">
            No es cafe instantaneo con saborizante. Es cafe arabica de
            especialidad, tostado en lotes pequenos y mezclado con cardamomo
            egipcio durante el tueste. El resultado es un aroma que no vas a
            encontrar en ningun otro lugar de Nuble.
          </p>
        </div>
      </section>

      {/* Dos opciones: Local / Para tu casa */}
      <section className="bg-[#FAF8F5] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-2">
            {/* En el local */}
            <div className="rounded-2xl border border-[#C8A85C]/20 bg-white p-8">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A1A]">
                En el local
              </h2>
              <p className="mt-2 text-sm text-[#2D2D2D]/60">
                Preparado al momento, como en El Cairo
              </p>
              <div className="mt-6 space-y-4">
                {cafeProducts.local.map((product) => (
                  <div
                    key={product.name}
                    className="flex items-start justify-between gap-4 border-b border-[#C8A85C]/10 pb-4 last:border-0"
                  >
                    <div>
                      <h3 className="font-semibold text-[#1A1A1A]">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#2D2D2D]/60">
                        {product.description}
                      </p>
                    </div>
                    <span className="shrink-0 font-semibold text-[#C8A85C]">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Para tu casa */}
            <div className="rounded-2xl border border-[#C8A85C]/20 bg-white p-8">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1A1A1A]">
                Para tu casa
              </h2>
              <p className="mt-2 text-sm text-[#2D2D2D]/60">
                Bolsas de cafe tostado y molido al momento del pedido
              </p>
              <div className="mt-6 space-y-4">
                {cafeProducts.retail.map((product) => (
                  <div
                    key={product.name}
                    className="relative flex items-start justify-between gap-4 border-b border-[#C8A85C]/10 pb-4 last:border-0"
                  >
                    <div>
                      <h3 className="font-semibold text-[#1A1A1A]">
                        {product.name}
                        {product.badge && (
                          <span className="ml-2 inline-block rounded-full bg-[#2A9D8F] px-2 py-0.5 text-xs text-white">
                            {product.badge}
                          </span>
                        )}
                      </h3>
                      <p className="mt-1 text-sm text-[#2D2D2D]/60">
                        {product.description}
                      </p>
                    </div>
                    <span className="shrink-0 font-semibold text-[#C8A85C]">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-center font-[family-name:var(--font-heading)] text-3xl font-bold text-[#1A1A1A]">
            Nuestro proceso
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {cafeProcess.map((step) => (
              <div key={step.step} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C8A85C] text-xl font-bold text-white">
                  {step.step}
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-[#1A1A1A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2D2D2D]/70">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dato cultural */}
      <section className="bg-[#FAF8F5] py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="font-[family-name:var(--font-heading)] text-2xl italic leading-relaxed text-[#2D2D2D]">
            &ldquo;En Egipto, el cafe con cardamomo no es una bebida. Es un
            gesto de hospitalidad. Servirlo es decir: eres bienvenido en mi
            casa.&rdquo;
          </p>
        </div>
      </section>

      {/* CTA Retail */}
      <section className="bg-[#2D2D2D] py-16 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white">
            Llevate una bolsa a tu casa
          </h2>
          <p className="mt-4 text-white/70">
            Pide por WhatsApp y te lo preparamos al momento. Retiro en local o
            delivery en Chillan.
          </p>
          <a
            href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent("Hola! Quiero comprar cafe con cardamomo para llevar")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#C8A85C] px-8 py-4 text-lg font-semibold text-white transition-transform hover:scale-105"
          >
            Pedir cafe por WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}
