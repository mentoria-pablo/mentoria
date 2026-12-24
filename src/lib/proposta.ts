// Monta a página da proposta (src/paginas/proposta.html) com preço, contato, links e ícones.
// No HTML: {{chave}} = valor abaixo; {{nome-do-icone}} = ícone do Lucide; {{:nome}} = só o miolo do ícone.
// Duas versões saem do mesmo HTML: [[preco]]só na oficial[[sem]]só na sem preços[[fim]].
//  - /proposta/  oficial, com preços (para mandar direto ao lead)
//  - /linkedin/  sem preços (link do perfil no LinkedIn)
import { existsSync, readFileSync } from "node:fs";
import modelo from "@/paginas/proposta.html?raw";
import { site, cheio } from "@/data/schema";
import { brl, wa, withBase } from "@/lib/utils";

const { contato, precos } = site;
const BLOCO = /\[\[preco\]\]([\s\S]*?)\[\[sem\]\]([\s\S]*?)\[\[fim\]\]/g;

const arquivo = (n: string) => `node_modules/lucide-static/icons/${n}.svg`;
// Ícone com nome errado quebra o build em vez de ir vazio para o ar.
const miolo = (n: string) =>
  (/<svg[^>]*>([\s\S]*)<\/svg>/.exec(readFileSync(arquivo(n), "utf8"))?.[1] ?? "")
    .replace(/\s+/g, " ")
    .trim();

// Ícones usados pelo script: todo texto entre aspas que tem o nome de um ícone.
const script = modelo.slice(modelo.indexOf("// Capa: ciclo"));
const nomes = [...script.matchAll(/"([a-z]+(?:-[a-z]+)*)"/g)].map((m) => m[1] ?? "");
const usados = [...new Set([...nomes, "sun", "moon"])].filter((n) => existsSync(arquivo(n)));
const icones = JSON.stringify(Object.fromEntries(usados.map((n) => [n, miolo(n)]))).replaceAll(
  "</",
  "<\\/",
);

export function montarProposta({ semPrecos = false, capa = "" } = {}) {
  // A mensagem do WhatsApp diz de onde a pessoa veio.
  const origem = semPrecos ? "vi sua mentoria pelo LinkedIn" : "vi a proposta de mentoria";
  const conversa = (t: string) => wa(`Oi Pablo, ${origem} e quero ${t}.`, contato.whatsapp);
  const valores: Record<string, string> = {
    A: brl(cheio("A")),
    B: brl(cheio("B")),
    D: brl(precos.diagnosticoAvulso),
    V: brl(precos.avulso),
    wa: conversa("conversar"),
    waA: conversa("a opção A"),
    waB: conversa("a opção B"),
    linkedin: contato.linkedin,
    curriculo: contato.curriculo,
    contato: `${contato.whatsappTexto} · ${contato.email}`,
    foto: withBase("foto.jpg"),
    favicon: withBase("favicon.svg"),
    capa,
  };

  return modelo
    .replace(BLOCO, (_, com: string, sem: string) => (semPrecos ? sem : com))
    .replace("{{ICO}}", () => icones)
    .replace(/\{\{([:\w-]+)\}\}/g, (_, k: string) => {
      if (k in valores) return valores[k] ?? "";
      if (k.startsWith(":")) return miolo(k.slice(1));
      return `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${miolo(k)}</svg>`;
    });
}
