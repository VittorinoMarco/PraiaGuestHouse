import { Car, Train, Waves, Mountain } from "lucide-react"

export function Location() {
  return (
    <section id="dove-siamo" className="py-16 sm:py-20 px-4 sm:px-6 bg-[#FAF9F7]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-900 tracking-tight mb-4">
            Dove siamo
          </h2>
          <p className="text-stone-500 font-light max-w-2xl">
            Praia a Mare, perla della costa tirrenica calabrese. Mare cristallino,
            natura incontaminata e accoglienza autentica.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-lg border border-stone-200/60 mb-12">
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=15.75%2C39.88%2C15.82%2C39.94&layer=mapnik&marker=39.9089%2C15.7747"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mappa Praia a Mare"
            className="w-full"
          />
          <p className="text-xs text-stone-500 p-2 text-center bg-stone-50">
            <a
              href="https://www.openstreetmap.org/?mlat=39.9089&mlon=15.7747&zoom=14"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 hover:underline"
            >
              Visualizza mappa più grande
            </a>
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex gap-4 p-4 rounded-xl bg-stone-50">
            <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center shrink-0">
              <Waves className="h-5 w-5 text-sky-600" />
            </div>
            <div>
              <h3 className="font-medium text-stone-900">Spiaggia</h3>
              <p className="text-sm text-stone-600">250-400 m dagli appartamenti</p>
            </div>
          </div>
          <div className="flex gap-4 p-4 rounded-xl bg-stone-50">
            <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center shrink-0">
              <Train className="h-5 w-5 text-sky-600" />
            </div>
            <div>
              <h3 className="font-medium text-stone-900">Stazione</h3>
              <p className="text-sm text-stone-600">850-950 m (Praja Ajeta Tortora)</p>
            </div>
          </div>
          <div className="flex gap-4 p-4 rounded-xl bg-stone-50">
            <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center shrink-0">
              <Mountain className="h-5 w-5 text-sky-600" />
            </div>
            <div>
              <h3 className="font-medium text-stone-900">Parco del Pollino</h3>
              <p className="text-sm text-stone-600">950 m</p>
            </div>
          </div>
          <div className="flex gap-4 p-4 rounded-xl bg-stone-50">
            <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center shrink-0">
              <Car className="h-5 w-5 text-sky-600" />
            </div>
            <div>
              <h3 className="font-medium text-stone-900">Aeroporto</h3>
              <p className="text-sm text-stone-600">Lamezia Terme 134 km</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
