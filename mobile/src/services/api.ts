import type { Book } from '@/types';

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
