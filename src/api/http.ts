// src/api/http.ts
import { API_URL } from '../config'

// Versi sederhana pembungkus fetch:
export default async function fetchJson<T>(
  path: string, 
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, init)

  // Cek apakah status HTTP berada di rentang sukses (200-299)
  if (!response.ok) {
    throw new Error(`Permintaan gagal dengan kode status ${response.status}`)
  }

  return (await response.json()) as T
}