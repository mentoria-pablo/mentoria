import { z } from "zod";
import raw from "./site.json";

// Valida o site.json no build: preço errado ou campo faltando quebra o build em vez de ir pro ar.
const preco = z
  .object({ cheio: z.number().positive(), indicacao: z.number().positive() })
  .refine((p) => p.indicacao <= p.cheio, "o preço de indicação não pode passar do cheio");

const schema = z.object({
  // Teste de 24/12/2026: a /proposta/ sem preços. true volta a mostrar (a /linkedin/ nunca mostra).
  mostrarPrecosNaProposta: z.boolean(),
  contato: z.object({
    nome: z.string(),
    whatsapp: z.string().regex(/^\d+$/),
    whatsappTexto: z.string(),
    email: z.string(),
    linkedin: z.string().url(),
    curriculo: z.string().url(),
  }),
  precos: z.object({
    A: preco,
    B: preco,
    diagnosticoAvulso: z.number().positive(),
    avulso: z.number().positive(),
    aulas: z.number().positive(),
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
/** O que a página do indicador diz sobre preço na proposta. */
export const avisoPreco = site.mostrarPrecosNaProposta
  ? "A proposta que a pessoa recebe mostra só o preço cheio."
  : "A proposta que a pessoa recebe não mostra preço: os valores eu passo na conversa.";

export type Precos = typeof site.precos;

export type PlanoId = "A" | "B";

export const PLANOS: { id: PlanoId; nome: string; curto: string; inclui: string }[] = [
  {
    id: "A",
    nome: "Mentoria",
    curto: "A · Mentoria",
    inclui: "Encontro semanal + painel com seus dados toda semana.",
  },
  {
    id: "B",
    nome: "Mentoria + WhatsApp",
    curto: "B · Mentoria + WhatsApp",
    inclui: "Tudo da A + acesso direto a mim no WhatsApp, resposta em até 24h, todos os dias.",
  },
];

export const cheio = (id: PlanoId) => site.precos[id].cheio;
export const comIndicacao = (id: PlanoId) => site.precos[id].indicacao;

/** Quanto quem vem por indicação economiza nos 3 primeiros meses (o diagnóstico já está incluso na mensalidade). */
export function economiaIndicacao(id: PlanoId) {
  return (cheio(id) - comIndicacao(id)) * site.precos.comissao.mesesIniciais;
}

/** Comissão do indicador sobre o que o aluno paga: mensalidades, com o diagnóstico já incluso. */
export function comissaoTotal(mensal: number, meses: number) {
  const c = site.precos.comissao;
  return (
    mensal * c.inicial * Math.min(meses, c.mesesIniciais) +
    mensal * c.depois * Math.max(meses - c.mesesIniciais, 0)
  );
}

export const pct = (x: number) => `${Math.round(x * 100)}%`;
