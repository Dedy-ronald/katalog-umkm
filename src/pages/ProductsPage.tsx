// src/pages/ProductsPage.tsx
import { useEffect, useState } from 'react'
import { deleteProduct, updateProduct, getProducts, createProduct } from '../api/products'
import type { UpdateProductInput } from '../types/product'
import ProductList from '../components/ProductList'
import type { CreateProductInput, Product } from '../types/product'
import ProductForm from '../components/ProductForm'

function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const data = await getProducts()
        if (!ignore) {
          setProducts(data);
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(
            error instanceof Error ? error.message : 'Terjadi kendala jaringan'
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadData();

    return () => {
      ignore = true
    }
  }, [])

  async function handleCreateProduct(input: CreateProductInput) {
    // 1. Kirim ke server lewat HTTP POST
    const newProduct = await createProduct(input)

    // 2. Perbarui state lokal secara instan (tanpa reload)
    setProducts((currentProducts) => [...currentProducts, newProduct])
  }

  async function handleDeleteProduct(id: number) {
    try {
      // 1. Panggil server untuk menghapus di database json-server
      await deleteProduct(id)

      // 2. Buang produk dari daftar state lokal secara immutable (.filter)
      setProducts((current) => current.filter((product) => product.id !== id))
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Gagal menghapus produk')
    }
  }

  async function handleSaveProduct(id: number, input: UpdateProductInput) {
    // 1. Kirim perubahan PATCH ke server
    const updatedProduct = await updateProduct(id, input)

    // 2. Perbarui state lokal menggunakan jurus .map()
    setProducts((current) =>
      current.map((product) => (product.id === id ? updatedProduct : product))
    )
  }

  if (isLoading) {
    return <p className="loading-state">Sedang memuat data katalog UMKM...</p>;
  }

  if (errorMessage !== null) {
    return (
      <p role="alert" className="error-state">
        Gagal memuat produk: {errorMessage}
      </p>
    );
  }

  return (
    <section>
      <ProductForm onSubmit={handleCreateProduct} />
      <hr style={{ margin: '24px 0', border: 'none', borderTop: '1px solid #e2e8f0' }} />
      <p>Menampilkan {products.length} produk dari server</p>
      <ProductList
        products={products}
        onDelete={handleDeleteProduct}
        onSave={handleSaveProduct}
      />
    </section>
  );
}

export default ProductsPage;
