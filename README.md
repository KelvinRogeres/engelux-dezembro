# Engelux · LP Dezembro 2026 · "O brilho de uma conquista" (Next.js)

Landing page de captação da campanha de dezembro. Next.js 15 (App Router), React 19 e TypeScript, com **exportação estática**: o build gera HTML, CSS e JS prontos em `out/`, sem servidor Node em produção.

Esta é a versão em Next.js da página que está em HTML puro na branch `main`. O visual e o comportamento são os mesmos.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # gera out/
npm run start      # serve out/ localmente
npm run typecheck
```

Requer Node 18.18 ou mais novo.

## Configurar para produção

Copie `.env.example` para `.env.local` e preencha. As variáveis são lidas em `lib/config.ts`.

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_LEAD_ENDPOINT` | URL do CRM que recebe o lead. **Vazia = modo demonstração** (envio simulado, aviso na tela, evento `demo_lead_simulado` no lugar de `generate_lead`). |
| `NEXT_PUBLIC_GTM_ID` | Carrega o GTM. Vazia, os eventos ficam só em `window.dataLayer`. |
| `NEXT_PUBLIC_CAMPANHA_FIM` | `AAAA-MM-DD`. Liga "Faltam N dias" na faixa e esconde a faixa depois do fim. |
| `NEXT_PUBLIC_SITE_URL` | Endereço final, para as URLs absolutas do Open Graph. |
| `NEXT_PUBLIC_BASE_PATH` | Subpasta de publicação (ex.: `/engelux-dezembro`). Vazia na raiz do domínio. |
| `NEXT_PUBLIC_INDEXAR` | `true` tira o `noindex`. Só no domínio final. |

Outros ajustes ficam direto em `lib/config.ts`: cabeçalhos do endpoint (`LEAD_HEADERS`), adaptação do payload ao CRM (`mapPayload`), modo de consentimento (`'checkbox'` ou `'aviso'`), textos da faixa e `MOSTRAR_PRECO`.

Como a exportação é estática, as variáveis entram no build. Mudou a variável, rode o build de novo.

## Estrutura

```
app/
  layout.tsx        metadados, Open Graph, noindex, CSS global
  page.tsx          composição da página
  globals.css       todos os estilos (tokens em :root, quebras em 760 e 1240 px)
  fonts/            Playfair Display itálica e Inter (variáveis, subset latin)
components/
  LeadProvider.tsx  estado único do cadastro, validação no envio, POST do lead, persistência
  LeadPanel.tsx     painel do formulário (hero e fechamento usam o mesmo estado)
  Faixa.tsx         faixa de urgência animada
  Hero.tsx · PorQueDezembro.tsx · Empreendimentos.tsx · Fechamento.tsx
  BarraFixa.tsx     barra com oferta e botão (embaixo no celular, no topo a partir do tablet)
  CtaLink.tsx       links que levam ao formulário e registram o clique
  Efeitos.tsx       chegada (UTMs, GTM), entradas animadas, parallax, chamada dos botões
  Condicoes.tsx     texto legal · SiteFooter.tsx rodapé do site Engelux · Sprite.tsx ícones SVG
lib/
  config.ts         configuração e tipo do lead
  data.ts           empreendimentos (ativo true/false, oferta, fatos, fotos)
  form.ts           máscara, validações, opções do select
  track.ts          dataLayer, UTMs, sessionStorage
public/assets/img/  fotos em AVIF, WebP e JPG por largura; og.jpg
```

## Empreendimentos

Edite só `lib/data.ts`. `ativo: true` exige todos os campos do tipo `Empreendimento`; os inativos (Marco, Vitto, Golden Life, Ayna) guardam só o básico. A seção 3 e as opções do select saem dessa lista. O ícone de cada fato é escolhido pelo texto (lista `ICONES` em `Empreendimentos.tsx`).

## Formulário

Campos no padrão do DS Engelux (`.field`, `.input`, `.select`, 48 px, raio 0). O select é um listbox acessível, não o nativo.

