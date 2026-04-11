export interface Apartment {
  id: string
  name: string
  address: string
  surface: string
  maxGuests: number
  bedrooms: string
  bathrooms: string
  score: string
  scoreLabel: string
  reviewsCount: number
  locationScore: string
  host?: { name: string; score: string; languages: string[] }
  services: string[]
  rules: {
    checkIn: string
    checkOut: string
    noParties: boolean
    noPets: boolean
    noSmoking: boolean
    childrenWelcome: boolean
    payments: string
  }
  distances: { name: string; value: string }[]
  reviews: { name: string; flag: string; text: string }[]
  /** Messaggio WhatsApp precompilato per la prenotazione di questa struttura */
  whatsappBookingMessage: string
  images: string[]
}

export const apartment1: Apartment = {
  id: "gh1",
  name: "Praia Guest House 1",
  address: "Via Giuseppe Verdi, 35, 87028 Praia a Mare (CS), Calabria",
  surface: "57 m²",
  maxGuests: 4,
  bedrooms: "2 camere da letto (1 matrimoniale, 2 singoli)",
  bathrooms: "1 bagno privato con bidet, doccia, asciugacapelli",
  score: "10",
  scoreLabel: "Eccezionale",
  reviewsCount: 4,
  locationScore: "10",
  services: [
    "Intero alloggio tutto per te",
    "Parcheggio gratuito sul posto (privato)",
    "Balcone con vista mare",
    "Terrazza",
    "Aria condizionata",
    "Vista mare",
    "Bagno privato",
    "Cucina (frigorifero, forno, piano cottura, macchina da caffè)",
    "Camere non fumatori",
    "Culla gratuita su richiesta (0-3 anni)",
  ],
  rules: {
    checkIn: "dalle 15:00 alle 22:00",
    checkOut: "dalle 08:00 alle 10:00",
    noParties: true,
    noPets: true,
    noSmoking: true,
    childrenWelcome: true,
    payments: "Visa, Mastercard, Maestro, CartaSì — No contanti",
  },
  distances: [
    { name: "Spiaggia di Praia a Mare", value: "250 m" },
    { name: "Parco Nazionale del Pollino", value: "950 m" },
    { name: "Stazione ferroviaria Praja Ajeta Tortora", value: "950 m" },
    { name: "Bar Centrale (ristorante)", value: "150 m" },
    { name: "Aeroporto Lamezia Terme", value: "134 km" },
  ],
  reviews: [
    {
      name: "Daniela",
      flag: "🇮🇹",
      text: "Molto consigliato. Struttura stupenda, pulitissima, nuova e molto comoda, curata in ogni minimo dettaglio.",
    },
    {
      name: "Andrea",
      flag: "🇮🇹",
      text: "Appartamento finemente arredato ed accogliente. Giuseppe un host perfetto, posizione ottima, vicinissima al mare.",
    },
    {
      name: "Sara",
      flag: "🇮🇹",
      text: "Casa bellissima, molto accogliente e proprietari davvero molto disponibili e simpatici!",
    },
  ],
  whatsappBookingMessage:
    "Ciao Giuseppe, vorrei prenotare o avere informazioni su Praia Guest House 1 (Via Giuseppe Verdi, 35, Praia a Mare).",
  images: [
    "/images/Casa1-Salone.jpg",
    "/images/Casa1-Salonefoto2.jpg",
    "/images/Casa1-CameraDaLetto1.jpg",
    "/images/Casa1-CameraDaLetto2.jpg",
    "/images/Casa1-Bagno.jpg",
    "/images/Casa1-Tv.jpg",
  ],
}

export const apartment2: Apartment = {
  id: "gh2",
  name: "Praia Guest House 2",
  address: "Via P. Longo 164, 87028 Praia a Mare (CS), Calabria",
  surface: "45 m²",
  maxGuests: 4,
  bedrooms: "1 camera da letto + soggiorno con divano letto (1 singolo + 1 matrimoniale, divano letto)",
  bathrooms: "1 bagno privato con bidet e doccia",
  score: "10",
  scoreLabel: "Eccezionale",
  reviewsCount: 4,
  locationScore: "10",
  host: { name: "Giuseppe", score: "10", languages: ["Italiano", "Inglese"] },
  services: [
    "Intero alloggio tutto per te",
    "Parcheggio gratuito sul posto (privato)",
    "Aria condizionata",
    "Bagno privato con doccia",
    "Cucina con utensili, frigorifero, macchina da caffè",
    "Vista sulla città",
    "Disponibilità di camere familiari",
    "Camere non fumatori",
    "Culla gratuita su richiesta (0-3 anni)",
  ],
  rules: {
    checkIn: "dalle 17:00",
    checkOut: "alle 11:00",
    noParties: true,
    noPets: true,
    noSmoking: true,
    childrenWelcome: true,
    payments: "Visa, Mastercard, Maestro, CartaSì — No contanti",
  },
  distances: [
    { name: "Spiaggia di Praia a Mare", value: "350-400 m" },
    { name: "Parco Nazionale del Pollino", value: "950 m" },
    { name: "Stazione ferroviaria Praja Ajeta Tortora", value: "850 m" },
    { name: "Bar Centrale (ristorante)", value: "200 m" },
    { name: "Aeroporto Lamezia Terme", value: "134 km" },
  ],
  reviews: [
    {
      name: "Rofrano",
      flag: "🇮🇹",
      text: "Struttura nuova, pulita e molto accogliente. Posizione eccezionale, a pochi metri dal mare e dal viale di Praia. Proprietario molto gentile e disponibile, consiglio vivamente.",
    },
  ],
  whatsappBookingMessage:
    "Ciao Giuseppe, vorrei prenotare o avere informazioni su Praia Guest House 2 (Via P. Longo 164, Praia a Mare).",
  images: [
    "/images/Casa2-Salone.jpg",
    "/images/Casa2-CameraDaLetto.jpg",
    "/images/Casa2-CameraDaLetto2.jpg",
    "/images/Casa2-Cucina.jpg",
    "/images/Casa2-Bagno.jpg",
  ],
}

export const apartments = [apartment1, apartment2]
