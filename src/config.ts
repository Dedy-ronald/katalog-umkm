// Bulan 2-3 memakai mock API lokal (port 3001). Bulan 4 diganti alamat NestJS lewat .env
export const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';