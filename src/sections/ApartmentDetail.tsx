import { useState } from "react"
import {
  Users,
  Maximize2,
  Star,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { buildWhatsAppUrl } from "@/config/contact"
import type { Apartment } from "@/data/apartments"

interface ApartmentDetailProps {
  apartment: Apartment
}

export function ApartmentDetail({ apartment }: ApartmentDetailProps) {
  const [currentImage, setCurrentImage] = useState(0)

  const nextImage = () =>
    setCurrentImage((i) => (i + 1) % apartment.images.length)
  const prevImage = () =>
    setCurrentImage((i) => (i - 1 + apartment.images.length) % apartment.images.length)

  return (
    <section
      id={`appartamento-${apartment.id}`}
      className="py-16 sm:py-20 px-4 sm:px-6 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl p-6 sm:p-10 lg:p-12 bg-gradient-to-br from-sky-100 via-sky-50/80 to-white border border-sky-200/80">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 shadow-sm">
              <img
                src={apartment.images[currentImage]}
                alt={`${apartment.name} - immagine ${currentImage + 1}`}
                className="w-full h-full object-cover"
              />
              {apartment.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                    aria-label="Immagine precedente"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                    aria-label="Immagine successiva"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {apartment.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImage(i)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          i === currentImage ? "bg-white" : "bg-white/50"
                        }`}
                        aria-label={`Vai all'immagine ${i + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {apartment.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-colors ${
                    i === currentImage
                      ? "border-sky-500"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-2">
                  {apartment.name}
                </h2>
                <p className="text-stone-500 flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {apartment.address}
                </p>
              </div>
              <Badge className="bg-sky-100 text-sky-800 border-sky-200 shrink-0">
                <Star className="h-3.5 w-3.5 fill-current mr-1" />
                Eccezionale 10/10
              </Badge>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-stone-600 mb-6">
              <span className="flex items-center gap-1">
                <Maximize2 className="h-4 w-4" />
                {apartment.surface}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                fino a {apartment.maxGuests} ospiti
              </span>
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <h3 className="font-medium text-stone-900 mb-1">Camere</h3>
                <p className="text-stone-600 text-sm">{apartment.bedrooms}</p>
              </div>
              <div>
                <h3 className="font-medium text-stone-900 mb-1">Bagno</h3>
                <p className="text-stone-600 text-sm">{apartment.bathrooms}</p>
              </div>
            </div>

            <Separator className="my-8" />

            <div className="mb-8">
              <h3 className="font-medium text-stone-900 mb-3">Servizi inclusi</h3>
              <ul className="grid sm:grid-cols-2 gap-2">
                {apartment.services.map((s, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-stone-600">
                    <Check className="h-4 w-4 text-sky-600 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="font-medium text-stone-900 mb-3">Regole</h3>
              <ul className="space-y-2 text-sm text-stone-600">
                <li>Check-in: {apartment.rules.checkIn}</li>
                <li>Check-out: {apartment.rules.checkOut}</li>
                <li className="flex items-center gap-2">
                  <X className="h-4 w-4 text-stone-400" />
                  No feste, no animali, no fumatori
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-sky-600" />
                  Bambini benvenuti
                </li>
                <li>{apartment.rules.payments}</li>
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="font-medium text-stone-900 mb-3">Distanze</h3>
              <ul className="space-y-1 text-sm text-stone-600">
                {apartment.distances.map((d, i) => (
                  <li key={i} className="flex justify-between">
                    <span>{d.name}</span>
                    <span className="font-medium">{d.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button asChild size="lg" className="w-full sm:w-auto">
              <a
                href={buildWhatsAppUrl(apartment.whatsappBookingMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Prenota
              </a>
            </Button>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}
