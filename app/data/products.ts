export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    image: "/headphones.jpg",
    description: "High-quality wireless headphones with noise cancellation."
  },
  {
    id: 2,
    name: "Smartphone",
    price: 699.99,
    image: "/phone.jpg",
    description: "Latest smartphone with advanced features."
  },
  {
    id: 3,
    name: "Laptop",
    price: 1299.99,
    image: "/laptop.jpg",
    description: "Powerful laptop for work and gaming."
  },
  {
    id: 4,
    name: "Tablet",
    price: 399.99,
    image: "/tablet.jpg",
    description: "Versatile tablet for entertainment and productivity."
  }
];