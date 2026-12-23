// src/api/http.ts
import { API_URL } from '../config'
import { ApiError } from '../errors/ApiError'
import axios, { AxiosError, type AxiosRequestConfig } from "axios" 

export async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, init)

  // 1. Jika gagal, lemparkan ApiError dengan membawa nomor status HTTP
  if (!response.ok) {
    throw new ApiError(response.status, `Permintaan gagal dengan kode status ${response.status}`)
  }

  // 2. Tangani DELETE: status 204 No Content tidak memiliki isi data JSON
  if (response.status === 204) {
    return undefined as T
  }

  // 3. Untuk status 200/201, baca isi data JSON seperti biasa
  return (await response.json()) as T
}

const apiClient = axios.create({
    baseURL: API_URL,
    timeout: 10000,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      return Promise.reject(
        new ApiError(
          error.response.status,
          `Permintaan gagal dengan status ${error.response.status}`,
        ),
      );
    }

    return Promise.reject(error);
  },
);

export default async function request<T>(
  config: AxiosRequestConfig,
): Promise<T> {
  const response = await apiClient.request<T>(config);
  return response.data as T;
}