// src/components/ProductCard.tsx
import type { Product } from '../types/product'
import { formatRupiah } from '../utils/format'

interface ProductCardProps {
  product: Product
  onDelete: (id: number) => Promise<void>
}

function ProductCard({ product, onDelete }: ProductCardProps) {
  const isOutOfStock = product.stock === 0

  async function handleDeleteClick() {
    const isConfirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus "${product.name}"?`
    )
    if (isConfirmed) {
      await onDelete(product.id)
    }
  }

  return (
    <article className="product-card">
      <h3>{product.name}</h3>
      {product.status === 'draft' && <span className="badge">Draft</span>}
      <p>{product.description}</p>

      {/* Tampilkan harga terformat */}
      <p>
        <strong>{formatRupiah(product.price)}</strong>
      </p>

      {/* Terapkan dynamic class dan teks stok bersyarat */}
      <p className={isOutOfStock ? 'stock-warning' : ''}>
        {isOutOfStock ? 'Stok habis' : `Stok: ${product.stock}`}
      </p>

      <p>
        <small>UMKM: {product.merchant_name}</small>
      </p>
      <p className="product-sku">
        <small>Kode SKU: {product.sku}</small>
      </p>

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        <button type="button" onClick={handleDeleteClick}>
          Hapus
        </button>
      </div>
    </article>
  )
}

export default ProductCard