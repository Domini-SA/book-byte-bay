# BookByteBay — site (loja de mini-ebooks)

Mini-ebooks de tecnologia para iniciantes: 12 títulos de 48 páginas em 4 áreas (Getting started, Safety, Cloud, Money
online), US$9 cada ou **qualquer cinco por US$29**. Direção visual **C — Baia na Placa** (aprovada em 2026-11-09, 09):
a placa verde é o fundo, o cartucho violeta é o produto e o latão liga as partes. Mesmo molde e stack do
`ebook-emporium` (loja com carrinho) e do `motor-page`.
Fonte do design: as telas exportadas em `figma/` (capa, 01–05, **06 Website Design**, **07 Design System**, 08, 09).

Copy do site em **en-US**, preço em USD, só cartão. Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5222
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/  (npm run preview → :5223)
npm run lint && npm run typecheck && npm test
python scripts/make-samples.py   # regera public/samples/<slug>.pdf (6 páginas) a partir do catálogo
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: **Zilla Slab** 700 nos títulos, preços e cartuchos; **Rubik** 400/500 no corpo, botões e nav;
**Sometype Mono** 500 nos rótulos de baia e notas da placa).

## Telas

| Rota                          | Tela do Figma (06)             | Estados                                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | Home desktop 1440 / mobile 390 | herói "Slot it in. Get it." com o cartucho descendo na baia · placa com 12 baias em 4 áreas (ejetar abre o resumo com Add to cart; LED aceso = no carrinho) · pinagem de Spot the Scam · amostra · para quem é · preço + painel do pacote + régua de 14 dias · FAQ. Mobile: fileiras que rolam na horizontal e barra fixa "Any five, US$29 · n of 5 bays filled · Checkout" |
| `/catalog`                    | (sitemap 04)                   | placa inteira · filtro por área (`?area=cloud`, chip ativo) · "Showing n of 12" · área vazia                                                                                                                                                                                                                                                                                |
| `/catalog/[slug]`             | (sitemap 04)                   | resumo · Add to cart → "In your cart" + Remove (LED do encaixe acende) · pinagem do título · uma página de amostra + PDF · ficha de formatos · outros da área                                                                                                                                                                                                               |
| `/five-pack`                  | (sitemap 04)                   | cinco vagas ligadas ao carrinho · baias liga/desliga (`aria-pressed`) · vazio · incompleto ("Pick 2 more") · completo · além de cinco                                                                                                                                                                                                                                       |
| `/cart`                       | (nav do 04)                    | linhas com Remove · total com a regra do pacote · sugestão de completar o pacote com 3–4 avulsos · vazio                                                                                                                                                                                                                                                                    |
| `/checkout`                   | Checkout 2thx 1–7 + mobile     | resumo na placa verde ("Five-pack US$29.00", baias, total) · inicial · processando · erro de rede · recusado (`?payment=declined`) · carrinho vazio · sucesso = `/thanks`. Mobile: "Show order"                                                                                                                                                                             |
| `/thanks`                     | /thanks desktop e mobile       | `?ref=` → nº do pedido + valor + baias com LED acendendo uma a uma · sem `ref` → "No order found."                                                                                                                                                                                                                                                                          |
| `/access`                     | /access desktop e mobile       | e-mail (erros do 07: vazio, "Add the part after the @…") · link enviado (resposta neutra) · link vencido (`?token=expired`)                                                                                                                                                                                                                                                 |
| `/library`                    | Biblioteca 1–3                 | baias com "PDF · EPUB" · ejetar mostra os dois downloads · arquivos sendo preparados (`?files=preparing`) · falha no arquivo (`?download=fail`) · vazia (`?library=empty`) · sem sessão → /access                                                                                                                                                                           |
| `/faq`                        | (sitemap 04)                   | as 6 perguntas da home + 4                                                                                                                                                                                                                                                                                                                                                  |
| `/refund` `/privacy` `/terms` | (sitemap 04)                   |                                                                                                                                                                                                                                                                                                                                                                             |
| qualquer outra                | 404                            | "This bay is empty." com o contorno tracejado do cartucho, `noindex`                                                                                                                                                                                                                                                                                                        |

URLs de demonstração: `/access?token=demo` (abre `/library`), `/access?token=expired`, `/library?files=preparing`,
`/library?download=fail`, `/library?library=empty`, `/thanks?ref=BBB-DEMO`, `/checkout?payment=declined`.

## Onde mexer

- **Catálogo e preço:** `src/content/catalog.json` — áreas, títulos (baia, nome curto do pacote, resumo, 6 capítulos
  com página, trecho de amostra), `pricePerTitle`, `packSize`, `packPrice`. Depois rode `python scripts/make-samples.py`.
- **Regra de preço:** `src/content/pricing.mjs` (um arquivo para o site **e** o servidor): cada grupo de cinco sai por
  US$29, o resto US$9 cada (3 = US$27, 5 = US$29, 7 = US$47, 12 = US$76).
- Texto da interface: `src/shared/content.ts`. Helpers do catálogo: `src/shared/catalog.ts`. Carrinho:
  `src/shared/cart.ts` (localStorage por 30 dias; o `/five-pack` é o mesmo carrinho visto como cinco vagas).
- Tokens: `src/styles.css` (`@theme` copiado do 07: cores semânticas, Zilla/Rubik/Sometype, escala com `clamp` entre
  390 e 1440, raios 3/6/10/18, sombra dura de 10 px, motion). `--color-cartridge-rib` (nervuras) não está no 07.
