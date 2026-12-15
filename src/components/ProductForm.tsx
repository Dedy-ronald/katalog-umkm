// src/components/ProductForm.tsx
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { CreateProductInput, ProductStatus } from '../types/product'

// Nilai input mentah dari elemen HTML form
interface FormValues {
  name: string
  description: string
  sku: string
  price: string
  stock: string
  status: ProductStatus
  merchant_name: string
}

const emptyValues: FormValues = {
  name: '',
  description: '',
  sku:'',
  price: '',
  stock: '',
  status: 'active',
  merchant_name: '',
}

// Fungsi konversi nilai teks HTML menjadi objek CreateProductInput yang siap kirim
function toInput(values: FormValues): CreateProductInput {
  return {
    name: values.name.trim(),
    description: values.description.trim(),
    sku: values.sku.trim(),
    // TODO 1: Konversikan price dan stock dari string ke number
    price: Number(values.price),
    stock: Number(values.stock),
    status: values.status,
    category_id: 1, // Kategori sementara diisi 1 (Kuliner), akan dinamis di Bulan 3
    merchant_name: values.merchant_name.trim(),
  }
}

interface ProductFormProps {
  onSubmit: (input: CreateProductInput) => Promise<void>
}

function ProductForm({ onSubmit }: ProductFormProps) {
  const [values, setValues] = useState<FormValues>(emptyValues)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      // TODO 2: Panggil prop onSubmit dengan data yang sudah dikonversi via toInput(values)
      await onSubmit(toInput(values))
      // Kosongkan form kembali setelah berhasil
      setValues(emptyValues)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Terjadi kendala saat menyimpan')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit} style={{ marginBottom: '32px' }}>
      <h2>Tambah Produk UMKM Baru</h2>

      <div>
        <label>
          Nama Produk:
          <input name="name" value={values.name} onChange={handleChange} required />
        </label>
      </div>

      <div>
        <label>
          Deskripsi:
          <textarea name="description" value={values.description} onChange={handleChange} />
        </label>
      </div>

      <div>
        <label>
          SKU:
          <input
            name="sku"
            value={values.sku}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div style={{ display: 'flex', gap: '16px' }}>
        <label style={{ flex: 1 }}>
          Harga (Rp):
          <input
            name="price"
            type="number"
            min="0"
            value={values.price}
            onChange={handleChange}
            required
          />
        </label>

        <label style={{ flex: 1 }}>
          Stok:
          <input
            name="stock"
            type="number"
            min="0"
            value={values.stock}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <div style={{ display: 'flex', gap: '16px' }}>
        <label style={{ flex: 1 }}>
          Status Publikasi:
          <select name="status" value={values.status} onChange={handleChange}>
            <option value="active">Aktif (Tersedia)</option>
            <option value="draft">Draft (Disimpan Sementara)</option>
          </select>
        </label>

        <label style={{ flex: 1 }}>
          Nama UMKM:
          <input
            name="merchant_name"
            value={values.merchant_name}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      {errorMessage !== null && <p role="alert" style={{ color: 'red' }}>{errorMessage}</p>}

      <button type="submit" disabled={isSubmitting} style={{ marginTop: '12px' }}>
        {isSubmitting ? 'Menyimpan ke Server...' : 'Simpan Produk'}
      </button>
    </form>
  )
}

export default ProductForm