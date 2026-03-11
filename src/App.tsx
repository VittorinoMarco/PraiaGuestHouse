import { Header } from "@/components/Header"
import { Hero } from "@/sections/Hero"
import { Structures } from "@/sections/Structures"
import { ApartmentDetail } from "@/sections/ApartmentDetail"
import { Location } from "@/sections/Location"
import { Reviews } from "@/sections/Reviews"
import { Contact } from "@/sections/Contact"
import { Footer } from "@/sections/Footer"
import { apartment1, apartment2 } from "@/data/apartments"
import "./index.css"

function App() {
  return (
    <div className="min-h-screen font-sans">
      <Header />
      <main>
        <Hero />
        <Structures />
        <div className="py-6 px-4 sm:px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <p className="text-stone-500 font-light text-center text-sm tracking-wide uppercase">
              Scopri ogni appartamento nel dettaglio
            </p>
          </div>
        </div>
        <ApartmentDetail apartment={apartment1} />
        <div className="py-6 px-4 sm:px-6 bg-[#FAF9F7]">
          <div className="max-w-6xl mx-auto">
            <p className="text-stone-500 font-light text-center text-sm tracking-wide uppercase">
              E la nostra seconda struttura
            </p>
          </div>
        </div>
        <ApartmentDetail apartment={apartment2} />
        <div className="py-6 px-4 sm:px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <p className="text-stone-500 font-light text-center text-sm tracking-wide uppercase">
              Dove trovarci
            </p>
          </div>
        </div>
        <Location />
        <Reviews />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

export default App
