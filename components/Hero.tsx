import { img } from '@/lib/asset';
import { Base, d, Seta } from './Brilho';
import CtaLink from './CtaLink';
import LeadPanel from './LeadPanel';

const set = (base: string, ws: number[], ext: string) => ws.map((w) => `${img(`${base}-${w}.${ext}`)} ${w}w`).join(', ');
const MOB = [640, 1000], DESK = [800, 1200, 1780];
const SIZES = '(min-width: 1240px) 180vh, 140vw';

/** 01 · Hero: foto do KV, título, oferta e o primeiro formulário. */
export default function Hero() {
  return (
    <section className="hero" id="topo" aria-labelledby="titulo-hero">
      {/* a foto é o maior elemento da dobra: pré-carrega só o formato moderno */}
      <link rel="preload" as="image" type="image/avif" media="(max-width: 759px)" imageSrcSet={set('hero-m', MOB, 'avif')} imageSizes="125vw" fetchPriority="high" />
      <link rel="preload" as="image" type="image/avif" media="(min-width: 760px)" imageSrcSet={set('hero', DESK, 'avif')} imageSizes={SIZES} fetchPriority="high" />

      <div className="hero__luz" aria-hidden="true" />
      <picture className="hero__foto" data-px=".14" data-px-ref="topo">
        <source media="(max-width: 759px)" type="image/avif" srcSet={set('hero-m', MOB, 'avif')} sizes="125vw" />
        <source media="(max-width: 759px)" type="image/webp" srcSet={set('hero-m', MOB, 'webp')} sizes="125vw" />
        <source media="(max-width: 759px)" srcSet={set('hero-m', MOB, 'jpg')} sizes="125vw" />
        <source type="image/avif" srcSet={set('hero', DESK, 'avif')} sizes={SIZES} />
        <source type="image/webp" srcSet={set('hero', DESK, 'webp')} sizes={SIZES} />
        <img src={img('hero-1200.jpg')} srcSet={set('hero', DESK, 'jpg')} sizes={SIZES} width={1780} height={941} alt="Mulher sorrindo e olhando para o alto, com luzes douradas ao fundo." fetchPriority="high" decoding="async" />
      </picture>
      <div className="hero__brasa" aria-hidden="true" data-px="-.06" data-px-ref="topo" />

      <div className="hero__grade">
        <div className="hero__texto">
          <svg className="brilho brilho--branco brilho--a" viewBox="-352 -264 704 528" aria-hidden="true" data-rev="" data-px="-.07" data-px-ref="topo">
            <rect className="brilho__luz" x="0" y="-2" width="900" height="4" fill="url(#luz)" />
            <use href="#estrela" className="brilho__estrela" />
          </svg>
          <h1 className="lockup" id="titulo-hero" data-rev="">
            <span className="lockup__1"><span className="lockup__tem">Tem</span> <em>conquistas</em></span>
            <span className="lockup__2">que fazem a vida inteira</span>
            <span className="lockup__3"><em>brilhar.</em></span>
          </h1>
          <p className="hero__apoio" data-rev="" style={d(2)}>Esta é a última oportunidade de aproveitar a tabela de 2026 e dar o primeiro passo para conquistar seu apartamento Engelux.</p>
          <div className="hero__oferta" data-rev="" style={d(3)}>
            <div className="oferta">
              <div>
                <p className="oferta__rot">Descontos de até</p>
                <p className="oferta__valor">R$ 18 mil<sup>*</sup></p>
              </div>
              <div>
                <p className="oferta__rot">Última oportunidade</p>
                <p className="oferta__tab">Tabela 2026</p>
              </div>
            </div>
            <Base />
            <p className="oferta__nota">*Desconto máximo no Terranoá (Lapa), em unidades selecionadas. <a href="#condicoes">Veja as condições</a>.</p>
          </div>
          {/* só aparece no tablet: no celular o formulário já está na dobra e no desktop fica ao lado */}
          <CtaLink qual="hero" className="btn btn--luz" rev style={d(4)}>Quero conhecer as condições <Seta /></CtaLink>
        </div>

        <div className="hero__form" id="cadastro" data-rev="" style={d(2)}>
          <svg className="brilho brilho--form" style={{ color: 'var(--branco)' }} viewBox="-352 -264 704 528" aria-hidden="true">
            <use href="#estrela" className="brilho__estrela" />
          </svg>
          <LeadPanel nome="hero" titulo={<>Vamos encontrar seu <em>novo&nbsp;apê?</em></>} sub="Cadastre-se para receber as condições especiais de dezembro." />
        </div>
      </div>
    </section>
  );
}
