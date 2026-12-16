import { img } from '@/lib/asset';
import { Base, d } from './Brilho';
import LeadPanel from './LeadPanel';

const WS = [700, 1100, 1672];
const set = (ext: string) => WS.map((w) => `${img(`olhar-${w}.${ext}`)} ${w}w`).join(', ');
const SIZES = '(min-width: 1240px) 90vw, 150vw';

/** 04 · Fechamento: segunda chance de cadastro, com o mesmo formulário sincronizado. */
export default function Fechamento() {
  return (
    <section className="secao fim" id="fechamento" aria-labelledby="titulo-fim">
      <div className="fim__luz" aria-hidden="true" />
      <div className="fim__foto">
        <picture>
          <source type="image/avif" srcSet={set('avif')} sizes={SIZES} />
          <source type="image/webp" srcSet={set('webp')} sizes={SIZES} />
          <img data-px=".1" src={img('olhar-1100.jpg')} srcSet={set('jpg')} sizes={SIZES} width={1672} height={941} alt="Close de um olhar castanho refletindo luzes douradas." loading="lazy" decoding="async" />
        </picture>
      </div>
      <svg className="brilho brilho--branco brilho--fim" viewBox="-352 -264 704 528" aria-hidden="true" data-rev="">
        <rect className="brilho__luz" x="0" y="-2" width="900" height="4" fill="url(#luz)" />
        <use href="#estrela" className="brilho__estrela" />
      </svg>
      <div className="fim__texto">
        <h2 className="titulo" id="titulo-fim" data-rev="">O próximo capítulo da sua história <em>começa agora.</em></h2>
        <p data-rev="" style={d(1)}>Conte para a gente o que você procura e conheça as condições de dezembro para conquistar seu apê Engelux.</p>
        <Base />
      </div>
      <div className="fim__form" id="cadastro-final" data-rev="" style={d(1)}>
        <svg className="brilho brilho--form" style={{ color: 'var(--branco)' }} viewBox="-352 -264 704 528" aria-hidden="true">
          <use href="#estrela" className="brilho__estrela" />
        </svg>
        <LeadPanel nome="final" rotulo="Quero dar o primeiro passo" titulo={<>Conte o que você <em>procura.</em></>}
          sub="Preencha e receba as condições de dezembro. Se você já começou lá em cima, seus dados estão aqui." />
      </div>
    </section>
  );
}
