import { useEffect, useState } from "react";
import { Product } from "../types";
import { fetchMenu } from "../utils/api";

export function useMenu(categorySlug?: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMenu(categorySlug)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, [categorySlug]);

  return { products, loading };
}
