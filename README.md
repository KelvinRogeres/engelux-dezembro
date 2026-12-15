# LP Dezembro 2026 · Engelux · "O brilho de uma conquista"

Landing page de captação da campanha de dezembro. HTML, CSS e JS puros, sem build.

## Abrir

```bash
python3 -m http.server 8000     # dentro desta pasta → http://localhost:8000
```

- `index.html` — a página
- `estados.html` — todos os estados do formulário, para conferência (noindex)
- `assets/js/config.js` — CRM, GTM, consentimento, política (é aqui que se troca demonstração por produção)
- `assets/js/data.js` — empreendimentos (incluir, tirar, atualizar)
- `assets/js/lp.js` — comportamento
- `assets/css/lp.css` — estilos

## Ambiente de demonstração × produção

Com `LEAD_ENDPOINT` vazio a página está em **demonstração**: o envio é simulado, nenhum dado sai do navegador, o sucesso mostra o aviso "Ambiente de demonstração" e o evento disparado é `demo_lead_simulado` (não `generate_lead`).
Para testar a falha: use um e-mail começando com `erro@` ou abra com `?demo=erro`.

Para publicar:

1. `LEAD_ENDPOINT`: URL que recebe `POST` JSON e responde 2xx **só quando o lead foi gravado**. `mapPayload` adapta o corpo ao CRM.
2. `GTM_ID`: contêiner do GTM.
3. `CONSENTIMENTO` (`checkbox` ou `aviso`), `TEXTO_CONSENTIMENTO` e `POLITICA_URL`: conforme o jurídico.
4. Trocar o texto legal do rodapé (`#condicoes`) pelo texto aprovado.

### Payload do lead

```json
{
  "lead_id": "uuid", "nome": "Marina Souza", "whatsapp": "+5511987654321", "email": "marina@gmail.com",
  "empreendimento_id": "terranoa-lapa", "empreendimento": "Terranoá · Lapa",
  "campanha": "dezembro-2026-o-brilho-de-uma-conquista", "origem": "lp-dezembro-2026", "formulario": "hero | final",
  "consentimento": { "modo": "checkbox", "aceito": true, "texto": "…", "data": "ISO" },
  "utm": { "utm_source": "", "utm_medium": "", "utm_campaign": "", "utm_term": "", "utm_content": "", "gclid": "", "fbclid": "", "referrer": "", "landing": "" },
  "pagina": "https://…", "enviado_em": "ISO"
}
```

`empreendimento_id` vale `ainda-escolhendo` quando a pessoa não escolhe. Envio duplicado: o botão trava durante o envio e o mesmo cadastro não é reenviado depois do sucesso; o `lead_id` serve de chave de idempotência no CRM.

## Faixa de urgência

Faixa animada no topo, configurada em `FAIXA` no `config.js`: `itens` são os textos, `ativa: false` tira a faixa. Com `FIM: '2026-12-31'` ela ganha "Faltam N dias" (horário de São Paulo) e some depois da data. `FIM` está vazio até o comercial confirmar a vigência. Pausa no hover e no foco, e fica parada para quem desativou animações. O clique leva ao formulário e dispara `hero_cta_click` com `posicao: faixa_topo`.

## Eventos (dataLayer)

| Evento | Quando | Parâmetros |
|---|---|---|
| `landing_page_view` | carregamento | utm_source, utm_medium, utm_campaign |
| `hero_cta_click` | CTA do hero ou CTA fixo | posicao |
| `enterprise_view` | 45% do bloco visível, 1 vez por produto | empreendimento |
| `enterprise_select` | CTA do produto ou escolha no formulário | empreendimento, origem |
| `form_start` | primeira interação, 1 vez | formulario |
| `form_error` | validação ou falha de envio | formulario, tipo, campos ou detalhe |
| `generate_lead` | **depois do 2xx do CRM** | formulario, empreendimento, lead_id |

Nenhum dado pessoal vai para o dataLayer. UTMs e IDs de clique ficam em `sessionStorage` e seguem só no payload do lead.

## Informações comerciais: fonte de cada dado

| Dado | Fonte |
|---|---|
| Terranoá: até R$ 18 mil, +25 itens de lazer, varanda, vaga, piscina, campo, beach tennis, fitness | `WPP/WPP_TERRANOA.jpg`; planilha (aba Terranoá: R$ 18.900 no 41 m² final ímpar, R$ 11.350 no 50 m²) |
| Aura: R$ 2 mil, 1 e 2 dorms, opções com varanda, decorado, simulação | `WPP/WPP.jpg`; planilha (aba Aura: "todas as unidades com desconto de R$ 2.000") |
| Solaris: R$ 10 mil | carrossel da apresentação (p. 21); planilha (aba Solaris: "todas as unidades com desconto de R$ 10.000") |
| Solaris: Estação São Paulo-Morumbi, 1 e 2 dorms com varanda, piscina, quadra, rooftop | engelux.com.br/solaris-jdguedala |
| Status, bairro e região | engelux.com.br (cópia local de 13/12/2026) |
| Texto HIS2/HMP | páginas do Terranoá e do Aura no site |

## A validar antes de publicar

- **Solaris "chave na mão"**: o carrossel traz "unidades com chave na mão", mas o site mostra o Solaris como Lançamento. Ficou fora da página.
- **Produtos participantes**: a planilha também tem Marco, Vitto, Golden e Ayna (a aba Ayna diz "valor exclusivo para o período da Black"). Estão em `data.js` com `ativo: false`.
- **Preços "a partir de"**: fora do repositório (é público). Para mostrar, incluir `preco` em cada produto de `data.js` e ligar `MOSTRAR_PRECO`.
- **noindex**: o `index.html` está com `noindex` enquanto estiver no endereço provisório.
- **Texto legal do rodapé**: provisório. Faltam vigência exata, regras de cumulatividade, registro de incorporação e razão social/CNPJ.
- **Consentimento**: texto e modo (caixa de aceite × aviso).
- **Metragens**: fora da página (planilha fala em 41 e 50 m² no Terranoá; as plantas do site sugerem outras).
- **Fotos de pessoas**: são as imagens do KV (pasta `APRESENTAÇÃO/Links`); confirmar licença de uso em mídia paga.
- **Fonte**: Playfair Display e Inter (abertas) no lugar das fontes do KV, que não vieram no pacote.

## Imagens

AVIF, WebP e JPG em três larguras. A do hero tem `preload` e `fetchpriority="high"`; as demais usam `loading="lazy"`.