| Campo | Regra |
|---|---|
| Nome | obrigatório, mínimo 2 letras |
| WhatsApp com DDD | obrigatório, máscara `(11) 90000-0000`, 11 dígitos, DDD válido, celular começando com 9 |
| E-mail | obrigatório, formato válido, sugere correção de domínio digitado errado |
| Empreendimento | opcional; vazio envia `ainda-escolhendo` |
| Aceite | obrigatório no modo `checkbox` |

Erro aparece ao sair do campo e ao enviar. Durante o envio os campos travam e não há duplo envio. Falha mantém os dados. Os dados digitados ficam em `sessionStorage` (`eng_dez_form`, `eng_dez_enviado`, `eng_dez_origem`).

Para testar a falha em demonstração: e-mail começando com `erro@` ou `?demo=erro` na URL.

### Payload (POST JSON)

```json
{
  "lead_id": "uuid",
  "nome": "Marina Souza",
  "whatsapp": "+5511987654321",
  "email": "marina@email.com",
  "empreendimento_id": "terranoa-lapa | aura-jacana | solaris-jd-guedala | ainda-escolhendo",
  "empreendimento": "Terranoá · Lapa",
  "campanha": "dezembro-2026-o-brilho-de-uma-conquista",
  "origem": "lp-dezembro-2026",
  "formulario": "hero | final",
  "consentimento": { "modo": "checkbox", "aceito": true, "texto": "…", "data": "ISO 8601" },
  "utm": { "utm_source": "…", "utm_medium": "…", "utm_campaign": "…", "gclid": "…", "referrer": "…" },
  "pagina": "https://…",
  "enviado_em": "ISO 8601"
}
```

O endpoint precisa aceitar CORS da origem da página, porque o POST sai do navegador. Se o CRM exigir uma chave secreta, crie um intermediário no servidor (ou tire o `output: 'export'` e use um Route Handler): segredo não pode ir em variável `NEXT_PUBLIC_*`.

## Eventos (window.dataLayer)

Nenhum evento leva nome, telefone ou e-mail.

| Evento | Quando | Parâmetros |
|---|---|---|
| `landing_page_view` | chegada | `utm_source`, `utm_medium`, `utm_campaign` |
| `hero_cta_click` | botão do hero (tablet), faixa do topo ou barra fixa | `posicao`: `hero`, `faixa_topo`, `cta_fixo` |
| `enterprise_view` | empreendimento 45% visível, uma vez cada | `empreendimento` |
| `enterprise_select` | escolha pelo card ou pelo select | `empreendimento`, `origem`: `card`, `formulario` |
| `form_start` | primeira interação com um formulário | `formulario` |
| `form_error` | validação reprovada ou falha de envio | `formulario`, `tipo`, `campos` ou `detalhe` |
| `generate_lead` | **só depois do 2xx do CRM** | `formulario`, `empreendimento`, `lead_id` |
| `demo_lead_simulado` | só em demonstração | os mesmos |

## Publicar

`out/` é um site estático: serve em qualquer hospedagem (Vercel, Netlify, S3, Apache, Nginx, GitHub Pages). Na Vercel basta importar o repositório. No GitHub Pages, faça o build com `NEXT_PUBLIC_BASE_PATH=/nome-do-repositorio` e publique `out/` com um arquivo `.nojekyll`.

## Antes de ir ao ar

1. Endpoint do CRM e GTM, testando sucesso, falha e timeout.
2. Texto legal do rodapé (`components/Condicoes.tsx`) é **provisório**: falta o jurídico validar vigência, cumulatividade, registro de incorporação e CNPJ.
3. Modo de consentimento e texto do aceite.
4. Se a campanha rodar em janeiro: revisar os textos que falam em dezembro ("Dezembro com…", "Por que dezembro", "Só neste mês", vigência no texto legal).
5. `NEXT_PUBLIC_SITE_URL` e `NEXT_PUBLIC_INDEXAR` no domínio final.
6. QA em aparelhos reais. O que foi conferido até aqui foi por script, em Chrome, nas larguras 390 e 1440 px.

## Diferenças em relação à versão HTML

- As fontes não têm `preload` (o CSS usa `font-display: swap`).
- A folha de estados do formulário (`estados.html`) não foi portada; continua na branch `main`.
