import { ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center overflow-hidden">
      {/* Full-screen background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/Casa1-Salone.jpg')" }}
        aria-hidden
      />

      {/* Subtle gradient overlay for text readability - light blue/sky like the screenshots */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-sky-900/40 via-sky-900/20 to-stone-900/50"
        aria-hidden
      />

      <div className="relative z-10 w-full flex flex-col items-center justify-center flex-1 px-4 sm:px-6 pt-20">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white tracking-tight mb-6 max-w-4xl leading-tight">
          Dove la serenità incontra il lusso
        </h1>
        <p className="text-lg sm:text-xl text-white/90 font-light max-w-2xl mx-auto leading-relaxed mb-4">
          Scopri un rifugio costiero a Praia a Mare con viste mozzafiato,
          servizi di qualità e esperienze indimenticabili.
        </p>
        <p className="text-sm text-white/70 font-light mb-12">
          Praia Guest House — Le tue vacanze in Calabria
        </p>
      </div>

      {/* Explore more CTA - minimal circular button like the screenshots */}
      <a
        href="#strutture"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/90 hover:text-white transition-colors group"
        aria-label="Scopri di più"
      >
        <span className="text-xs font-light tracking-widest uppercase">
          Esplora
        </span>
        <span className="w-12 h-12 rounded-full border border-white/60 flex items-center justify-center group-hover:bg-white/10 transition-colors">
          <ChevronDown className="h-5 w-5" />
        </span>
      </a>
    </section>
  )
}
