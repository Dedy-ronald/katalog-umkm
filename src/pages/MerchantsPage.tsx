import { useEffect, useState } from 'react';
import { getMerchants } from '../api/merchants';
import type { Merchant } from '../types/merchant';
import { MerchantList } from '../components/MerchantList';

type StatusFilter = 'semua' | 'buka' | 'tutup';

export function MerchantsPage() {
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // State Tahap 3: Filter status & daftar ID favorit
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('semua');
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  // Tahap 2: Ambil data mitra dari server
  useEffect(() => {
    let ignore = false;

    async function loadMerchants() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const data = await getMerchants();
        if (!ignore) {
          setMerchants(data);
        }
      } catch (err) {
        if (!ignore) {
          const message =
            err instanceof Error ? err.message : 'Gagal memuat data mitra.';
          setErrorMessage(message);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadMerchants();

    return () => {
      ignore = true;
    };
  }, []);

  // Fungsi toggle favorit secara immutable (tanpa .push)
  function handleToggleFavorite(id: number) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  }

  // Derived state: dihitung langsung saat render (bukan state kedua)
  const filteredMerchants = merchants.filter((merchant) => {
    if (statusFilter === 'buka') return merchant.is_open;
    if (statusFilter === 'tutup') return !merchant.is_open;
    return true;
  });

  // Tahap 4: Efek samping judul tab browser dinamis
  useEffect(() => {
    document.title = `Direktori Mitra (${filteredMerchants.length})`;

    return () => {
      document.title = 'Katalog UMKM';
    };
  }, [filteredMerchants.length]);

  if (isLoading) {
    return <p>Sedang memuat data mitra...</p>;
  }

  if (errorMessage) {
    return <p role="alert">{errorMessage}</p>;
  }

  return (
    <main>
      <h1>Direktori Mitra UMKM</h1>

      <div className="filter-group">
        <button
          type="button"
          className={statusFilter === 'semua' ? 'active' : ''}
          onClick={() => setStatusFilter('semua')}
        >
          Semua
        </button>
        <button
          type="button"
          className={statusFilter === 'buka' ? 'active' : ''}
          onClick={() => setStatusFilter('buka')}
        >
          Buka
        </button>
        <button
          type="button"
          className={statusFilter === 'tutup' ? 'active' : ''}
          onClick={() => setStatusFilter('tutup')}
        >
          Tutup
        </button>
      </div>

      <p>Favorit: {favoriteIds.length} mitra</p>

      <MerchantList
        merchants={filteredMerchants}
        favoriteIds={favoriteIds}
        onToggleFavorite={handleToggleFavorite}
      />
    </main>
  );
}
