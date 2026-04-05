import { siteConfig } from "@/data/site"
import { SectionHeader } from "@/components/shared/section-header"

const deliveryPlatforms = [
  { name: "Uber Eats", color: "bg-[#06C167]/10 text-[#06C167]" },
  { name: "Rappi", color: "bg-[#FF441F]/10 text-[#FF441F]" },
  { name: "WhatsApp", color: "bg-[#25D366]/10 text-[#25D366]" },
]

export function UbicacionSection() {
  return (
    <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="Encuentranos"
          headline="En Chillan, Region de Nuble"
        />

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Info */}
          <div className="space-y-8">
            {/* Address */}
            <div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#1A1A1A]">
                Direccion
              </h3>
              <p className="mt-2 text-[#6B6B6B]">
                {siteConfig.address.street}, {siteConfig.address.city},{" "}
                {siteConfig.address.region}
              </p>
              <p className="mt-1 text-sm text-[#6B6B6B]">
                {siteConfig.email}
              </p>
            </div>

            {/* Hours */}
            <div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#1A1A1A]">
                Horarios
              </h3>
              <ul className="mt-3 space-y-2">
                {siteConfig.schedule.map((s) => (
                  <li
                    key={s.days}
                    className="flex items-center justify-between border-b border-[#E8D5A3]/40 pb-2 text-sm"
                  >
                    <span className="font-medium text-[#1A1A1A]">
                      {s.days}
                    </span>
                    <span className="text-[#6B6B6B]">{s.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Delivery */}
            <div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#1A1A1A]">
                Delivery
              </h3>
              <div className="mt-3 flex flex-wrap gap-3">
                {deliveryPlatforms.map((platform) => (
                  <span
                    key={platform.name}
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${platform.color}`}
                  >
                    {platform.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="flex items-center justify-center rounded-2xl bg-[#F0EDE8]">
            <div className="py-24 text-center">
              <span className="text-4xl text-[#6B6B6B]/30">📍</span>
              <p className="mt-2 text-sm text-[#6B6B6B]">Mapa proximamente</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
