export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

export const products: Product[] = [
  {
    id: "ivory-linen-tee",
    name: "Ivory linen tee",
    price: 1450,
    image: "/images/products/ivory-linen-tee.jpg",
  },
  {
    id: "sky-band-collar-shirt",
    name: "Sky band collar shirt",
    price: 1850,
    image: "/images/products/sky-band-collar-shirt.jpg",
  },
  {
    id: "slate-henley",
    name: "Slate henley",
    price: 1550,
    image: "/images/products/slate-henley.jpg",
  },
  {
    id: "cloud-button-shirt",
    name: "Cloud button shirt",
    price: 1750,
    image: "/images/products/cloud-button-shirt.jpg",
  },
  {
    id: "everyday-tote",
    name: "Everyday tote",
    price: 950,
    image: "/images/products/everyday-tote.jpg",
  },
  {
    id: "grey-cable-knit",
    name: "Grey cable knit",
    price: 2650,
    image: "/images/products/grey-cable-knit.jpg",
  },
  {
    id: "amber-wool-sweater",
    name: "Amber wool sweater",
    price: 2850,
    image: "/images/products/amber-wool-sweater.jpg",
  },
  {
    id: "leather-sandals",
    name: "Leather sandals",
    price: 2200,
    image: "/images/products/leather-sandals.jpg",
  },
];
