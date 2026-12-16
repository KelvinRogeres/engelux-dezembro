import type { CSSProperties } from 'react';

/** Atraso de entrada em passos de 90 ms (usa a variável --d do CSS). */
export const d = (n: number) => ({ '--d': n }) as CSSProperties;

export const Seta = () => <svg className="seta" aria-hidden="true"><use href="#seta" /></svg>;
export const Icone = ({ id, tam = 16, viewBox }: { id: string; tam?: number; viewBox?: string }) => <svg width={tam} height={tam} viewBox={viewBox} aria-hidden="true"><use href={`#${id}`} /></svg>;

/** Estrela da campanha com o fio diagonal (base das ofertas). */
export const Base = () => (
  <div className="base" aria-hidden="true">
    <svg className="brilho" viewBox="-352 -264 704 528"><path className="brilho__fio" d="M0 0-2988 6000" /><use href="#estrela" className="brilho__estrela" /></svg>
  </div>
);
