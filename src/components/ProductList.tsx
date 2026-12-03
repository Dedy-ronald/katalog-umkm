// src/components/ProductList.tsx
import type { Product } from '../types/product'
import ProductCard from './ProductCard'

interface ProductListProps {
    products: Product[]
}

export default function ProductList({ products }: ProductListProps) {
    // 1. Tangani kondisi jika daftar produk kosong (Empty State)
    if (products.length === 0) {
        return <p className="empty-message">Belum ada produk untuk ditampilkan.</p>
    }

    // 2. Lakukan perulangan list rendering dengan .map()
    return (
        <div className="product-list">
            {products.map((product) => (
                // ATURAN PENTING: Atribut 'key' wajib ada dan harus unik!
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    )
}
