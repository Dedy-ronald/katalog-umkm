import { useEffect, useState } from 'react';
import { getMerchants } from '../api/merchants';
import type { Merchant } from '../types/merchant';
import { MerchantList } from '../components/MerchantList'; // atau import MerchantList from ... jika export default

export function MerchantsPage() {
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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

  if (isLoading) {
    return <p>Sedang memuat data mitra...</p>;
  }

  if (errorMessage) {
    return <p role="alert">{errorMessage}</p>;
  }

  return (
    <main>
      <h1>Direktori Mitra UMKM</h1>
      <MerchantList merchants={merchants} />
    </main>
  );
}
