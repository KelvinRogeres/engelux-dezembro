/** Caminho de imagem respeitando a subpasta de publicação (NEXT_PUBLIC_BASE_PATH). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const img = (arquivo: string) => `${BASE}/assets/img/${arquivo}`;
