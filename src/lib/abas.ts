/**
 * Seções de cada área. A página é um scroll só; a navegação (lateral no computador, barra no topo no celular)
 * acompanha a seção em que a pessoa está e leva até ela ao clicar.
 */
export type Aba = { id: string; texto: string };

export const ABAS = {
  proposta: [
    { id: "resumo", texto: "Resumo e preços" },
    { id: "como-funciona", texto: "Como funciona" },
    { id: "o-que-voce-recebe", texto: "O que você recebe" },
    { id: "quem", texto: "Quem e resultados" },
    { id: "condicoes", texto: "Condições" },
  ],
  indicacao: [
    { id: "resumo", texto: "Resumo" },
    { id: "produto", texto: "O que você indica" },
    { id: "ganhos", texto: "Como você ganha" },
    { id: "como-indicar", texto: "Como indicar" },
    { id: "duvidas", texto: "Dúvidas" },
  ],
} satisfies Record<string, Aba[]>;

export const TITULO_GRUPO = { proposta: "Proposta de mentoria", indicacao: "Programa de indicação" } as const;
export type Grupo = keyof typeof ABAS;
