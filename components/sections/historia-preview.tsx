import Link from "next/link"
import { SectionHeader } from "@/components/shared/section-header"

export function HistoriaPreview() {
  return (
    <section className="bg-[#FAF8F5] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image placeholder */}
          <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-[#1A1A1A]">
            <div className="text-center">
              <span className="text-5xl text-[#C8A85C]/30">📷</span>
              <p className="mt-2 text-sm text-white/30">Foto del fundador</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <SectionHeader
              tag="Nuestra Historia"
              headline="De El Cairo a Chillan"
              alignment="left"
            />

            <blockquote className="-mt-4 border-l-4 border-[#C8A85C] pl-6">
              <p className="text-lg leading-relaxed text-[#6B6B6B] italic">
                &ldquo;Llegue a Chile con una maleta y las recetas de mi
                familia. Abrir Faraon fue mi forma de compartir lo que mas
                extrañaba de casa: los sabores, los aromas, la forma en que la
                comida une a las personas.&rdquo;
              </p>
            </blockquote>

            <div className="mt-8">
              <Link
                href="/nuestra-historia"
                className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-[#C8A85C] px-8 font-semibold text-[#C8A85C] transition-colors hover:bg-[#C8A85C] hover:text-white"
              >
                Conoce la historia completa
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
