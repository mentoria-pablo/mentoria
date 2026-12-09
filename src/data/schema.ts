import { z } from "zod";
import raw from "./site.json";

// Valida o site.json no build: preço errado ou campo faltando quebra o build em vez de ir pro ar.
const plano = z.object({ tres: z.number().positive(), prova: z.number().positive() });

const schema = z.object({
  contato: z.object({
    nome: z.string(),
    whatsapp: z.string().regex(/^\d+$/),
    whatsappTexto: z.string(),
    email: z.string(),
    linkedin: z.string().url(),
    curriculo: z.string().url(),
  }),
  precos: z.object({
    A: plano,
    B: plano,
    duvidas: z.number().positive(),
    avulso: z.number().positive(),
    aulas: z.number().positive(),
    descontoIndicacao: z.number().nonnegative(),
    comissao: z.object({
      inicial: z.number().min(0).max(1),
      depois: z.number().min(0).max(1),
      mesesIniciais: z.number().int().positive(),
    }),
    validadeIndicacaoDias: z.number().int().positive(),
    prazoPixDias: z.number().int().positive(),
  }),
});

export const site = schema.parse(raw);
export type Precos = typeof site.precos;

export type PlanoId = "A.tres" | "A.prova" | "B.tres" | "B.prova";

export const PLANOS: { id: PlanoId; opcao: "A" | "B"; tipo: "tres" | "prova"; nome: string }[] = [
  { id: "A.tres", opcao: "A", tipo: "tres", nome: "A · pacote de 3 meses" },
  { id: "A.prova", opcao: "A", tipo: "prova", nome: "A · até a prova" },
  { id: "B.tres", opcao: "B", tipo: "tres", nome: "B · pacote de 3 meses" },
  { id: "B.prova", opcao: "B", tipo: "prova", nome: "B · até a prova" },
];

export const cheio = (id: PlanoId) => {
  const [o, t] = id.split(".") as ["A" | "B", "tres" | "prova"];
  return site.precos[o][t];
};
export const comIndicacao = (id: PlanoId) => cheio(id) - site.precos.descontoIndicacao;

export function comissaoTotal(valor: number, meses: number) {
  const c = site.precos.comissao;
  return (
    valor * c.inicial * Math.min(meses, c.mesesIniciais) +
    valor * c.depois * Math.max(meses - c.mesesIniciais, 0)
  );
}

export const pct = (x: number) => `${Math.round(x * 100)}%`;
