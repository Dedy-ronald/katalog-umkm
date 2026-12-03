// src/utils/format.ts

// Mengubah angka 18000 menjadi format standar "Rp 18.000"
export function formatRupiah(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(amount)
}
