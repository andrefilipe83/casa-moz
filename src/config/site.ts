export const siteConfig = {
  name: "Casa Mozambique",
  description:
    "Portal imobiliário líder em Moçambique. Encontre apartamentos, moradias, terrenos e mais para arrendar ou comprar.",
  url: "https://casamozambique.co.mz",
  ogImage: "https://casamozambique.co.mz/images/og-image.jpg",
  locale: "pt-MZ",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+244935629280",
  email: "info@casamozambique.co.mz",
  phone: "+258 84 000 0000",
  address: "Maputo, Moçambique",
  social: {
    facebook: "https://facebook.com/casamozambique",
    instagram: "https://instagram.com/casamozambique",
  },
} as const;
