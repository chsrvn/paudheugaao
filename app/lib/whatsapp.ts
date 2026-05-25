import { WHATSAPP_NUMBER } from './constants';

export function getWhatsAppLink(message: string): string {
  // Encode message for URL
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export function openWhatsApp(message: string): void {
  const link = getWhatsAppLink(message);
  window.open(link, '_blank');
}
