export const PHONE_DISPLAY = "+62 813-7171-6306";
export const WHATSAPP_URL = "https://wa.me/6281371716306";

export function whatsappWithMessage(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
