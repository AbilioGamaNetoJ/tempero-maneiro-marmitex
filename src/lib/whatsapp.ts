export const HOUSE_WHATSAPP = "5548988651326";

export function orderLink(name: string, code: string): string {
  const text = [
    "Olá! Ganhei um prêmio na Roleta do Tempero Maneiro.",
    `Nome: ${name}`,
    `Cupom: ${code}`,
    "Quero fazer meu pedido.",
  ].join("\n");

  return `https://wa.me/${HOUSE_WHATSAPP}?text=${encodeURIComponent(text)}`;
}
