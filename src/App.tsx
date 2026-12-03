// src/App.tsx
import ProductList from './components/ProductList'
import { products } from './data/products'

function App() {
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan {products.length} produk pilihan lokal</p>
      </header>

      {/* TODO: Render komponen ProductList dan kirimkan data products lewat props */}
      <ProductList products={products} />
    </main>
  )
}

export default App