// src/App.tsx
import { Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import ProductCounter from './components/ProductCounter';
import Timer from './components/Timer';
import UserProfile from './components/UserProfile';
import WindowSizeTracker from './components/WindowSizeTracker';
import MultiEffectComponent from './components/MultiEffectComponent';
import ProductsPage from './pages/ProductsPage';
import SimpleFormPreview from './components/SimpleFormPreview';
import ButtonClicker from './components/ButtonClicker';
import LinkPreventer from './components/LinkPreventer';
import NameForm from './components/NameForm';
import UncontrolledNameForm from './components/UncontrolledNameForm';
import ValidationForm from './components/ValidationForm';
import RegistrationForm from './components/RegistrationFom';
import { MerchantsPage } from './pages/MerchantsPage';
import ProductDetailPage from './pages/ProductDetailPage';

function AboutPage() {
  return (
    <div>
      <h2>Tentang Mini Katalog UMKM</h2>
      <p>Aplikasi kurasi produk lokal karya pengusaha UMKM Nusantara</p>
      <Link to="/">← Kembali ke Beranda</Link>
    </div>
  );
}

function SandboxPage() {
  const [currentUserId, setCurrentUserId] = useState(1);

  return (
    <div>
      <h2>Sandbox Komponen & Latihan</h2>

      <section style={{ marginTop: '2rem' }}>
        <MerchantsPage />
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <ProductCounter />
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <div>
          <h3>Aplikasi Profil Pengguna</h3>
          <UserProfile userId={currentUserId} />
          <button onClick={() => setCurrentUserId((prevId) => prevId + 1)}>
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

      <section>
        <SimpleFormPreview />
      </section>

      <section>
        <ButtonClicker />
      </section>

      <section>
        <LinkPreventer />
      </section>

      <section>
        <NameForm />
        <UncontrolledNameForm />
      </section>

      <section>
        <ValidationForm />
      </section>

      <section>
        <RegistrationForm />
      </section>
    </div>
  );
}

function App() {
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header style={{ marginBottom: '24px' }}>
        <h1>Katalog UMKM Nusantara</h1>
        <nav style={{ display: 'flex', gap: '16px' }}>
          <Link to="/">Daftar Produk</Link>
          <Link to="/about">Tentang Kami</Link>
          <Link to="/sandbox">Sandbox Latihan</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/sandbox" element={<SandboxPage />} />
        <Route
          path="*"
          element={
            <p>
              Halaman tidak ditemukan. <Link to="/">Kembali ke Katalog</Link>
            </p>
          }
        />
      </Routes>
    </main>
  );
}

export default App;