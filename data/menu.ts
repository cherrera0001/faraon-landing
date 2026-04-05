export interface MenuItem {
  name: string
  description: string
  price: number
  category: "shawarma" | "acompanamiento" | "combo" | "bebida"
  badge?: string
  image?: string
}

export const menuItems: MenuItem[] = [
  // Shawarmas
  { name: "Shawarma de Pollo", description: "Pollo marinado 24 horas con especias egipcias, verduras frescas y salsa tahini casera", price: 5990, category: "shawarma", badge: "Popular" },
  { name: "Shawarma de Carne", description: "Carne de vacuno con za'atar, cebolla caramelizada y ajo", price: 6990, category: "shawarma" },
  { name: "Shawarma Mixto", description: "Lo mejor del pollo y la carne en un solo wrap. La combinacion que piden los que saben", price: 7490, category: "shawarma" },
  { name: "Shawarma Falafel", description: "Para los que prefieren vegetal, con hummus y verduras", price: 5490, category: "shawarma" },
  // Acompanamientos
  { name: "Hummus", description: "Garbanzos, tahini, limon, aceite de oliva. El clasico", price: 2990, category: "acompanamiento" },
  { name: "Falafel (6 unidades)", description: "Crujientes por fuera, suaves por dentro", price: 3990, category: "acompanamiento" },
  { name: "Papas Faraon", description: "Con especias arabes y salsa de ajo", price: 2990, category: "acompanamiento" },
  { name: "Ensalada Fattoush", description: "Lechuga, tomate, pepino, pan pita tostado, limon", price: 3490, category: "acompanamiento" },
  // Combos
  { name: "Combo Faraon", description: "Shawarma de pollo + papas + bebida", price: 7990, category: "combo", badge: "Mejor valor" },
  { name: "Combo Nilo", description: "Shawarma de carne + hummus + bebida", price: 8990, category: "combo" },
  { name: "Combo Familiar", description: "3 shawarmas + hummus grande + falafel + 3 bebidas", price: 24990, category: "combo" },
  // Bebidas
  { name: "Cafe con Cardamomo", description: "Preparado al momento, receta egipcia", price: 2000, category: "bebida" },
  { name: "Te de Menta", description: "Hierba fresca, como en El Cairo", price: 1500, category: "bebida" },
  { name: "Limonada con Menta", description: "Limon natural, menta fresca, hielo", price: 2000, category: "bebida" },
  { name: "Bebidas", description: "Coca-Cola, Sprite, Fanta, agua", price: 1000, category: "bebida" },
]

export const categories = [
  { id: "shawarma", label: "Shawarmas", emoji: "" },
  { id: "acompanamiento", label: "Acompanamientos", emoji: "" },
  { id: "combo", label: "Combos", emoji: "" },
  { id: "bebida", label: "Bebidas", emoji: "" },
] as const

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(price)
}
