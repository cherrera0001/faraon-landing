import Link from "next/link"
import { SectionHeader } from "@/components/shared/section-header"

const options = [
  {
    title: "En el local",
    price: "$2.000 / taza",
    description:
      "Preparado al momento con cardamomo recien molido. La experiencia completa.",
  },
  {
    title: "Para tu casa",
    price: "$5.990 / 250g",
    description:
      "Cafe molido con cardamomo listo para preparar. Lleva el sabor a tu cocina.",
  },
]

export function CafeShowcase() {
  return (
    <section className="bg-[#1A1A1A] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="Cafe con Cardamomo"
          headline="El primer cafe arabe artesanal de la region"
          description="Granos seleccionados, tostados y mezclados con cardamomo real. No es un saborizante, es la receta original que se prepara en cada hogar egipcio."
          dark
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {options.map((option) => (
            <div
              key={option.title}
              className="rounded-xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
            >
              {/* Placeholder icon */}
              <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-[#C8A85C]/20">
                <span className="text-xl text-[#C8A85C]">
                  {option.title === "En el local" ? "☕" : "📦"}
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-white">
                {option.title}
              </h3>
              <p className="mt-1 text-xl font-semibold text-[#C8A85C]">
                {option.price}
              </p>
              <p className="mt-3 leading-relaxed text-white/60">
                {option.description}
              </p>
            </div>
          ))}
        </div>

        {/* Cultural note */}
        <div className="mt-12 rounded-lg border border-[#C8A85C]/20 bg-[#C8A85C]/5 px-6 py-4">
          <p className="text-center text-sm leading-relaxed text-white/50 italic">
            &ldquo;En Egipto, el cafe con cardamomo se sirve como gesto de
            hospitalidad. Cada taza es una invitacion a sentirse en casa.&rdquo;
          </p>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/cafe"
            className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-[#C8A85C] px-8 font-semibold text-[#C8A85C] transition-colors hover:bg-[#C8A85C] hover:text-white"
          >
            Conoce nuestro cafe
          </Link>
        </div>
      </div>
    </section>
  )
}
