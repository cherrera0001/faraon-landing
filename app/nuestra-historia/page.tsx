import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Nuestra Historia - De El Cairo a Chillan | Faraon",
  description:
    "La historia de Faraon: de una cocina en El Cairo a las calles de Chillan. Autenticidad, hospitalidad y sabor real en cada plato.",
}

const timeline = [
  {
    year: "Egipto",
    title: "Donde todo empieza",
    description:
      "Las recetas de Faraon nacen en una cocina familiar en El Cairo. Shawarma marinado por horas, especias molidas a mano, cafe con cardamomo servido como gesto de hospitalidad. No era un negocio. Era la forma de comer en casa.",
  },
  {
    year: "Chile",
    title: "Un pais nuevo, la misma cocina",
    description:
      "Al llegar a Chile, la comida fue lo unico que no cambio. Los mismos sabores, las mismas recetas, la misma forma de preparar. La cocina se convirtio en el vinculo con lo que quedo atras.",
  },
  {
    year: "Chillan",
    title: "La ciudad que eligio Faraon",
    description:
      "Chillan no tenia shawarma egipcio. No tenia cafe con cardamomo. No tenia falafel hecho como en El Cairo. Faraon llega para llenar ese vacio: comida arabe autentica en una ciudad que estaba lista para probarla.",
  },
  {
    year: "Hoy",
    title: "Faraon abre sus puertas",
    description:
      "Lo que empezo en una cocina en El Cairo ahora es un local en Chillan. Las recetas son las mismas. El cardamomo es el mismo. La hospitalidad es la misma. Solo cambio la ciudad.",
  },
]

const valores = [
  {
    title: "Autenticidad",
    description:
      "No adaptamos las recetas. Las traemos tal como son. Si algo no existe en Chile, lo importamos o lo preparamos desde cero.",
  },
  {
    title: "Hospitalidad",
    description:
      "En la cultura arabe, alimentar a alguien es un acto de respeto. Cada plato que sale de nuestra cocina lleva esa intencion.",
  },
  {
    title: "Sabor real",
    description:
      "Sin atajos, sin saborizantes, sin versiones light. Marinamos por horas, tostamos en lotes pequenos, molemos al momento.",
  },
]

export default function NuestraHistoriaPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#2D2D2D] py-24 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight text-white md:text-5xl">
            La historia de Faraon no empieza en Chillan.
            <br />
            <span className="text-[#C8A85C]">Empieza en una cocina en El Cairo.</span>
          </h1>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#FAF8F5] py-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="relative">
            {/* Linea vertical */}
            <div className="absolute left-6 top-0 hidden h-full w-px bg-[#C8A85C]/30 md:left-1/2 md:block" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } md:items-center md:gap-12`}
                >
                  {/* Contenido */}
                  <div
                    className={`flex-1 ${
                      index % 2 === 0 ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                      <span className="text-sm font-semibold uppercase tracking-wider text-[#C8A85C]">
                        {item.year}
                      </span>
                      <h3 className="mt-2 font-[family-name:var(--font-heading)] text-xl font-bold text-[#1A1A1A]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#2D2D2D]/70">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Punto central */}
                  <div className="absolute left-6 top-6 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#C8A85C] bg-white md:static md:block md:shrink-0 md:translate-x-0" />

                  {/* Espacio para alternar */}
                  <div className="hidden flex-1 md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center font-[family-name:var(--font-heading)] text-3xl font-bold text-[#1A1A1A]">
            Lo que nos define
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {valores.map((valor) => (
              <div
                key={valor.title}
                className="rounded-2xl border border-[#C8A85C]/20 bg-[#FAF8F5] p-8 text-center"
              >
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#1A1A1A]">
                  {valor.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#2D2D2D]/70">
                  {valor.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria placeholder */}
      <section className="bg-[#FAF8F5] py-16">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center font-[family-name:var(--font-heading)] text-3xl font-bold text-[#1A1A1A]">
            Galeria
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="flex aspect-square items-center justify-center rounded-xl bg-[#2D2D2D]/5 text-sm text-[#2D2D2D]/30"
              >
                Foto {i + 1}
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-[#2D2D2D]/50">
            Proximamente: fotos del local, la cocina y el proceso
          </p>
        </div>
      </section>
    </>
  )
}
