# Mentoria: regras do projeto

Site estático com duas páginas para mandar por link (no lugar de documentos soltos):

- `/proposta/`: proposta comercial da mentoria de estudos para o lead (preço cheio + desconto de indicação).
- `/indicacao/`: página única para o indicador (BDR): resumo, o produto e como ele ganha (calculadora).

## Regras de conteúdo

- **Preço só em `src/data/site.json`** (validado por `src/data/schema.ts`). Nunca escrever valor à mão nas páginas.
- Modelo de indicação: preço cheio na proposta; quem chega dizendo "vim por indicação de [nome]" paga
  `descontoIndicacao` a menos por mês, escrito no contrato. Comissão do indicador sobre o que o aluno paga de fato:
  10% nos 3 primeiros meses, 5% depois (até a prova ou 12 meses).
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