- Assinatura da direção: `Cartridge.tsx` (cartucho com mordida por máscara radial, nervuras, etiqueta, ombro e
  contatos; `Socket` e `Led`), `Bay.tsx` (baia 212 × 156), `Trace.tsx` (trilha de latão), `PriceTag.tsx`.
- Placa e resumo: `src/features/board/` (`Board`, `Summary`, `Pinout` — as trilhas da pinagem são medidas no DOM).

## Motion

- Tokens do 07: descend 800, LED/clique 120, trace 600, eject 240, section 400, barra fixa 240 ms. Só transform,
  opacity e o traço. Nada pisca nem fica em loop (o "Loading" é um anel parado + texto).
- **Assinatura:** o cartucho desce no herói (800 ms), entra com um clique seco de 120 ms, o LED acende e as trilhas de
  latão desenham em 600 ms. Na placa, ejetar sobe o cartucho 40 px em 240 ms. No `/thanks`, os LEDs acendem um a um.
- Seções entram com 24 px + opacidade (400 ms), uma vez. Trilhas da placa, da pinagem e da régua desenham ao entrar.
- Com "reduzir movimento": cartucho já encaixado, LEDs acesos, trilhas inteiras, resumo e barra sem deslocamento.

## Conteúdo fictício

Marcados `FICTÍCIO` em `src/shared/content.ts`, `src/shared/catalog.ts`, `src/content/` e
`src/features/access/session.ts` (o 09 deixa produto, nome, preço, reembolso, títulos e formatos "em aberto"):

- os 12 títulos, resumos, capítulos, páginas e trechos de amostra (só a pinagem de Spot the Scam e as páginas 10–11
  vêm do 06);
- preço **US$9 / cinco por US$29**, reembolso de 14 dias, e-mail `hello@bookbytebay.com`;
- os PDFs `public/samples/*.pdf` (amostra-modelo de 6 páginas, gerada por `scripts/make-samples.py`);
- biblioteca de demonstração (baias 02, 05, 09, 11, 12, como no 06), FAQ extra e textos legais.

**Autor fora do site** até existir credencial real (09).

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi, com carrinho

1. `/cart`, `/five-pack` ou a barra fixa → `/checkout`: **Pay US$29.00** → `POST /api/checkout` com
   `{ items: [slugs], ref }` (ref `BBB-…`, o prefixo do 06).
2. `server/checkout.mjs` lê **o mesmo `src/content/catalog.json` e `src/content/pricing.mjs`**, valida os títulos
   (duplicados contam uma vez), calcula o total no servidor e chama `POST {DOMINIPAY_API_URL}/api/wallet/deposit/payment`
   com `{ token, secret, amount, method_pay: 'card', postback, return_url }`; devolve o `checkout_url`.
3. O provedor devolve para `/thanks?ref=<pedido>`; o carrinho esvazia e os títulos vão para a biblioteca deste
   navegador (simulação). `/api/webhook` hoje só registra o recebimento; liberar a biblioteca de verdade entra ali.
4. Sem credenciais: `503 not_configured`, a tela mostra o erro de rede ("Your card was not charged") e nada é cobrado.

**Mudar o preço = mudar `catalog.json`** (um lugar só; o teste `catalog.test.ts` confere que o servidor usa os mesmos
arquivos). Testado contra uma API Dominipay falsa local: 5 títulos (um repetido, com `amount`/`price` adulterados no
body) → `amount: 29`; 3 títulos → `amount: 27`; título inválido ou carrinho vazio → 400; sem credenciais → 503;
`return_url` = `/thanks?ref=BBB-…`. A cobrança real ainda depende das credenciais no `.env`.

Produção: `dist/` no nginx (`deploy/book-byte-bay.conf`) e `server/checkout.mjs` sob systemd/supervisor em :8787 (ele
precisa de `src/content/catalog.json` e `src/content/pricing.mjs` ao lado).

## Diferenças conscientes em relação ao Figma

- O 08 propõe Astro + Cloudflare Pages. Aqui seguimos o molde dos outros sites: React + Framer Motion, nginx + endpoint
  Node; títulos e preços continuam em arquivo de conteúdo, como o 08 pede.
- **Descida do cartucho ao carregar, não ligada à rolagem.** Presa à rolagem, o primeiro quadro do herói mostraria a
  baia vazia (o 06 desenha o herói com o cartucho encaixado). Acontece uma vez, em 800 + 120 ms.
- O checkout do 06 desenha o formulário de cartão da 2thx. Como o cartão é digitado na página hospedada, o `/checkout`
  daqui mostra o resumo na placa, o botão e os estados processando / erro de rede / recusado; a validação de campo
  (cartão incompleto, validade) acontece na página do provedor.
- Pacote e avulsos num carrinho só: a cada cinco títulos o preço vira o do pacote. Para a 2thx vai um **valor único**
  (09: confirmar carrinho com vários itens); a lista fica no pedido do site (`ref`).
- `/cart` não está no sitemap do 04, mas a nav do 04 tem "carrinho": virou uma página simples.
- `/library` sem e-mail depois do `/thanks` (o e-mail é digitado na 2thx): o rótulo mostra só "5 guides".
- Downloads da biblioteca simulados (não existem arquivos). Na versão real, links assinados com validade (08).
- O status HTTP 404 fica no nginx; o SPA só marca `noindex`. Sem banner de cookies (o site não usa cookies de
  terceiros nem analytics ainda).
