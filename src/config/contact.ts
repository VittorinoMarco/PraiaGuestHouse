/** Digits only, no + (wa.me format) */
export const WHATSAPP_E164 = "393497364730"

export const WHATSAPP_DEFAULT_MESSAGE =
  "Ciao Giuseppe, vorrei informazioni su Praia Guest House."

export const CONTACT_EMAIL = "praiaguesthouse@outlook.it"

export function buildWhatsAppUrl(text = WHATSAPP_DEFAULT_MESSAGE): string {
  const params = new URLSearchParams({ text })
  return `https://wa.me/${WHATSAPP_E164}?${params.toString()}`
}
