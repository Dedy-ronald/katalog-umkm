// src/App.tsx
import ProductList from './components/ProductList';
import { products } from './data/products';
import { merchants } from './data/merchants';
import { MerchantList } from './components/MerchantList';
import ProductCounter from './components/ProductCounter';
import Timer from './components/Timer';
import UserProfile from './components/UserProfile';
import { useState } from 'react';
import WindowSizeTracker from './components/WindowSizeTracker';
import MultiEffectComponent from './components/MultiEffectComponent';


function App() {
  const [currentUserId, setCurrentUserId] = useState(1);
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan {products.length} produk pilihan lokal</p>
      </header>

      {/* TODO: Render komponen ProductList dan kirimkan data products lewat props */}
      <ProductList/>

      <section style={{ marginTop: '3rem' }}>
        <h2>Direktori Mitra UMKM</h2>
        <MerchantList merchants={merchants} />
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <ProductCounter />
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <div>
          <h1>Aplikasi Profil Pengguna</h1>
          <UserProfile userId={currentUserId} />
          <button onClick={() => setCurrentUserId(prevId => prevId + 1)}>
            Lihat Pengguna Berikutnya
          </button>
        </div>
        <Timer />
      </section>
      <section>
        <WindowSizeTracker />
      </section>
      <section>
        <MultiEffectComponent />
      </section>
    </main>
  )
}

export default App