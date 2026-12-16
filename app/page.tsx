import { d } from '@/components/Brilho';
import { img } from '@/lib/asset';
import BarraFixa from '@/components/BarraFixa';
import Condicoes from '@/components/Condicoes';
import Efeitos from '@/components/Efeitos';
import Empreendimentos from '@/components/Empreendimentos';
import Faixa from '@/components/Faixa';
import Fechamento from '@/components/Fechamento';
import Hero from '@/components/Hero';
import LeadProvider from '@/components/LeadProvider';
import PorQueDezembro from '@/components/PorQueDezembro';
import SiteFooter from '@/components/SiteFooter';
import Sprite from '@/components/Sprite';

export default function Page() {
  return (
    <LeadProvider>
      <a className="pular" href="#cadastro">Ir para o cadastro</a>
      <Faixa />
      <Sprite />

      <header className="topo">
        <img className="topo__logo" src={img('engelux-branco.svg')} width={167} height={26} alt="Engelux" />
        <p className="topo__selo">Dezembro 2026 · O brilho de uma <em>conquista</em></p>
      </header>

      <main>
        <Hero />
        <PorQueDezembro />
        {/* 03 · Empreendimentos participantes (lib/data.ts) */}
        <section className="secao emps" id="empreendimentos" aria-labelledby="titulo-emps">
          <div className="emps__cab">
            <p className="olho" data-rev="">Empreendimentos participantes</p>
            <h2 className="titulo" id="titulo-emps" data-rev="" style={d(1)}>Em qual endereço começa a sua <em>próxima conquista?</em></h2>
            <p data-rev="" style={d(2)}>Escolha o que mais combina com você. A gente apresenta as plantas, os valores e faz a simulação sem custo.</p>
          </div>
          <div className="emps__lista"><Empreendimentos /></div>
        </section>
        <Fechamento />
      </main>

      <Condicoes />
      <SiteFooter />
      <BarraFixa />
      <Efeitos />
    </LeadProvider>
  );
}
