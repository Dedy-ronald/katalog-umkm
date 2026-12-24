import { useState } from 'react';
import { Link, NavLink, Outlet, Route, Routes, useParams } from 'react-router-dom';
import ProductsPage from './pages/ProductsPage';
import { MerchantsPage } from './pages/MerchantsPage';
import ProductCounter from './components/ProductCounter';
import Timer from './components/Timer';
import UserProfile from './components/UserProfile';
import WindowSizeTracker from './components/WindowSizeTracker';
import MultiEffectComponent from './components/MultiEffectComponent';
import SimpleFormPreview from './components/SimpleFormPreview';
import ButtonClicker from './components/ButtonClicker';
import LinkPreventer from './components/LinkPreventer';
import NameForm from './components/NameForm';
import UncontrolledNameForm from './components/UncontrolledNameForm';
import ValidationForm from './components/ValidationForm';
import RegistrationForm from './components/RegistrationForm';

function LabPage() {
  const [currentUserId, setCurrentUserId] = useState(1);

  return (
    <>
      <ProductsPage />
      <section style={{ marginTop: '3rem' }}><MerchantsPage /></section>
      <section style={{ marginBottom: '3rem' }}><ProductCounter /></section>
      <section style={{ marginBottom: '3rem' }}>
        <h2>Aplikasi Profil Pengguna</h2>
        <UserProfile userId={currentUserId} />
        <button onClick={() => setCurrentUserId((prev) => prev + 1)}>
          Lihat Pengguna Berikutnya
        </button>
        <Timer />
      </section>
      <section><WindowSizeTracker /></section>
      <section><MultiEffectComponent /></section>
      <section><SimpleFormPreview /></section>
      <section><ButtonClicker /></section>
      <section><LinkPreventer /></section>
      <section>
        <NameForm />
        <UncontrolledNameForm />
      </section>
      <section><ValidationForm /></section>
      <section><RegistrationForm /></section>
    </>
  );
}

function ProductDetail() {
  const { productId } = useParams();
  return <h2>Detail Produk: {productId}</h2>;
}

// Komponen detail merchant tanpa file baru
function MerchantDetail() {
  const { merchantId } = useParams();
  return (
    <section>
      <h2>Detail Merchant: {merchantId}</h2>
      <p>
        <Link to="/merchants">← Kembali ke Daftar Merchant</Link>
      </p>
    </section>
  );
}

function DashboardLayout() {
  return (
    <section>
      <h2>Dashboard</h2>
      <nav style={{ display: 'flex', gap: '12px' }}>
        <Link to="profile">Profil</Link>
        <Link to="settings">Pengaturan</Link>
      </nav>
      <hr />
      <Outlet />
    </section>
  );
}

function App() {
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Katalog UMKM Nusantara</h1>
        <nav style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <NavLink
            to="/"
            style={({ isActive }) => ({
              fontWeight: isActive ? 'bold' : 'normal',
              textDecoration: isActive ? 'underline' : 'none',
            })}
          >
            Beranda
          </NavLink>
          <NavLink to="/about">Tentang</NavLink>
          <NavLink to="/contact">Kontak</NavLink>
          <NavLink to="/products/1">Produk 1</NavLink>
          <NavLink to="/merchants">Merchant</NavLink>
          <NavLink to="/merchants/1">Merchant 1</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/lab">Latihan Lama</NavLink>
        </nav>
      </header>
      <hr />

      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/about" element={<h2>Tentang Kami</h2>} />
        <Route path="/contact" element={<h2>Hubungi Kami</h2>} />
        <Route path="/products/:productId" element={<ProductDetail />} />
        <Route path="/merchants" element={<MerchantsPage />} />
        <Route path="/merchants/:merchantId" element={<MerchantDetail />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<p>Pilih menu di atas.</p>} />
          <Route path="profile" element={<h3>Profil Pengguna</h3>} />
          <Route path="settings" element={<h3>Pengaturan Akun</h3>} />
        </Route>
        <Route path="/lab" element={<LabPage />} />
        <Route path="*" element={<h2>404 - Halaman Tidak Ditemukan</h2>} />
      </Routes>
    </main>
  );
}

export default App;