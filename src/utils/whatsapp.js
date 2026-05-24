import { BRAND } from '../data/brand';

/**
 * Build a WhatsApp click-to-chat URL with a prefilled message.
 */
export function buildWhatsAppUrl(text) {
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${BRAND.whatsapp}?text=${encoded}`;
}

export function buildInquiryMessage({ name, phone, email, message, productName, carName }) {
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
