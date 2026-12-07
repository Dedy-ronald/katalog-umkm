// src/App.tsx
import ProductList from './components/ProductList';
import { products } from './data/products';
import { merchants } from './data/merchants';
import { MerchantList } from './components/MerchantList';
import ProductCounter from './components/ProductCounter';


function App() {
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan {products.length} produk pilihan lokal</p>
      </header>

      {/* TODO: Render komponen ProductList dan kirimkan data products lewat props */}
      <ProductList products={products} />

      <section style={{ marginTop: '3rem' }}>
        <h2>Direktori Mitra UMKM</h2>
        <MerchantList merchants={merchants} />
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <ProductCounter />
      </section>
    </main>
  )
}

export default App