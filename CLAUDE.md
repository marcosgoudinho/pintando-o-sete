# Pintando o Se7e — catálogo online

Catálogo online da loja **Pintando o Se7e** ("Presentes criativos e afetivos"), em Criciúma - SC, bairro Nossa Senhora da Salete. Vende kits e cestas montados, canecas e itens personalizados.

**Não há venda online.** O site é uma vitrine: o cliente vê os produtos e fala com a loja pelo WhatsApp. Caso de uso principal: alguém pergunta "o que você tem de caneca do Palmeiras?" e a dona responde com um link do catálogo filtrado. A dona atualiza o catálogo todo dia, pelo celular.

## Objetivos
- Desenvolver uma vez; manutenção só quando necessário ou quando a loja pedir algo novo.
- Projeto de estudo para fortalecer **Java e Angular**: explique decisões, não esconda a lógica atrás de mágica.
- **Simplicidade acima de tudo.** Monólito, sem microserviços, filas ou cache.
- Idioma: código de domínio, tabelas e textos da interface em **português**.

## Forma de trabalho
- **Só desenvolver quando o usuário pedir.** Projeto de estudo.
- Antes de cada etapa, explicar **o porquê** e **a arquitetura** (estrutura, conceitos, alternativas descartadas) e esperar o pedido para implementar.

## Escopo
**Tem:**
- Página inicial, listagem por categoria/ocasião, busca e página de produto.
- **Links compartilháveis** de categoria e de busca (ex.: `/c/canecas?busca=palmeiras`) — é o que a dona envia no WhatsApp.
- Botão **"Quero esse" / "Saber mais"** que abre o WhatsApp da loja com mensagem pronta citando o produto (e o link dele).
- **Preço opcional, decidido pela dona em cada produto:** com preço, o site mostra o valor; sem preço, mostra "Entre em contato para saber mais".
- `/admin` só para a dona: cadastrar, editar, ativar/desativar produtos e fotos, ordenar destaques. Precisa funcionar bem **no celular**.

**Não tem:** carrinho, checkout, pagamento, pedidos, entrega, conta de cliente.

## Stack
| Camada | Escolha |
| --- | --- |
| Front-end | Angular 22 (standalone, zoneless, signals, SCSS) + PrimeNG 22 |
| Back-end | Spring Boot (versão estável atual), Java 21 (Web, Data JPA, Security, Validation, Lombok) |
| Banco | PostgreSQL + Flyway |
| Imagens | Cloudinary (banco guarda só a URL) |
| Monitoramento | Sentry + UptimeRobot |
| Deploy | VPS Hostinger KVM 1 com Docker Compose (Spring Boot + PostgreSQL + Caddy) |

- O Angular é compilado e servido pelo Spring Boot (pasta `static`): **um único `.jar`/imagem Docker**.
- Admin em `/admin`, no mesmo Angular.
- SEO importa (produtos achados no Google): meta tags, sitemap, endereço no rodapé. SSR só se precisar.
- Regras do código Angular: ver `frontend/CLAUDE.md`.

## Estrutura do repositório
- `frontend/` — Angular. Em `src/app/`: `core/` (layout e serviços únicos), `features/` (uma pasta por página), `shared/components/` (componentes de apresentação), `models/` (interfaces); tema em `src/styles/`.
- `backend/` — Spring Boot, pacote base `br.com.pintandoosete`, módulos: `produto`, `categoria`, `imagem`, `auth`
- `docker/` — Compose, Caddyfile, scripts de backup

## Ambiente local (Windows)
- Node 26, Angular CLI 22, Docker Desktop, Git.
- Java: instalar **JDK 21** (a máquina tem o 17). Maven via `mvnw` do projeto.
- Lição aprendida: todos os pacotes `@angular/*` na mesma versão; não usar `--force`/`--legacy-peer-deps`.

## Design system
Fonte da verdade visual: https://claude.ai/artifact/6EtTCrH1Sragf589d3m3aG (o protótipo antigo `pintando-o-sete.html` foi descartado).

