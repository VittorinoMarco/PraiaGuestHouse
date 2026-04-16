import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { Menu, MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { buildWhatsAppUrl } from "@/config/contact"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "#strutture", label: "Strutture" },
  { href: "#dove-siamo", label: "Dove siamo" },
  { href: "#recensioni", label: "Recensioni" },
  { href: "#contatti", label: "Contatti" },
]

const whatsappHref = buildWhatsAppUrl()

function BrandLogo({
  className,
  imgClassName,
}: {
  className?: string
  imgClassName: string
}) {
  return (
    <picture className={cn("inline-block min-w-0", className)}>
      <source srcSet="/branding/logo-full.webp" type="image/webp" />
      <img
        src="/branding/logo-full.png"
        alt="Praia Guest House"
        width={268}
        height={83}
        className={imgClassName}
        loading="eager"
        decoding="async"
      />
    </picture>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const isOverHero = !scrolled

  const mobileMenu =
    open &&
    createPortal(
      <div
        className="fixed inset-0 z-[100] md:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Menu di navigazione"
      >
        <button
          type="button"
          className="absolute inset-0 bg-stone-900/45 motion-reduce:animate-none animate-[pg-menu-backdrop_0.3s_ease-out_both]"
          aria-label="Chiudi menu"
          onClick={() => setOpen(false)}
        />
        <div
          className="absolute inset-3 sm:inset-5 flex flex-col rounded-2xl bg-[#FAF9F7] shadow-xl ring-1 ring-stone-200/60 motion-reduce:animate-none animate-[pg-menu-panel_0.3s_ease-out_both]"
        >
          <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-2">
            <a
              href="#"
              className="min-w-0 flex-1 py-1"
              onClick={() => setOpen(false)}
            >
              <BrandLogo imgClassName="h-8 w-auto max-w-[min(200px,55vw)] object-contain object-left" />
            </a>
            <button
              type="button"
              className="shrink-0 p-2 rounded-lg text-stone-600 hover:bg-stone-200/60 transition-colors"
              onClick={() => setOpen(false)}
              aria-label="Chiudi menu"
            >
              <X size={28} strokeWidth={1.5} />
            </button>
          </div>
          <nav className="flex-1 flex flex-col items-center justify-center gap-1 px-8 pb-16 -mt-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-light text-stone-800 hover:text-sky-700 transition-colors w-full text-center"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 py-3 px-6 text-lg font-light text-emerald-800 hover:text-emerald-900 transition-colors"
            >
              <MessageCircle className="h-6 w-6 shrink-0" strokeWidth={1.5} />
              WhatsApp — Giuseppe
            </a>
            <Button asChild className="mt-8 min-w-[240px]">
              <a href="#strutture" onClick={() => setOpen(false)}>
                Scopri gli appartamenti
              </a>
            </Button>
          </nav>
        </div>
      </div>,
      document.body
    )

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isOverHero
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-md border-b border-stone-200/40 shadow-sm"
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 lg:h-20">
        <a
          href="#"
          className={cn(
            "flex items-center shrink-0 min-w-0 -my-1 transition-[filter]",
            isOverHero && "drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]"
          )}
        >
          <BrandLogo imgClassName="h-7 w-auto sm:h-8 md:h-9 lg:h-10 max-w-[min(240px,62vw)] object-contain object-left" />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-light transition-colors",
                isOverHero
                  ? "text-white/90 hover:text-white"
                  : "text-stone-600 hover:text-stone-900"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button
          asChild
          className={cn(
            "hidden md:inline-flex font-light",
            isOverHero
              ? "bg-white/20 text-white border border-white/40 hover:bg-white/30 hover:text-white"
              : ""
          )}
        >
          <a href="#strutture">Scopri gli appartamenti</a>
        </Button>

        <button
          className={cn(
            "md:hidden p-2 transition-colors",
            isOverHero ? "text-white" : "text-stone-600"
          )}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Chiudi menu" : "Apri menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenu}
    </header>
  )
}
