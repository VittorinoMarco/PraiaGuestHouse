import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 border-t border-stone-200">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="font-semibold text-stone-900">Praia Guest House</p>
            <p className="text-sm text-stone-500 mt-1">
              Vacanze a Praia a Mare, Calabria
            </p>
          </div>
          <div className="text-sm text-stone-500 space-y-1">
            <p>
              <strong>Praia Guest House 1:</strong> Licenza 078101-AAT-00042
            </p>
            <p>
              <strong>Praia Guest House 2:</strong> Licenza 078101-AAT-00041
            </p>
          </div>
        </div>
        <Separator className="my-8" />
        <p className="text-sm text-stone-400 text-center">
          © {new Date().getFullYear()} Praia Guest House. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  )
}
