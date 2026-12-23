// src/components/ProductEditForm.tsx
import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Product } from '../types/product'
import type { UpdateProductInput } from '../types/product'

interface ProductEditFormProps {
  product: Product
  onSave: (input: UpdateProductInput) => Promise<void>
  onCancel: () => void
}

function ProductEditForm({ product, onSave, onCancel }: ProductEditFormProps) {
  const [price, setPrice] = useState<string>(String(product.price))
  const [stock, setStock] = useState<string>(String(product.stock))
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setErrorMessage(null)

    const parsedPrice = Number(price)
    const parsedStock = Number(stock)

    if (Number.isNaN(parsedPrice) || parsedPrice < 0 || Number.isNaN(parsedStock) || parsedStock < 0) {
      setErrorMessage('Harga dan stok harus berupa angka valid (>= 0).')
      setIsSubmitting(false)
      return
    }

    try {
      // Kirim hanya field yang diedit (PATCH)
      await onSave({
        price: parsedPrice,
        stock: parsedStock,
      })
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Gagal menyimpan perubahan')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="product-edit-form" onSubmit={handleSubmit}>
      <h4>Edit Harga & Stok</h4>

      <div>
        <label>
          Harga (Rp):
          <input
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </label>
      </div>

      <div>
        <label>
          Stok:
          <input
            type="number"
            min="0"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
        </label>
      </div>

      {errorMessage && <p role="alert" style={{ color: 'red' }}>{errorMessage}</p>}

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Menyimpan...' : 'Simpan'}
        </button>
        <button type="button" onClick={onCancel} disabled={isSubmitting}>
          Batal
        </button>
      </div>
    </form>
  )
}

export default ProductEditForm