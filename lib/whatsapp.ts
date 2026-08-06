export function whatsappLink(whatsappNumber: string, message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function propertyWhatsappLink(whatsappNumber: string, propertyName: string): string {
  return whatsappLink(whatsappNumber, `Hi Tomi, I'm interested in ${propertyName}.`);
}
