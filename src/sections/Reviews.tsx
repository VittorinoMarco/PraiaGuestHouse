import { Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { apartments } from "@/data/apartments"

export function Reviews() {
  const allReviews = apartments.flatMap((apt) =>
    apt.reviews.map((r) => ({ ...r, apartment: apt.name }))
  )

  return (
    <section id="recensioni" className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-900 tracking-tight mb-4">
            Cosa dicono i nostri ospiti
          </h2>
          <p className="text-stone-500 font-light max-w-2xl">
            Le recensioni autentiche di chi ha soggiornato nelle nostre strutture.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allReviews.map((review, i) => (
            <Card key={i} className="relative border-stone-100 rounded-2xl shadow-sm">
              <Quote className="absolute top-6 right-6 h-10 w-10 text-stone-100" />
              <CardContent className="pt-8 pb-6">
                <p className="text-stone-600 font-light italic mb-6 leading-relaxed text-[15px]">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-stone-900 text-sm">
                    {review.name} {review.flag}
                  </span>
                  <span className="text-xs text-stone-400 font-light">{review.apartment}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
