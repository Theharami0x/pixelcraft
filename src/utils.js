// Replace this number with your WhatsApp number, including country code.
// Example for India: 919876543210 (no +, spaces, or dashes).
export const WHATSAPP_NUMBER = "919575045471";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi PixelCraft! I’d like to discuss a website project."
)}`;

export function createWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
