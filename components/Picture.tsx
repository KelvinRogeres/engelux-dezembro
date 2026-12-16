import type { Imagem } from '@/lib/data';
import { img } from '@/lib/asset';

/** <picture> com AVIF, WebP e JPG nas larguras geradas em public/assets/img. */
export default function Picture({ imagem, sizes, lazy = true }: { imagem: Imagem; sizes: string; lazy?: boolean }) {
  const set = (ext: string) => imagem.larguras.map((w) => `${img(`${imagem.base}-${w}.${ext}`)} ${w}w`).join(', ');
  const meio = imagem.larguras[Math.min(1, imagem.larguras.length - 1)];
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img src={img(`${imagem.base}-${meio}.jpg`)} srcSet={set('jpg')} sizes={sizes} width={imagem.w} height={imagem.h} alt={imagem.alt}
        loading={lazy ? 'lazy' : undefined} decoding="async" style={{ objectPosition: imagem.pos || '50% 50%' }} />
    </picture>
  );
}
