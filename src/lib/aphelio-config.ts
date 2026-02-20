export const APHELIO = {
  business: "Aphelio Lab",
  city: "Varginha, MG",
  instagramHandle: "@apheli0lab",
  instagramUrl: "https://www.instagram.com/apheli0lab",
  // WhatsApp no formato internacional (DDI+DDD+número, só dígitos)
  whatsappNumber: "5535999096959",
};

export function buildWhatsAppLink(message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${APHELIO.whatsappNumber}?text=${text}`;
}

export function defaultWhatsAppMessage() {
  return "Olá! Vim do Instagram e quero agendar um diagnóstico para automação.";
}

export function messageFromLead(lead: {
  nome: string;
  empresa: string;
  whatsapp: string;
  segmento: string;
  dor: string;
}) {
  return [
    `Olá! Quero agendar um diagnóstico com a Aphelio Lab.`,
    ``,
    `• Nome: ${lead.nome}`,
    `• Empresa: ${lead.empresa}`,
    `• WhatsApp: ${lead.whatsapp}`,
    `• Segmento: ${lead.segmento}`,
    `• Dor principal: ${lead.dor}`,
    ``,
    `Pode me orientar no próximo passo?`,
  ].join("\n");
}

export const STORAGE_KEYS = {
  lead: "aphelio_lead",
  wa: "aphelio_wa",
};
