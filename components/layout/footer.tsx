import Link from "next/link"
import { MapPin, Phone, Mail } from "lucide-react"
import { siteConfig } from "@/data/site"

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/menu", label: "Menu" },
  { href: "/cafe", label: "Cafe" },
  { href: "/nuestra-historia", label: "Nuestra Historia" },
  { href: "/contacto", label: "Contacto" },
]

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="mb-12">
          <span className="font-heading text-3xl font-bold tracking-widest text-white">
            FARAON
          </span>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Navegacion */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-[#C8A85C] uppercase">
              Navegacion
            </h3>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-[#C8A85C]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-[#C8A85C] uppercase">
              Contacto
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.region}
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-[#C8A85C]"
                >
                  <Phone className="size-4 shrink-0" />
                  +{siteConfig.whatsapp.number}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 transition-colors hover:text-[#C8A85C]"
                >
                  <Mail className="size-4 shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Redes */}
          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-[#C8A85C] uppercase">
              Siguenos
            </h3>
            <div className="flex items-center gap-4">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white/60 transition-colors hover:bg-[#C8A85C] hover:text-white"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white/60 transition-colors hover:bg-[#C8A85C] hover:text-white"
              >
                <svg
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Faraon. Todos los derechos
            reservados.
          </p>
          <p className="text-xs text-white/40">
            Sitio web por{" "}
            <a
              href="https://c4a.cl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8A85C] transition-colors hover:text-[#C8A85C]/80"
            >
              C4A
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
