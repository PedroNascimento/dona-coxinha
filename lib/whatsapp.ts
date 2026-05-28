// lib/whatsapp.ts
// ─────────────────────────────────────────
// Número de contato da Dona Coxinha
// ⚠️ Substituir pelo número real do WhatsApp Business antes do deploy.
// ─────────────────────────────────────────

export const WHATSAPP_NUMBER = "5584994641617";

/**
 * Gera um link wa.me com a mensagem pré-codificada.
 */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Links prontos para cada CTA da página.
 */
export const WHATSAPP_LINKS = {
  generic: buildWhatsAppLink(
    "Olá! Vi o cardápio da Dona Coxinha e quero fazer um pedido 🟡"
  ),
  kitBasico: buildWhatsAppLink(
    "Olá! Quero pedir o *Kit Básico* (10 mini coxinhas - R$ 15,00) 🟡"
  ),
  kitMedio: buildWhatsAppLink(
    "Olá! Quero pedir o *Kit Médio* (20 mini coxinhas - R$ 28,00) 🟡🟡"
  ),
  kitFamilia: buildWhatsAppLink(
    "Olá! Quero pedir o *Kit Família* (30 mini coxinhas - R$ 40,00) 🟡🟡🟡"
  ),
} as const;
