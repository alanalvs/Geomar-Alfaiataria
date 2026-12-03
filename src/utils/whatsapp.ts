import { BRAND } from '../config/brand';

const BASE_WHATSAPP_URL = `https://wa.me/${BRAND.whatsappNumber}`;

/**
 * Generates a properly encoded WhatsApp redirect URL using the official catalog number.
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanMessage = message.trim();
  if (!cleanMessage) {
    return BASE_WHATSAPP_URL;
  }
  return `${BASE_WHATSAPP_URL}?text=${encodeURIComponent(cleanMessage)}`;
}

/**
 * Generates a personalized WhatsApp inquiry link for a specific garment model.
 */
export function buildModelInquiryUrl(modelDescription: string): string {
  return buildWhatsAppUrl(
    `Olá, ${BRAND.contactPerson}! Conheci a Geomar pelo site e gostaria de saber mais sobre o ${modelDescription}.`
  );
}

/**
 * Generates a general appointment scheduling link via WhatsApp.
 */
export function buildGeneralAppointmentUrl(): string {
  return buildWhatsAppUrl(
    `Olá, ${BRAND.contactPerson}! Conheci a Geomar Alfaiataria pelo site e gostaria de agendar um atendimento.`
  );
}

/**
 * Generates a fabric consultation inquiry link via WhatsApp.
 */
export function buildFabricInquiryUrl(fabricName?: string): string {
  if (fabricName) {
    return buildWhatsAppUrl(
      `Olá, ${BRAND.contactPerson}! Conheci a Geomar pelo site e gostaria de saber mais sobre camisas sob medida em ${fabricName}.`
    );
  }
  return buildWhatsAppUrl(
    `Olá, ${BRAND.contactPerson}! Conheci a Geomar Alfaiataria pelo site e gostaria de ajuda para escolher o tecido ideal para minha camisa sob medida.`
  );
}
