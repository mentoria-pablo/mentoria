# Mentoria: regras do projeto

Siga as regras gerais de https://github.com/pablocarvalho0/padroes (CLAUDE-base.md e decisoes/). Em conflito, este arquivo vence.
Repo na org `mentoria-pablo` desde 10/12/2026 (antes `pablocarvalho0/pablocarvalho0-mentoria`; o endereço antigo redireciona).

Site estático com três páginas para mandar por link (no lugar de documentos soltos), cada uma um **scroll só**
dividido em seções. Na indicação: seções em `src/lib/abas.ts`, layout em `src/layouts/Secoes.astro`, conteúdo em
`src/components/indicacao/`.

- `/proposta/` (para o lead): refeita em 24/12/2026 no estilo da página do diagnóstico, com ícones e partes interativas.
  O HTML, o CSS e o script ficam em `src/paginas/proposta.html`; `src/lib/proposta.ts` coloca preço, contato e
  ícones (Lucide). Ordem: capa com o ciclo da semana, preços, diagnóstico, semana, o que você recebe, quem, resultados,
  condições. Na capa, o ciclo da semana gira sempre; tocar numa etapa deixa ela escolhida e o ponto continua girando
  (24/12/2026). O diagnóstico é um funil (24/12/2026): a pessoa toca nos ingredientes, aperta o botão, eles se misturam e o
  plano sai pelo bico; o botão põe sozinho o que faltar. Navegação por bolinhas na lateral, uma por seção. Não usa `Secoes.astro`, `abas.ts` nem Tailwind.
- `/linkedin/` (link do perfil no LinkedIn, 24/12/2026): a mesma proposta, **sempre sem preço**, com as opções A e B e os
  botões de WhatsApp (a mensagem diz que a pessoa veio do LinkedIn). Sai do mesmo `src/paginas/proposta.html`: o que muda
  entre com e sem preço fica em blocos `[[preco]]…[[sem]]…[[fim]]`, montados por `src/lib/proposta.ts`. Mudou texto fora dos
  blocos, muda nas duas. Capa do link: `public/capa-linkedin.png`.
- `/indicacao/`: resumo, o que você indica, como você ganha (calculadora), como indicar (mensagem pronta), dúvidas
  (para o indicador/BDR).
- Capa de toda página com a foto do Pablo (`Capa.astro`): passa confiança.
- Na indicação, a navegação acompanha o scroll (09/12/2026, pedido do Pablo: abas como páginas separadas travavam a UX): lateral
  fixa no computador e barra de seções no topo no celular, marcando a seção que está na tela; clicar leva até ela.
  Sem animação de blocos surgindo ao rolar.
- Posicionamento: mentoria **guiada por dados** — toda semana o aluno e a família veem onde ele está. Os "prints" do
  produto são exemplos interativos com dados fictícios (`src/paginas/proposta.html`, `ResumoSemana.astro`).

## Regras de conteúdo

- **Teste (24/12/2026): a `/proposta/` não mostra preço.** O Pablo manda os valores no WhatsApp, junto do link, e eles vão no
  contrato. Para voltar a mostrar: `mostrarPrecosNaProposta: true` no `site.json` (os textos da indicação acompanham).
- **Preço só em `src/data/site.json`** (validado por `src/data/schema.ts`). Nunca escrever valor à mão nas páginas.
- Modelo de preço (09/12/2026): cada item tem `cheio` (preço real praticado) e `indicacao` (condição especial).
  **A proposta nunca menciona indicação nem a condição**: o lead vê só o preço cheio. A condição é carta na manga do
  indicador: só vale se ele oferecer e avisar; se não oferecer, o aluno paga o cheio e a comissão é maior. A
  indicação conta mesmo que o Pablo já tenha falado com a pessoa antes. Opções A e B mensais, com o diagnóstico **incluso** (23/12/2026):
  o lead vê um valor só. Diagnóstico sozinho e encontro avulso existem, mas caros, para puxar todos para o plano de 3 meses.
  Os preços valem só para o plano inicial de 3 meses; do 4º em diante o pacote é
  renegociado caso a caso e o site não mostra valores (23/12/2026: saiu o Plano Dúvidas). Comissão do indicador sobre o
  que o aluno paga de fato, diagnóstico incluso: 10% nos 3 primeiros meses, 5% depois (até a prova ou 12 meses).
- Não mostrar piso de negociação nem hora efetiva.
- Cases sem nomes de alunos; não publicar dado de aluno (nome, nota, contrato). O repositório é público.
- Páginas com `noindex,nofollow`.

## Arquitetura (mesmo padrão do RondonITA)

- Astro (estático) + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`) + Motion + Fontsource. Interação em
  `<script>` das páginas (sem ilha React por enquanto).
- Adaptativo: mobile first (390px) em coluna única com barra fixa de ações embaixo; a partir de `lg` vira duas
  colunas, com a coluna da direita fixa (preços na proposta, resumo na indicação) e menu no topo.
- Tema claro sempre por padrão; escuro só pelo botão do topo (classe `.dark`, salvo em localStorage).
- Tokens em `src/styles/theme.css`. `base` vem de `BASE_PATH` no deploy (`/mentoria/`); links internos usam `withBase()`.
- Deploy: `.github/workflows/deploy.yml` publica na branch `gh-pages` a cada push na `main` (Pages: branch `gh-pages`, pasta root).
