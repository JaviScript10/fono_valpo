import Link from 'next/link';
import { SITE_CONFIG, getWhatsAppUrl, WHATSAPP_MESSAGES } from '../lib/config';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400">
      {/* CTA Bar */}
      <div className="bg-gradient-to-r from-teal-600 to-primary-600 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-white text-2xl font-semibold mb-1">¿Tienes dudas? Escríbeme ahora</h3>
            <p className="text-teal-100 font-body text-sm">Atención personalizada · Respuesta rápida · Valparaíso y todo Chile</p>
          </div>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white text-green-700 hover:bg-green-50 font-semibold px-7 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap font-body"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12.004 2.003C6.476 2.003 2 6.48 2 12.008c0 1.77.461 3.491 1.337 5.006L2.046 22l5.128-1.345a10.006 10.006 0 004.83 1.236h.004c5.526 0 10.002-4.476 10.002-10.004C22.01 6.48 17.53 2.003 12.004 2.003z"/>
            </svg>
            Contactar por WhatsApp
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-primary-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <div>
                <p className="font-display font-semibold text-white text-lg leading-tight">Cinthya López Suazo</p>
                <p className="text-xs text-teal-400 font-body">Fonoaudióloga · Valparaíso</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed font-body mb-5 max-w-xs">
              Fonoaudióloga titulada de la Universidad de Playa Ancha. Especialista en lenguaje infantil, terapia del habla, estimulación temprana, adultos mayores y limpieza de oído.
            </p>
            <div className="space-y-2 text-sm font-body">
              <p>📍 Valparaíso, Chile</p>
              <p>📞 <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-teal-400 transition-colors">{SITE_CONFIG.phone}</a></p>
              <p>📧 <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-teal-400 transition-colors">{SITE_CONFIG.email}</a></p>
            </div>
          </div>

          {/* Services links */}
          <div>
            <h4 className="font-body font-semibold text-white mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm font-body">
              {['Lenguaje Infantil', 'Terapia del Habla', 'Estimulación Temprana', 'Adultos Mayores', 'Limpieza de Oído', 'Atención Online'].map(s => (
                <li key={s}>
                  <a href="#servicios" className="hover:text-teal-400 transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-body font-semibold text-white mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm font-body">
              {[
                { label: 'Inicio', href: '#inicio' },
                { label: 'Servicios', href: '#servicios' },
                { label: 'Blog', href: '#blog' },
                { label: 'Testimonios', href: '#testimonios' },
                { label: 'Sobre Mí', href: '#sobre-mi' },
                { label: 'Contacto', href: '#contacto' },
              ].map(l => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-teal-400 transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
            
            <h4 className="font-body font-semibold text-white mb-3 mt-6">Blog destacado</h4>
            <ul className="space-y-2 text-sm font-body">
              <li><Link href="/blog/senales-retraso-lenguaje-infantil" className="hover:text-teal-400 transition-colors">Retraso del lenguaje infantil</Link></li>
              <li><Link href="/blog/tartamudez-mitos-realidades" className="hover:text-teal-400 transition-colors">Tartamudez: mitos y realidades</Link></li>
              <li><Link href="/blog/limpieza-oido-profesional-valparaiso" className="hover:text-teal-400 transition-colors">Limpieza de oído profesional</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-10 mt-10 border-t border-gray-800 text-xs font-body">
          <p>© {year} Cinthya López Suazo · Fonoaudióloga · Valparaíso, Chile. Todos los derechos reservados.</p>
          <p className="text-gray-600">Diseñado con ❤️ para mejorar la comunicación humana</p>
        </div>
      </div>
    </footer>
  );
}
