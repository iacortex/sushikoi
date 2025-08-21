export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Product {
  id: number;
  name: string;
  description?: string | null;
  price: number;
  image?: string | null;
  category: string;
}
