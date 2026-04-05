import Link from "next/link"
import { menuItems, formatPrice } from "@/data/menu"
import { SectionHeader } from "@/components/shared/section-header"

const featured = menuItems.filter((item) =>
  ["Shawarma de Pollo", "Shawarma Mixto", "Shawarma Falafel"].includes(item.name)
)

export function MenuPreview() {
  return (
    <section className="bg-[#FAF8F5] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="Nuestro Menu"
          headline="Sabores que no vas a encontrar en otro lado"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((item) => (
            <div
              key={item.name}
              className="group rounded-xl border border-[#E8D5A3]/50 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              {/* Placeholder image area */}
              <div className="mb-4 flex h-48 items-center justify-center rounded-lg bg-[#FAF8F5]">
                <span className="text-4xl text-[#C8A85C]/40">
                  {item.category === "shawarma" ? "🌯" : "🧆"}
                </span>
              </div>

              <div className="flex items-start justify-between gap-2">
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#1A1A1A]">
                  {item.name}
                </h3>
                <span className="shrink-0 font-semibold text-[#C8A85C]">
                  {formatPrice(item.price)}
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#6B6B6B]">
                {item.description}
              </p>

              {item.badge && (
                <span className="mt-3 inline-block rounded-full bg-[#C8A85C]/10 px-3 py-1 text-xs font-semibold text-[#C8A85C]">
                  {item.badge}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/menu"
            className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-[#C8A85C] px-8 font-semibold text-[#C8A85C] transition-colors hover:bg-[#C8A85C] hover:text-white"
          >
            Ver menu completo
          </Link>
        </div>
      </div>
    </section>
  )
}
