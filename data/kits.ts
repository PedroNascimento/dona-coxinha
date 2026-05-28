export interface Kit {
  id: "basico" | "medio" | "familia";
  name: string;
  units: number;
  price: number;
  pricePerUnit: number;
  highlight: boolean;
  tag: string | null;
  description: string;
  savingsLabel: string | null; // ex: "Economize R$ 2,00"
  image: string; // Nova propriedade para imagem do kit
}

export const kits: Kit[] = [
  {
    id: "basico",
    name: "Kit Básico",
    units: 10,
    price: 15.0,
    pricePerUnit: 1.5,
    highlight: false,
    tag: null,
    description: "Ideal para experimentar",
    savingsLabel: null,
    image: "/images/img-coxinha-1.png",
  },
  {
    id: "medio",
    name: "Kit Médio",
    units: 20,
    price: 28.0,
    pricePerUnit: 1.4,
    highlight: true,
    tag: "Mais popular",
    description: "Perfeito para dividir com a galera",
    savingsLabel: "R$ 0,10/un a menos",
    image: "/images/img-coxinha-2.png",
  },
  {
    id: "familia",
    name: "Kit Família",
    units: 30,
    price: 40.0,
    pricePerUnit: 1.33,
    highlight: false,
    tag: null,
    description: "Máxima economia por unidade",
    savingsLabel: "R$ 0,17/un a menos",
    image: "/images/img-coxinha-3.png",
  },
];
