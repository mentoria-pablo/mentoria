# Mentoria: regras do projeto

Site estático com duas áreas para mandar por link (no lugar de documentos soltos). Cada área é um conjunto de
abas, e **cada aba é uma página própria** (padrão do site da Kithara: "ou é lateral, ou não é"; nada de âncora que
rola a página). Abas definidas em `src/lib/abas.ts`, layout em `src/layouts/Secoes.astro`.

- `/proposta/` (resumo e preços), `/proposta/como-funciona/`, `/proposta/o-que-voce-recebe/`, `/proposta/quem/`,
  `/proposta/condicoes/`: proposta comercial para o lead.
- `/indicacao/` (resumo), `/indicacao/produto/`, `/indicacao/ganhos/` (calculadora), `/indicacao/como-indicar/`
  (mensagem pronta), `/indicacao/duvidas/`: área do indicador (BDR).
- Navegação: lateral no computador; no celular, barra de abas no topo + swipe para os lados + anterior/próxima no
  fim. Sem animação de blocos surgindo ao rolar. Troca de página com view transition (CSS).
- Posicionamento: mentoria **guiada por dados** — toda semana o aluno e a família veem onde ele está. Os "prints" do
  produto são exemplos interativos com dados fictícios (`Ferramentas.astro`, `ResumoSemana.astro`).

## Regras de conteúdo

- **Preço só em `src/data/site.json`** (validado por `src/data/schema.ts`). Nunca escrever valor à mão nas páginas.
- Modelo de preço (09/12/2026): cada item tem `cheio` (quem chega direto, preço real praticado) e `indicacao`
  (quem diz "vim por indicação de [nome]", escrito no contrato). Opções A e B mensais + diagnóstico cobrado uma vez.
  Compromisso inicial de 3 meses, depois mês a mês (não existe mais "até a prova"). Comissão do indicador sobre o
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
- Tokens em `src/styles/theme.css`. `base` vem de `BASE_PATH` no deploy (`/pablocarvalho0-mentoria/`); links internos usam `withBase()`.
- Deploy: `.github/workflows/deploy.yml` publica na branch `gh-pages` a cada push na `main` (Pages: branch `gh-pages`, pasta root).
