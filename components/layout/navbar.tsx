"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/data/site"

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/menu", label: "Menu" },
  { href: "/cafe", label: "Cafe" },
  { href: "/nuestra-historia", label: "Nuestra Historia" },
  { href: "/contacto", label: "Contacto" },
]

const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(siteConfig.whatsapp.message)}`

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF8F5]/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="z-10">
          <span
            className={`font-heading text-2xl font-bold tracking-widest transition-colors duration-300 ${
              isScrolled ? "text-[#1A1A1A]" : "text-white"
            }`}
          >
            FARAON
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-[#C8A85C] ${
                  isScrolled ? "text-[#1A1A1A]" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <Button
              className="bg-[#C8A85C] text-white hover:bg-[#B8983C]"
              size="lg"
            >
              Pedir por WhatsApp
            </Button>
          </a>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className={
                    isScrolled ? "text-[#1A1A1A]" : "text-white"
                  }
                />
              }
            >
              <Menu className="size-6" />
              <span className="sr-only">Abrir menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-[#FAF8F5]">
              <SheetTitle className="sr-only">Menu de navegacion</SheetTitle>

              {/* Mobile Logo */}
              <div className="px-4 pt-2">
                <span className="font-heading text-2xl font-bold tracking-widest text-[#1A1A1A]">
                  FARAON
                </span>
              </div>

              {/* Mobile Links */}
              <nav className="mt-8 flex flex-col gap-1 px-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg px-3 py-3 text-base font-medium text-[#1A1A1A] transition-colors hover:bg-[#C8A85C]/10 hover:text-[#C8A85C]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="mt-8 px-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full bg-[#C8A85C] text-white hover:bg-[#B8983C]">
                    Pedir por WhatsApp
                  </Button>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