- **Cores (do logo e da fachada):** `royal` #2E4A9E (principal, títulos, preços), `royal-escuro` #1E2F6E, `laranja` #EE5A28 (decoração, nunca texto), `laranja-forte` #C8441A (botão de ação principal, ex.: "Quero esse"), `ciano` #12B4EA, `amarelo` #F7C21B, `verde` #7DC242 (detalhes), `azul-fachada` #5B95CC, pastéis `lilas` #D9C9F0, `rosa` #F9CFCF, `menta` #C8EFE6, `creme` #FDEBC0, `fundo` #FFFFFF, `superficie` #F5F6FB, `tinta` #1E2A5A (texto), `tinta-suave` #5A6283.
- **Fontes:** Fredoka (títulos), Nunito (texto), Caveat (toque manuscrito, uma vez por tela).
- **Regras:** branco domina; sem degradês; cantos arredondados (8/16/28px, botões em pílula); sombra "adesivo" `0 4px 0 royal`; ícones em traço grosso arredondado — **nunca emoji**; vitrine sempre com **foto real** quadrada.
- Componentes de referência (classes `ps-*`): Button, Tag, ProductCard, OccasionCard, SiteHeader.
- Pendente: logo vetorial (SVG/PNG transparente) e conferir cores com o arquivo original.

## Banco de dados
O `V1__estrutura_inicial.sql` original (e-commerce, 12 tabelas) foi **descartado**; será reescrito enxuto, ainda não aplicado em nenhum ambiente.
- `categoria`: nome, slug, tipo (PRODUTO | OCASIAO), ativo, ordem.
- `produto`: nome, slug, descricao, `preco` (pode ser NULL), `exibir_preco` (boolean), personalizavel, destaque, ativo, criado_em/atualizado_em.
- `produto_categoria`: N:N (ex.: Canecas + Namorados).
- `produto_imagem`: url (Cloudinary), texto_alternativo, ordem.
- `usuario_admin`: login da dona.
- **Regra de exibição do preço:** mostrar valor só se `exibir_preco = true` e `preco` preenchido; senão "Entre em contato para saber mais". A mensagem do WhatsApp segue a mesma regra.

## Autenticação
- Só existe login no `/admin` (uma ou poucas usuárias). Método a definir na etapa de auth (provável: e-mail + senha com BCrypt e JWT/sessão via Spring Security).
- O site público não tem login.

## Imagens e custos
- Imagens em WebP, no máximo 1600px.
- Backup diário do banco + semanal da Hostinger.
- Domínio `.com.br` no registro.br.

## Estado atual do front (o que já existe)
- **Projeto:** Angular 22.3, zoneless, testes com Vitest, PrimeNG 22.1 + `@primeuix/themes`. Branches: trabalho na `develop`, estável na `main` (padrão no GitHub), merge via Pull Request.
- **Tema (feito):**
  - `src/styles/_tokens.scss` — todos os tokens do design system como CSS custom properties (`--royal`, `--esp-4`, `--raio-md`...). Componentes usam sempre `var(--token)`, nunca hex solto.
  - `src/styles.scss` — só o global: `@use 'styles/tokens'`, reset leve, tipografia base (Nunito no corpo, Fredoka + royal nos títulos), foco visível ciano, `prefers-reduced-motion`.
  - `src/index.html` — `lang="pt-BR"`, título/descrição da loja, Google Fonts (Fredoka, Nunito, Caveat) com `preconnect` e `display=swap`.
  - `src/app/tema-primeng.ts` — preset `definePreset(Aura, …)`: escala `primary` 50–950 com o royal no 600 e raios da marca. Obs.: o tipo do PrimeNG não aceita paletas novas em `primitive` (ex.: `royal`); a escala vai direto em `semantic.primary`.
  - `app.config.ts` — `providePrimeNG({ theme: { preset, options: { darkModeSelector: '.modo-escuro' } } })` (site sempre claro).
