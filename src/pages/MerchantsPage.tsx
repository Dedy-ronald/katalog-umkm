// src/pages/ProductsPage.tsx
import { useEffect, useState } from 'react';
import {
  createMerchant,
  deleteMerchant,
  getMerchants,
  updateMerchant,
} from '../api/merchants';
import type { UpdateMerchantInput } from '../api/merchants';
import type { CreateMerchantInput, Merchant } from '../types/merchant';
import { MerchantCreateForm } from '../components/MerchantCreateForm';
import { MerchantList } from '../components/MerchantList';

function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // State form tambah mitra (Create)
  const [isCreating, setIsCreating] = useState<boolean>(false);

  // State Tahap 3: Filter status & daftar ID favorit
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('semua');
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  // Tahap 2: Ambil data mitra dari server
  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const data = await getProduct();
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
      ignore = true;
    };
  }, []);

  // Tambah mitra baru via POST lalu sisipkan ke state lokal secara immutable
  async function handleCreateMerchant(input: CreateMerchantInput) {
    const createdMerchant = await createMerchant(input);
    setMerchants((current) => [createdMerchant, ...current]);
    setIsCreating(false);
  }

  // Fungsi toggle favorit secara immutable (tanpa .push)
  function handleToggleFavorite(id: number) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  }

  // Hapus mitra di server lalu buang dari state lokal (.filter)
  async function handleDeleteMerchant(id: number) {
    try {
      await deleteMerchant(id);
      setMerchants((current) =>
        current.filter((merchant) => merchant.id !== id)
      );
      setFavoriteIds((prev) => prev.filter((favId) => favId !== id));
    } catch (error) {
      alert(
        error instanceof Error ? error.message : 'Gagal menghapus data mitra.'
      );
    }
  }

  // Edit mitra via PATCH lalu ganti item terkait di state lokal (.map)
  async function handleSaveMerchant(id: number, input: UpdateMerchantInput) {
    const updatedMerchant = await updateMerchant(id, input);
    setMerchants((current) =>
      current.map((merchant) =>
        merchant.id === id ? updatedMerchant : merchant
      )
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
    <main>
      <h1>Direktori Mitra UMKM</h1>

      <div className="page-actions">
        <button
          type="button"
          onClick={() => setIsCreating((prev) => !prev)}
        >
          {isCreating ? 'Tutup Form' : '+ Tambah Mitra'}
        </button>
      </div>

      {isCreating && (
        <MerchantCreateForm
          onCreate={handleCreateMerchant}
          onCancel={() => setIsCreating(false)}
        />
      )}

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
        onDelete={handleDeleteMerchant}
        onSave={handleSaveMerchant}
      />
      <p>Menampilkan {products.length} produk dari server</p>
      <ProductList products={products} />
    </section>
  );
}
