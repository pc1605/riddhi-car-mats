import { BRAND } from '../data/brand';

export interface InquiryMessageParams {
  name: string;
  phone: string;
  email?: string;
  message?: string;
  productName?: string;
  carName?: string;
}

/**
 * Build a WhatsApp click-to-chat URL with a prefilled message.
 */
export function buildWhatsAppUrl(text: string): string {
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${BRAND.whatsapp}?text=${encoded}`;
}

export function buildInquiryMessage({ name, phone, email, message, productName, carName }: InquiryMessageParams): string {
  const lines = [
    `Hi, I'd like a quote from ${BRAND.name}.`,
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
  ];

  if (email?.trim()) lines.push(`Email: ${email.trim()}`);
  if (productName) lines.push(`Product: ${productName}`);
  if (carName) lines.push(`Vehicle: ${carName}`);
  if (message?.trim()) {
    lines.push('', `Message: ${message.trim()}`);
  }

  return lines.join('\n');
}
