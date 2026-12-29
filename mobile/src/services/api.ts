import type { Book, Loan } from '@/types';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

// Fonction commune à toutes les requêtes
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(API_URL + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.message ?? `Erreur HTTP ${response.status}`);
  }
  return response.status === 204 ? (undefined as T) : response.json();
}

export const getBooks = () => request<Book[]>('/books');
export const getBook = (id: string) => request<Book>(`/books/${id}`);
export const deleteBook = (id: string) => request<void>(`/books/${id}`, { method: 'DELETE' });
export const borrowBook = (bookId: string, borrower: string) =>
  request<Loan>('/loans', { method: 'POST', body: JSON.stringify({ bookId, borrower }) });
