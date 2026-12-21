  // src/components/ProductCard.tsx
  import { useState } from 'react'
  import type { Product, UpdateProductInput } from '../types/product'
  import { formatRupiah } from '../utils/format'
  import ProductEditForm from './ProductEditForm'
  import { Link } from 'react-router-dom'

  interface ProductCardProps {
    product: Product
    onDelete: (id: number) => Promise<void>
    onSave: (id: number, input: UpdateProductInput) => Promise<void>
  }

  function ProductCard({ product, onDelete, onSave }: ProductCardProps) {
    // State lokal untuk menentukan apakah kartu ini sedang dalam mode edit
    const [isEditing, setIsEditing] = useState<boolean>(false)
    const isOutOfStock = product.stock === 0

    async function handleDeleteClick() {
      const isConfirmed = window.confirm(
        `Apakah Anda yakin ingin menghapus "${product.name}"?`
      )
      if (isConfirmed) {
        await onDelete(product.id)
      }
    }

    // [KODE BARU 1] Letakkan tepat di bawah handleDeleteClick, sebelum return tampilan normal
    if (isEditing) {
      return (
        <article className="product-card">
          <h3>{product.name}</h3>
          <ProductEditForm
            product={product}
            onCancel={() => setIsEditing(false)}
            onSave={async (input) => {
              await onSave(product.id, input)
              setIsEditing(false)
            }}
          />
        </article>
      )
    }

    // TAMPILAN NORMAL KARTU
    return (
      <article className="product-card">
        <h3>
          <Link to={`/products/${product.id}`} style={{ textDecoration: 'none', color: '#2b6cb0' }}>
            {product.name}
          </Link>
        </h3>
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
          {/* [KODE BARU 2] Letakkan tombol Edit di dalam container tombol aksi, sebelum tombol Hapus */}
          <button type="button" onClick={() => setIsEditing(true)}>
            Edit
          </button>
          <button type="button" onClick={handleDeleteClick}>
            Hapus
          </button>
        </div>
      </article>
    )
  }

  export default ProductCard