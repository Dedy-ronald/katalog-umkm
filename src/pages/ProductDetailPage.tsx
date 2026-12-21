// src/pages/ProductDetailPage.tsx
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct } from '../api/products'
import { ApiError } from '../errors/ApiError'
import type { Product } from '../types/product'
import { formatRupiah } from '../utils/format'

function ProductDetailPage() {
  // 1. Ambil id dari parameter URL (selalu bertipe string)
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    async function loadProductDetail() {
      // Reset loading & error setiap kali id berubah (misal setelah kena 404 lalu pindah produk)
      setIsLoading(true)
      setErrorMessage(null)

      try {
        // Konversikan string id dari URL ke number dan pastikan bilangan bulat positif
        const productId = Number(id)

        if (!Number.isInteger(productId) || productId <= 0) {
          throw new Error('ID produk pada URL tidak valid')
        }

        const data = await getProduct(productId)
        if (!ignore) {
          setProduct(data)
        }
      } catch (error) {
        if (!ignore) {
          // TODO: Periksa apakah error merupakan ApiError dengan status 404
          if (error instanceof ApiError && error.status === 404) {
            setErrorMessage('Produk tidak ditemukan')
          } else if (error instanceof ApiError) {
            setErrorMessage(error.message)
          } else if (error instanceof Error) {
            setErrorMessage(error.message)
          } else {
            setErrorMessage('Terjadi kesalahan tak terduga saat memuat detail')
          }
        }
      } finally {
        if (!ignore) {
          setIsLoading(false)
        }
      }
    }

    loadProductDetail()

    return () => {
      ignore = true
    }
  }, [id]) // WAJIB mencantumkan [id] di sini!

  // Kondisi 1: Sedang memuat data
  if (isLoading) {
    return <p className="loading-state">Memuat detail produk...</p>
  }

  // Kondisi 2: Terjadi error atau produk tidak ada (misal akses /products/999)
  if (errorMessage !== null || product === null) {
    return (
      <div className="error-container" style={{ padding: '24px 0' }}>
        <p role="alert" style={{ color: '#e53e3e', fontWeight: 600 }}>
          {errorMessage ?? 'Produk tidak ditemukan'}
        </p>
        <Link to="/" style={{ display: 'inline-block', marginTop: '12px' }}>
          ← Kembali ke Katalog Utama
        </Link>
      </div>
    )
  }

  // Kondisi 3: Data produk berhasil ditemukan
  const isOutOfStock = product.stock === 0

  return (
    <article className="product-detail" style={{ maxWidth: '650px', padding: '16px 0' }}>
      <p>
        <Link to="/">← Kembali ke Katalog Utama</Link>
      </p>

      <h2>{product.name}</h2>
      {product.status === 'draft' && <span className="badge">Draft</span>}

      <p style={{ fontSize: '1.05rem', margin: '16px 0', color: '#4a5568' }}>
        {product.description}
      </p>

      <p style={{ fontSize: '1.25rem' }}>
        Harga: <strong>{formatRupiah(product.price)}</strong>
      </p>

      <p className={isOutOfStock ? 'stock-warning' : ''}>
        {isOutOfStock ? 'Stok produk ini sedang habis' : `Tersedia: ${product.stock} unit`}
      </p>

      <div style={{ marginTop: '20px', padding: '12px', background: '#f7fafc', borderRadius: '8px' }}>
        <p style={{ margin: 0 }}>
          <small>
            Diproduksi oleh: <strong>{product.merchant_name}</strong>
          </small>
        </p>
      </div>
    </article>
  )
}

export default ProductDetailPage