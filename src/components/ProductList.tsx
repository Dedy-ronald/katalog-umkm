import { useEffect, useState } from "react";
import type { Product } from "../types/product";
import ProductCard from "./ProductCard";
import { API_URL } from "../config";

function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function fetchProducts() {
      try {
        const response = await fetch(`${API_URL}/products`);
        const data: Product[] = await response.json();

        if (!ignore) {
          setProducts(data);
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage("Gagal memuat data");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      ignore = true;
    };
  }, []);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (products.length === 0) {
    return (
      <p className="empty-message">
        {errorMessage ? errorMessage : "Belum ada produk untuk ditampilkan"}
      </p>
    );
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;