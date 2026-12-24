// Monta a página da proposta (src/paginas/proposta.html) com preço, contato, links e ícones.
// No HTML: {{chave}} = valor abaixo; {{nome-do-icone}} = ícone do Lucide; {{:nome}} = só o miolo do ícone.
// Duas versões saem do mesmo HTML: [[preco]]só com preços[[sem]]só sem preços[[fim]].
//  - /proposta/  a que vai para o lead; mostra preço só se mostrarPrecosNaProposta (site.json) for true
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

export function montarProposta({
  semPrecos = !site.mostrarPrecosNaProposta,
  origem = semPrecos ? "vi a página da sua mentoria" : "vi a proposta de mentoria",
  capa = "",
}: { semPrecos?: boolean; origem?: string; capa?: string } = {}) {
  // "origem" abre a mensagem do WhatsApp e diz de onde a pessoa veio.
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
