// src/components/ProductCard.tsx
import type { Product } from '../types/product'
import { formatRupiah } from '../utils/format'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.stock === 0

  return (
    <article className="product-card">
      <h3>{product.name}</h3>
      {product.status === 'draft' && <span className="badge">Draft</span>}
      <p>{product.description}</p>

      {/* Tampilkan harga terformat */}
      <p>
        <strong>{formatRupiah(product.price)}</strong>
      </p>

      {/* TODO: Terapkan dynamic class dan teks stok bersyarat */}
      <p className={isOutOfStock ? 'stock-warning' : ''}>
        {isOutOfStock ? 'Stok habis' : `Stok: ${product.stock}`}
      </p>

      <p>
        <small>UMKM: {product.merchant_name}</small>
      </p>
      <p className="product-sku">
        <small>Kode SKU: {product.sku}</small>
      </p>
    </article>
  )
}

export default ProductCard