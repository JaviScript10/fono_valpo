import Image from 'next/image';
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '../lib/config';

export default function AboutMe() {
  return (
    <section id="sobre-mi" className="py-20 bg-gradient-to-br from-teal-50 via-white to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Image column */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative max-w-sm w-full">
              {/* Background decoration */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-teal-100/60 transform -rotate-3" />
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl bg-primary-100/40 transform rotate-2" />
              
              {/* Photo */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/cinthya-lopez.jpg"
                  alt="Cinthya López Suazo - Fonoaudióloga en Valparaíso"
                  width={400}
                  height={520}
                  className="object-cover w-full"
                  priority
                />
              </div>

              {/* Credential badge */}
              <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl shadow-xl px-6 py-3 text-center border border-teal-100 whitespace-nowrap">
                <p className="text-xs text-gray-500 font-body">Fonoaudióloga titulada</p>
                <p className="font-display font-semibold text-teal-700 text-sm">Universidad de Playa Ancha</p>
              </div>
            </div>
          </div>

          {/* Content column */}
          <div className="lg:pl-8 mt-10 lg:mt-0">
            <span className="text-teal-600 font-body font-semibold text-sm uppercase tracking-widest mb-3 block">Sobre Mí</span>
            <h2 className="section-title mb-6">
              Hola, soy{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-primary-500">
                Cinthya López Suazo
              </span>
            </h2>
            
            <div className="space-y-4 text-gray-600 font-body leading-relaxed">
              <p>
                Soy fonoaudióloga titulada de la <strong className="text-gray-800">Universidad de Playa Ancha</strong>, con años de experiencia acompañando a niños, adultos y adultos mayores en sus procesos de comunicación, habla y deglución.
              </p>
              <p>
                Mi enfoque combina la <strong className="text-gray-800">evidencia científica actualizada</strong> con una mirada profundamente humana. Creo que cada persona tiene una historia única y merece una terapia diseñada específicamente para ella.
              </p>
              <p>
                Me especializo en el trabajo con niños con retraso del lenguaje y estimulación temprana, pero también atiendo adultos con dislalia, tartamudez y a personas mayores que han atravesado un ACV o presentan dificultades de deglución.
              </p>
              <p>
                Además, ofrezco el servicio de <strong className="text-gray-800">limpieza de oído profesional</strong>, un procedimiento seguro e indoloro que mejora significativamente la calidad auditiva.
              </p>
            </div>

            {/* Philosophy */}
            <div className="bg-white/80 rounded-2xl p-5 border border-teal-100 shadow-sm mt-6 mb-6">
              <p className="font-accent italic text-teal-800 text-lg leading-relaxed">
                "Comunicar es un derecho. Mi trabajo es ayudarte a ejercerlo plenamente, en cada etapa de tu vida."
              </p>
              <p className="text-sm text-gray-500 font-body mt-2">— Cinthya López Suazo</p>
            </div>

            {/* Credentials */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: '🎓', label: 'Formación', value: 'Universidad de Playa Ancha' },
                { icon: '📍', label: 'Ubicación', value: 'Valparaíso, Chile' },
                { icon: '💼', label: 'Especialidades', value: 'Lenguaje, Habla, Audición' },
                { icon: '📱', label: 'Modalidades', value: 'Presencial y Online' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-xs text-gray-400 font-body font-medium uppercase tracking-wide">{item.label}</p>
                    <p className="text-sm text-gray-700 font-body font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.appointment)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12.004 2.003C6.476 2.003 2 6.48 2 12.008c0 1.77.461 3.491 1.337 5.006L2.046 22l5.128-1.345a10.006 10.006 0 004.83 1.236h.004c5.526 0 10.002-4.476 10.002-10.004C22.01 6.48 17.53 2.003 12.004 2.003z"/>
              </svg>
              Agenda tu primera consulta
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
