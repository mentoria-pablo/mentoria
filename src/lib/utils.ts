import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Prefixa um caminho interno com o `base` do Astro (Pages e previews de PR). */
export function withBase(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}

/** R$ no formato brasileiro; mostra centavos só quando houver. */
export function brl(n: number) {
  const r = Math.round(n * 100) / 100;
  return (
    "R$" +
    r.toLocaleString("pt-BR", {
      minimumFractionDigits: r % 1 ? 2 : 0,
      maximumFractionDigits: 2,
    })
  );
}

/** Link de WhatsApp com texto (número opcional). */
export function wa(texto: string, numero?: string) {
  return `https://wa.me/${numero ?? ""}?text=${encodeURIComponent(texto)}`;
}
