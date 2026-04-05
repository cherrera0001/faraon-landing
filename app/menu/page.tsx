import type { Metadata } from "next"
import { menuItems, categories, formatPrice } from "@/data/menu"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Menu Faraon - Shawarmas, Falafel y Combos | Chillan",
  description:
    "Shawarma de pollo, carne y falafel con recetas egipcias autenticas. Combos, acompanamientos y cafe con cardamomo. Delivery en Chillan.",
}

export default function MenuPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#2D2D2D] py-20 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-white md:text-5xl">
            Nuestro Menu
          </h1>
          <p className="mt-4 text-lg text-[#C8A85C]">
            Recetas egipcias autenticas, preparadas en Chillan
          </p>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="bg-[#FAF8F5] py-16">
        <div className="mx-auto max-w-6xl px-4">
          {categories.map((category) => {
            const items = menuItems.filter(
              (item) => item.category === category.id
            )
            if (items.length === 0) return null

            return (
              <div key={category.id} className="mb-16 last:mb-0">
                <h2 className="mb-8 font-[family-name:var(--font-heading)] text-3xl font-bold text-[#1A1A1A]">
                  {category.label}
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <div
                      key={item.name}
                      className="relative rounded-2xl border border-[#C8A85C]/20 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                    >
                      {item.badge && (
                        <span className="absolute right-4 top-4 rounded-full bg-[#C8A85C] px-3 py-1 text-xs font-semibold text-white">
                          {item.badge}
                        </span>
                      )}
                      <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#1A1A1A]">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#2D2D2D]/70">
                        {item.description}
                      </p>
                      <p className="mt-4 text-lg font-semibold text-[#C8A85C]">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA WhatsApp */}
      <section className="bg-[#C8A85C] py-16 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white">
            Pide por WhatsApp
          </h2>
          <p className="mt-4 text-white/90">
            Hacemos delivery en Chillan. Tambien puedes retirar en local.
          </p>
          <a
            href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(siteConfig.whatsapp.message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-semibold text-[#2D2D2D] transition-transform hover:scale-105"
          >
            Pedir ahora
          </a>
        </div>
      </section>
    </>
  )
}
