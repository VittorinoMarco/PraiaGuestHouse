# Praia Guest House

Sito web moderno e minimalista per **Praia Guest House 1** e **Praia Guest House 2**, case vacanze a Praia a Mare, Calabria.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** per build e dev server
- **Tailwind CSS v4** per lo styling
- **Lucide React** per le icone
- Componenti UI in stile shadcn (Card, Badge, Button, Separator)

## Struttura

- **Hero** — Homepage con CTA "Scopri gli appartamenti"
- **Le nostre strutture** — Card per le due case con link a Booking.com
- **Dettaglio Appartamento 1 & 2** — Schede complete con galleria, servizi, regole, distanze
- **Dove siamo** — Mappa OpenStreetMap + info distanze
- **Recensioni** — Citazioni degli ospiti
- **Contatti / Prenota** — Link Booking.com + form contatto
- **Footer** — Licenze e copyright

## Avvio

```bash
npm install
npm run dev
```

Apri [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
```

Output in `dist/`

## Note

- **Form contatto**: attualmente il form mostra un messaggio di conferma lato client. Per inviare email reali, integra un servizio come [Formspree](https://formspree.io) o [Netlify Forms](https://www.netlify.com/products/forms/).
- **Mappa**: viene usata OpenStreetMap (gratuita). Per Google Maps, serve una API key e puoi sostituire l'iframe in `src/sections/Location.tsx`.
