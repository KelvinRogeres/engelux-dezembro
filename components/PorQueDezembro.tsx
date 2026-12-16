import type { ReactNode } from 'react';
import { d } from './Brilho';

const MOTIVOS: { num: ReactNode; nome: string; txt: string }[] = [
  { num: <>13<small>º</small></>, nome: 'Seu 13º salário', txt: 'O esforço do ano inteiro pode virar parte da sua entrada.' },
  { num: 'FGTS', nome: 'O que você já construiu', txt: 'Dá para usar na compra, se você tiver direito.**' },
  { num: 'PLR', nome: 'Participação nos resultados', txt: 'Se a sua empresa paga, é um reforço para dar o passo.' },
  { num: 'Agora', nome: 'Última oportunidade', txt: 'Para garantir os valores da tabela 2026.' },
];

/** 02 · Por que dezembro: quatro motivos em grade 2×2 com a estrela no cruzamento. */
export default function PorQueDezembro() {
  return (
    <section className="secao dez" id="dezembro" aria-labelledby="titulo-dez">
      <div className="dez__conteudo">
        <div className="dez__intro">
          <p className="olho" data-rev="">Por que dezembro</p>
          <h2 className="titulo" id="titulo-dez" data-rev="" style={d(1)}>Seu novo ano pode começar em um <em>novo endereço.</em></h2>
          <p data-rev="" style={d(2)}>Algumas oportunidades de fim de ano podem ajudar você a dar o próximo passo rumo ao seu apê.</p>
        </div>
        <div className="motivos" data-rev="" style={d(1)}>
          <ul className="motivos__lista">
            {MOTIVOS.map((m) => (
              <li key={m.nome}>
                <p className="motivos__num">{m.num}</p>
                <p className="motivos__nome">{m.nome}</p>
                <p className="motivos__txt">{m.txt}</p>
              </li>
            ))}
          </ul>
          <svg className="brilho brilho--cobre" viewBox="-352 -264 704 528" aria-hidden="true" data-rev="">
            <use href="#estrela" className="brilho__estrela" />
          </svg>
        </div>
        <p className="dez__mais" data-rev="" style={d(2)}>E mais: <strong>condições especiais de dezembro</strong> em cada empreendimento. <em>Só neste mês.</em></p>
      </div>
    </section>
  );
}
