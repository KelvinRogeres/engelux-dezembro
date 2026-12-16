/** Exportação estática: `npm run build` gera a pasta out/, que roda em qualquer hospedagem.
 *  NEXT_PUBLIC_BASE_PATH: subpasta onde a página é servida (ex.: /engelux-dezembro no GitHub Pages).
 *  Em domínio próprio na raiz, deixe vazio. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
