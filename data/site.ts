export const siteConfig = {
  name: "Faraon",
  tagline: "Del Cairo a Chillan",
  description: "Shawarma autentico egipcio y cafe con cardamomo artesanal en Chillan",
  url: "https://faraonfood.cl",
  whatsapp: {
    number: "56900000000",
    message: "Hola! Quiero hacer un pedido en Faraon",
    get url() {
      return `https://wa.me/${this.number}?text=${encodeURIComponent(this.message)}`
    },
  },
  social: {
    instagram: "https://instagram.com/faraon.chillan",
    tiktok: "https://tiktok.com/@faraon.chillan",
  },
  address: {
    street: "Por confirmar",
    city: "Chillan",
    region: "Nuble",
    country: "Chile",
  },
  schedule: [
    { days: "Lunes a Sabado", hours: "12:00 - 22:00" },
    { days: "Domingo", hours: "12:00 - 16:00" },
  ],
  email: "herrera.jara.cristobal@gmail.com",
  delivery: {
    uberEats: "#",
    rappi: "#",
  },
} as const
