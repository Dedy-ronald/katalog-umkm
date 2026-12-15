// src/App.tsx
import { useEffect, useState } from 'react';
import { getMerchants } from './api/merchants';
import type { Merchant } from './types/merchant';
import { MerchantList } from './components/MerchantList';
import ProductCounter from './components/ProductCounter';
import Timer from './components/Timer';
import UserProfile from './components/UserProfile';
import WindowSizeTracker from './components/WindowSizeTracker';
import MultiEffectComponent from './components/MultiEffectComponent';
import ProductsPage from './pages/ProductsPage';
import SimpleFormPreview from './components/SimpleFormPreview';
{ /* import FetchDataComponent from './components/FetchDataComponent';
import AxiosDataComponent from './components/AxiosDataComponent';
import AsyncAwaitInEffect from './components/AsyncAwaitInEffect';
import AbortFetchComponent from './components/AbortFetchComponent';
import UserListManipulated from './components/UserListManipulated'; */}
import ButtonClicker from './components/ButtonClicker';
import LinkPreventer from './components/LinkPreventer';
import NameForm from './components/NameForm';
import UncontrolledNameForm from './components/UncontrolledNameForm';
import ValidationForm from './components/ValidationForm';
import RegistrationForm from './components/RegistrationFom';
import { MerchantForm } from './components/MerchantForm';
import { MerchantsPage } from './pages/MerchantsPage';

function App() {
  const [currentUserId, setCurrentUserId] = useState(1);
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [isLoadingMerchants, setIsLoadingMerchants] = useState<boolean>(true);
  const [merchantsError, setMerchantsError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadMerchants() {
      try {
        const data = await getMerchants();
        if (!ignore) {
          setMerchants(data);
        }
      } catch (error) {
        if (!ignore) {
          setMerchantsError(
            error instanceof Error ? error.message : 'Gagal memuat data mitra UMKM'
          );
        }
      } finally {
        if (!ignore) {
          setIsLoadingMerchants(false);
        }
      }
    }

    loadMerchants();

    return () => {
      ignore = true;
    };
  }, []);

  const handleAddMerchant = (newMerchantData: Omit<Merchant, 'id'>) => {
    const newMerchant: Merchant = {
      ...newMerchantData,
      id: Date.now(),
    };

    setMerchants((prev) => [...prev, newMerchant]);
  };

  const openCount = merchants.filter((merchant) => merchant.is_open).length;

  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Katalog UMKM Nusantara</h1>
      </header>

      <ProductsPage />

      <section style={{ marginTop: '3rem' }}>
        <h2>Direktori Mitra UMKM</h2>
        <p className="merchant-summary">
          Menampilkan {merchants.length} mitra ({openCount} sedang buka)
        </p>

        <MerchantForm onSubmitMerchant={handleAddMerchant} />

        {isLoadingMerchants && <p>Sedang memuat data mitra UMKM...</p>}
        {merchantsError && <p role="alert">Gagal memuat mitra: {merchantsError}</p>}
        {!isLoadingMerchants && !merchantsError && (
          <MerchantList merchants={merchants} />
        )}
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

      <section>
        <SimpleFormPreview />
      </section>

      { /* <section>
        <FetchDataComponent />
        <AxiosDataComponent />
        <AsyncAwaitInEffect />
        <AbortFetchComponent /> 
        <UserListManipulated />
      </section> */}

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

      <section>
        <MerchantsPage />
      </section>
    </main>
  );
}

export default App;