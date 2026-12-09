import { withBase } from "@/lib/utils";

/**
 * Cada aba é uma página própria (padrão do site da Kithara: "ou é lateral, ou não é").
 * No computador vira a navegação lateral; no celular, a barra de abas no topo + swipe para os lados.
 */
export type Aba = { slug: string; texto: string; href: string };

const monta = (pasta: string, abas: [string, string][]): Aba[] =>
  abas.map(([slug, texto]) => ({ slug, texto, href: withBase(`${pasta}/${slug ? `${slug}/` : ""}`) }));

export const ABAS = {
  proposta: monta("proposta", [
    ["", "Resumo e preços"],
    ["como-funciona", "Como funciona"],
    ["o-que-voce-recebe", "O que você recebe"],
    ["quem", "Quem e resultados"],
    ["condicoes", "Condições"],
  ]),
  indicacao: monta("indicacao", [
    ["", "Resumo"],
    ["produto", "O que você indica"],
    ["ganhos", "Como você ganha"],
    ["como-indicar", "Como indicar"],
    ["duvidas", "Dúvidas"],
  ]),
} as const;

export const TITULO_GRUPO = { proposta: "Proposta de mentoria", indicacao: "Programa de indicação" } as const;
export type Grupo = keyof typeof ABAS;
