export interface CafeProduct {
  name: string
  description: string
  price: number
  size: string
  badge?: string
}

export const cafeProducts: {
  local: CafeProduct[]
  retail: CafeProduct[]
} = {
  local: [
    { name: "Cafe con Cardamomo", description: "Preparado al momento con granos recien molidos y cardamomo egipcio", price: 2000, size: "200ml" },
    { name: "Cafe Turco", description: "Preparacion tradicional en cezve, denso y aromatico", price: 2200, size: "100ml" },
    { name: "Latte con Cardamomo", description: "Espresso con leche vaporizada y un toque de cardamomo", price: 2500, size: "300ml" },
  ],
  retail: [
    { name: "Cafe con Cardamomo - Bolsa 250g", description: "Granos tostados en Chillan, molidos al momento del pedido. Para preparar en casa", price: 5990, size: "250g", badge: "Nuevo" },
    { name: "Cafe con Cardamomo - Bolsa 500g", description: "El mismo cafe del local, para los que toman mas de una taza al dia", price: 9990, size: "500g" },
  ],
}

export const cafeProcess = [
  {
    step: 1,
    title: "Seleccion",
    description: "Granos arabica de origen seleccionado, sin mezcla con robusta. Calidad sobre volumen.",
  },
  {
    step: 2,
    title: "Tostado",
    description: "Tueste medio en Chillan, lotes pequenos. El cardamomo se incorpora durante el proceso, no despues.",
  },
  {
    step: 3,
    title: "Molido",
    description: "Molido fino al momento del pedido. No almacenamos cafe molido para garantizar frescura.",
  },
] as const
