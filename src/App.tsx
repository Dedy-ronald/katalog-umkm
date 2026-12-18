// src/App.tsx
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
import MerchantsPage from './pages/MerchantsPage';

function App() {
  const [currentUserId, setCurrentUserId] = useState(1);

  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Katalog UMKM Nusantara</h1>
      </header>

      <section style={{ marginTop: '2rem', marginBottom: '3rem' }}>
        <MerchantsPage />
      </section>

      <ProductsPage />

      <section style={{ marginBottom: '3rem' }}>
        <ProductCounter />
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <div>
          <h1>Aplikasi Profil Pengguna</h1>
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
    </main>
  );
}

export default App;
