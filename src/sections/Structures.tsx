import { Users, Maximize2, Star, ArrowRight } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { buildWhatsAppUrl } from "@/config/contact"
import { apartments } from "@/data/apartments"

export function Structures() {
  return (
    <section id="strutture" className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Headline in "Adventure Awaits You" style */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-900 tracking-tight max-w-3xl leading-tight mb-4">
            Soggiorna in paradiso.{" "}
            <span className="text-stone-400 font-light">
              Dalla relax al mare, scegli l&apos;esperienza che fa per te.
            </span>
          </h2>
          <a
            href="#appartamento-gh1"
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors group mt-6"
          >
            <span className="tracking-wider uppercase">Esplora</span>
            <span className="flex items-center gap-1 border-b border-stone-300 pb-0.5 group-hover:border-stone-600 transition-colors">
              Le nostre strutture
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>
        </div>

        <div className="rounded-3xl p-6 sm:p-10 lg:p-12 bg-gradient-to-br from-stone-50/40 via-white to-amber-50/20">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {apartments.map((apt) => (
            <Card
              key={apt.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 border-stone-100 rounded-2xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={apt.images[0]}
                  alt={apt.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-6 right-6">
                  <Badge className="bg-white/95 text-stone-700 border-stone-200/60 shadow-sm backdrop-blur">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400 mr-1" />
                    Eccezionale 10/10
                  </Badge>
                </div>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-xl font-semibold text-stone-900 tracking-tight">
                  {apt.name}
                </CardTitle>
                <div className="flex flex-wrap gap-4 text-sm text-stone-500 font-light mt-2">
                  <span className="flex items-center gap-1.5">
                    <Maximize2 className="h-4 w-4 text-stone-400" />
                    {apt.surface}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-stone-400" />
                    fino a {apt.maxGuests} ospiti
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                <div className="flex flex-wrap gap-2">
                  {apt.services.slice(0, 4).map((s, i) => (
                    <span
                      key={i}
                      className="text-xs text-stone-500 bg-stone-50 px-3 py-1.5 rounded-lg font-light"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex-col sm:flex-row gap-4 pt-2">
                <Button asChild className="w-full sm:w-auto font-medium">
                  <a
                    href={buildWhatsAppUrl(apt.whatsappBookingMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Prenota
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full sm:w-auto font-light border-stone-200">
                  <a href={`#appartamento-${apt.id}`}>Vedi dettagli</a>
                </Button>
              </CardFooter>
            </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
