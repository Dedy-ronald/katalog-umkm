// src/pages/ProductsPage.tsx
import { useEffect, useState } from 'react'
import getProducts from '../api/products'
import ProductList from '../components/ProductList'
import type { Product } from '../types/product'

function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    async function loadData() {
      try {
        const data = await getProducts()
        if (!ignore) {
          setProducts(data)
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(error instanceof Error ? error.message : 'Terjadi kendala jaringan')
        }
      } finally {
        // TODO 1: Pastikan state loading diubah menjadi false baik sukses maupun gagal
        if (!ignore) {
          setIsLoading(false)
        }
      }
    }

    loadData()

    return () => {
      ignore = true
    }
  }, [])

  // TODO 2: Tampilkan pesan teks "Sedang memuat katalog..." jika isLoading bernilai true
  if (isLoading) {
    return <p className="loading-state">Sedang memuat data katalog UMKM...</p>
  }

  // TODO 3: Tampilkan pesan error dengan role="alert" jika errorMessage tidak null
  if (errorMessage !== null) {
    return <p role="alert" className="error-state">Gagal memuat produk: {errorMessage}</p>
  }

  // Tampilan ketika data berhasil didapatkan
  return (
    <section>
      <p>Menampilkan {products.length} produk dari server</p>
      <ProductList products={products} />
    </section>
  )
}

export default ProductsPage