- **Rotas (`app.routes.ts`, todas com `loadComponent` = lazy loading e `title`):** `''` → `Home` (ainda placeholder), `estilo` → `Estilo`, `**` → redireciona para `''`.
- **`/estilo` (guia de estilo):** `features/estilo/` mostra tipografia, cores e botões rodando no site real, para validar com a dona. **Regra: todo componente novo ganha um exemplo nesta página.** Em produção: acessível por link, fora do menu e com `noindex`.
- `app.html` é só a moldura (`<router-outlet />`).
- Componentes já gerados e ainda vazios: `core/layout/{header,footer,whatsapp-button}`, `features/{home,catalogo,produto}`, `shared/components/{product-card,occasion-card,tag}`.
- Lições: PowerShell 5 corrompe acentos ao copiar arquivos (lê como ANSI) — use as ferramentas de arquivo ou `-Encoding utf8`; o aviso de orçamento do bundle (500 kB) sumiu com o lazy loading — não aumentar o limite.

## Próximo passo: layout
Montar a moldura que aparece em todas as páginas, em volta do `<router-outlet />` no `app.html`:
1. **Header** (`core/layout/header`): logo (por enquanto a imagem do cartão, até chegar o vetorial), busca que leva para `/c/todos?busca=...`, menu de categorias em royal e faixa colorida (`ps-faixas`) — ver componente SiteHeader do design system. Responsivo: busca em segunda linha e menu com rolagem horizontal no celular.
2. **Footer** (`core/layout/footer`): nome, slogan, endereço (Nossa Senhora da Salete, Criciúma - SC), links de contato/Instagram (`@pintandooseteloja`, conforme o cartão da loja).
3. **Botão do WhatsApp** (`core/layout/whatsapp-button`): flutuante, cor `--whatsapp`, abre `wa.me` com a mensagem geral.
4. **Constante de configuração** com número e mensagens do WhatsApp (ver seção WhatsApp) — num único lugar, ex.: `core/config/loja.ts`, já pensando no serviço que monta o link por produto.
5. Adicionar exemplos dos novos componentes no `/estilo`.
Antes de implementar: explicar a arquitetura (por que em `core/`, `RouterLink`, `input()`, acessibilidade do botão flutuante) e esperar o pedido.

## Plano de desenvolvimento
1. **Front do catálogo** (em andamento): ~~estrutura de pastas~~ → ~~tema do design system~~ → ~~rota `/estilo`~~ → **layout (próximo)** → modelos TS → `ProdutoService` com dados mock → telas: home → listagem `/c/:slug` com busca → produto `/p/:slug` com botão do WhatsApp.
2. Back do catálogo: Spring + Flyway + `GET /api/produtos`, `/api/categorias`; front troca mock pela API (proxy `/api` no `ng serve`).
3. Admin: login da dona + CRUD de produtos, categorias e upload de fotos (Cloudinary), pensado para celular.
4. SEO: meta tags por produto, sitemap.
5. Deploy na VPS.

## WhatsApp (provisório)
- Número **fictício**: `5548999999999` (formato do link `https://wa.me/5548999999999?text=...`). Trocar pelo real antes do deploy; deve ficar numa única constante de configuração.
- Mensagem genérica (texto URL-encoded no link):
  - Produto: `Olá! Vi no site da Pintando o Se7e o produto "{nome}" e gostaria de saber mais. {link}`
  - Botão flutuante / geral: `Olá! Vim pelo site da Pintando o Se7e e gostaria de mais informações.`

## Pendências fora do código
- Perguntar à dona: número real do WhatsApp e se quer ajustar o texto da mensagem.
- Confirmar cores com o arquivo do logo; conseguir logo vetorial.
- Verificar/registrar `pintandoosete.com.br` (registro.br).
- Contas: Cloudinary, Sentry. VPS só no fim.
- Sugestão imediata para a loja: usar o catálogo do WhatsApp Business enquanto o site não fica pronto.
