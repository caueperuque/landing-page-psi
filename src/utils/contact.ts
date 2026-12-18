export const WHATSAPP_NUMBER = "5518996667981";
export const WHATSAPP_DISPLAY = "(18) 99666-7981";
export const INSTAGRAM_URL = "https://www.instagram.com/thaisaraujopsic/";
export const INSTAGRAM_HANDLE = "@thaisaraujopsic";
export const EMAIL = "psicothaisaraujo@gmail.com";

export const whatsappLink = (
  mensagem = "Olá, Thais! Vim pelo seu site e gostaria de agendar uma conversa inicial.",
) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
