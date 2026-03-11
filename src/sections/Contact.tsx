import { useState } from "react"
import { ExternalLink, MapPin, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { apartments } from "@/data/apartments"

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contatti" className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-900 tracking-tight mb-4">
            Contatti e prenotazioni
          </h2>
          <p className="text-stone-500 font-light max-w-2xl">
            Prenota direttamente su Booking.com per la migliore tariffa garantita.
            Per domande, puoi inviarci un messaggio.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {apartments.map((apt) => (
              <Card key={apt.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-sky-600" />
                    {apt.name}
                  </CardTitle>
                  <p className="text-sm text-stone-500">{apt.address}</p>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full sm:w-auto">
                    <a
                      href={apt.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Prenota su Booking.com
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Scrivici</CardTitle>
              <p className="text-sm text-stone-500">
                Domande? Richieste particolari? Contattaci.
              </p>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <p className="text-sky-600 font-medium">
                  Grazie! Il tuo messaggio è stato inviato. Ti risponderemo al più presto.
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">
                      Nome
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      className="w-full rounded-lg border border-stone-200 px-4 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none"
                      placeholder="Il tuo nome"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      className="w-full rounded-lg border border-stone-200 px-4 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none"
                      placeholder="tua@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1">
                      Messaggio
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      className="w-full rounded-lg border border-stone-200 px-4 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none resize-none"
                      placeholder="Scrivi qui il tuo messaggio..."
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    <Send className="h-4 w-4 mr-2" />
                    Invia messaggio
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
