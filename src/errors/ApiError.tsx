// src/errors/ApiError.ts

// Class error khusus yang membawa nomor kode status HTTP dari server
export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}   