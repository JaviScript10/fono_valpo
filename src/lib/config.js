export const SITE_CONFIG = {
  name: 'Cinthya López Suazo - Fonoaudióloga',
  shortName: 'Cinthya López',
  description: 'Fonoaudióloga en Valparaíso. Especialista en lenguaje infantil, terapia del habla, estimulación temprana, adultos mayores y limpieza de oído. Atención presencial y online. Agenda por WhatsApp.',
  url: 'https://cinthyalopez.cl',
  phone: '+56932376474',
  whatsappUrl: 'https://wa.me/56932376474',
  email: 'cinthyaa.lopeeez@gmail.com',
  location: 'Valparaíso, Chile',
  region: 'Región de Valparaíso',
  university: 'Universidad de Playa Ancha',
  keywords: [
    'fonoaudióloga Valparaíso',
    'fonoaudiología Valparaíso',
    'terapia del habla Valparaíso',
    'lenguaje infantil Valparaíso',
    'estimulación temprana Valparaíso',
    'limpieza de oído Valparaíso',
    'fonoaudióloga online Chile',
    'trastornos del lenguaje niños Valparaíso',
    'dislalia Valparaíso',
    'tartamudez Valparaíso',
    'fonoaudiología adultos mayores',
    'disfagia Valparaíso',
    'Cinthya López Suazo fonoaudióloga',
  ],
};

export const WHATSAPP_MESSAGES = {
  general: 'Hola Cinthya, me gustaría obtener información sobre tus servicios de fonoaudiología.',
  appointment: 'Hola Cinthya, quisiera agendar una consulta fonoaudiológica.',
  pricing: 'Hola Cinthya, ¿podrías informarme sobre los precios de tus servicios?',
  online: 'Hola Cinthya, me interesa la atención online. ¿Cómo funciona?',
  childLanguage: 'Hola Cinthya, necesito consulta sobre lenguaje infantil para mi hijo/a.',
  earCleaning: 'Hola Cinthya, quisiera consultar sobre el servicio de limpieza de oído.',
};

export function getWhatsAppUrl(message = WHATSAPP_MESSAGES.general) {
  return `https://wa.me/56932376474?text=${encodeURIComponent(message)}`;
}
