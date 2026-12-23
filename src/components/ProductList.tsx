import type { UpdateProductInput } from "../types/product";
import type { Product } from "../types/product";
import ProductCard from "./ProductCard";

interface ProductListProps {
  products: Product[];
  onDelete: (id: number) => Promise<void>;
  onSave: (id: number, input: UpdateProductInput) => Promise<void>;
}

function ProductList({ products, onDelete, onSave }: ProductListProps) {
  if (products.length === 0) {
    return (
      <p className="empty-message">
        Belum ada produk untuk ditampilkan
      </p>
    );
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDelete={onDelete}
          onSave={onSave}
        />
      ))}
    </div>
  );
}

export default ProductList;