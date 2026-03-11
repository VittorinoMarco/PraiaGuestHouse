import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "#strutture", label: "Strutture" },
  { href: "#dove-siamo", label: "Dove siamo" },
  { href: "#recensioni", label: "Recensioni" },
  { href: "#contatti", label: "Contatti" },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isOverHero = !scrolled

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
            "font-medium tracking-tight text-lg transition-colors",
            isOverHero ? "text-white" : "text-stone-900"
          )}
        >
          Praia Guest House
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
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-stone-200 shadow-lg py-4 px-4">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2 text-stone-600 hover:text-stone-900"
              >
                {link.label}
              </a>
            ))}
            <Button asChild className="mt-2">
              <a href="#strutture" onClick={() => setOpen(false)}>
                Scopri gli appartamenti
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
