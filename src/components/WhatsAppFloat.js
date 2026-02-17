import { useState } from 'react';
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '../lib/config';

const quickOptions = [
  { label: '📅 Agendar una cita', msg: WHATSAPP_MESSAGES.appointment },
  { label: '💰 Consultar precios', msg: WHATSAPP_MESSAGES.pricing },
  { label: '🧒 Lenguaje infantil', msg: WHATSAPP_MESSAGES.childLanguage },
  { label: '🦻 Limpieza de oído', msg: WHATSAPP_MESSAGES.earCleaning },
  { label: '💻 Atención online', msg: WHATSAPP_MESSAGES.online },
  { label: '💬 Consulta general', msg: WHATSAPP_MESSAGES.general },
];

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Chat popup */}
      {open && (
        <div className="fixed bottom-24 right-4 md:right-6 z-50 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold font-body text-sm">Cinthya López</p>
              <p className="text-green-100 text-xs font-body flex items-center gap-1">
                <span className="w-2 h-2 bg-green-300 rounded-full inline-block" />
                En línea · Responde rápido
              </p>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Chat bubble */}
          <div className="p-4 bg-gray-50">
            <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm border border-gray-100 mb-3">
              <p className="text-sm text-gray-700 font-body leading-relaxed">
                👋 ¡Hola! Soy Cinthya López, fonoaudióloga en Valparaíso.
              </p>
              <p className="text-sm text-gray-700 font-body leading-relaxed mt-1">
                ¿En qué puedo ayudarte hoy?
              </p>
            </div>
          </div>

          {/* Options */}
          <div className="px-4 pb-4 space-y-2">
            {quickOptions.map((opt, i) => (
              <a
                key={i}
                href={getWhatsAppUrl(opt.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-left text-sm font-body px-4 py-2.5 bg-gray-50 hover:bg-green-50 hover:border-green-200 border border-gray-200 rounded-xl text-gray-700 hover:text-green-700 transition-all duration-200"
              >
                {opt.label}
              </a>
            ))}
          </div>

          {/* Footer */}
          <div className="px-4 pb-4 pt-1">
            <p className="text-xs text-center text-gray-400 font-body">Powered by WhatsApp Business</p>
          </div>
        </div>
      )}

      {/* Main floating button */}
      <button
        onClick={() => setOpen(!open)}
        className={`whatsapp-float w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${
          open ? 'bg-gray-700 scale-95' : 'bg-green-500 hover:bg-green-600 hover:scale-110'
        }`}
        aria-label="Abrir chat de WhatsApp"
      >
        {open ? (
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12.004 2.003C6.476 2.003 2 6.48 2 12.008c0 1.77.461 3.491 1.337 5.006L2.046 22l5.128-1.345a10.006 10.006 0 004.83 1.236h.004c5.526 0 10.002-4.476 10.002-10.004C22.01 6.48 17.53 2.003 12.004 2.003z"/>
          </svg>
        )}
      </button>

      {/* Tooltip */}
      {!open && (
        <div className="fixed bottom-28 right-20 z-50 pointer-events-none">
          <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-1.5 font-body whitespace-nowrap shadow-lg">
            ¡Escríbeme! 💬
            <div className="absolute right-0 top-1/2 transform translate-x-1 -translate-y-1/2 border-4 border-transparent border-l-gray-900" />
          </div>
        </div>
      )}
    </>
  );
}
