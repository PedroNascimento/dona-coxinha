// data/flavors.ts
// Sabores com imagens reais de produto

export interface Flavor {
  id: number;
  name: string;
  description: string;
  image: string;        // caminho relativo em /images/
  badge: string | null; // "Mais pedido", etc.
}

export const flavors: Flavor[] = [
  {
    id: 1,
    name: "Frango",
    image: "/images/img-coxinha-1.png",
    description: "Recheio cremoso de frango temperado",
    badge: null,
  },
  {
    id: 2,
    name: "Carne",
    image: "/images/img-coxinha-2.png",
    description: "Carne de sol desfiada suculenta e bem temperada",
    badge: null,
  },
  {
    id: 3,
    name: "Frango com Catupiry",
    image: "/images/img-coxinha-3.png",
    description: "Frango + catupiry original cremoso",
    badge: "Mais pedido",
  },
  {
    id: 4,
    name: "Carne com Catupiry",
    image: "/images/img-coxinha-4.png",
    description: "Carne de sol desfiada + catupiry original",
    badge: null,
  },
];
