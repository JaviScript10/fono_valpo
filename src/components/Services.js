import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '../lib/config';

const services = [
  {
    icon: '🧒',
    title: 'Lenguaje Infantil',
    desc: 'Evaluación y terapia para niños con dificultades en comprensión y expresión del lenguaje oral y escrito. El diagnóstico temprano es clave.',
    tags: ['3–12 años', 'Evaluación', 'Terapia'],
    msg: WHATSAPP_MESSAGES.childLanguage,
    color: 'from-blue-50 to-teal-50',
    accent: 'text-blue-600',
    border: 'border-blue-100',
  },
  {
    icon: '🗣️',
    title: 'Terapia del Habla',
    desc: 'Tratamiento de dislalias, disartria, tartamudez y otros trastornos de la producción del habla. Técnicas actualizadas y resultados reales.',
    tags: ['Todas las edades', 'Articulación', 'Fluidez'],
    msg: WHATSAPP_MESSAGES.general,
    color: 'from-teal-50 to-green-50',
    accent: 'text-teal-600',
    border: 'border-teal-100',
  },
  {
    icon: '👶',
    title: 'Estimulación Temprana',
    desc: 'Programas para bebés y niños pequeños en las etapas más críticas del desarrollo del lenguaje y la comunicación.',
    tags: ['0–3 años', 'Prevención', 'Desarrollo'],
    msg: WHATSAPP_MESSAGES.childLanguage,
    color: 'from-pink-50 to-orange-50',
    accent: 'text-pink-600',
    border: 'border-pink-100',
  },
  {
    icon: '🧓',
    title: 'Adultos Mayores',
    desc: 'Intervención especializada en disfagia, disartria post-ACV, deterioro cognitivo y comunicación. Mejora directa en calidad de vida.',
    tags: ['60+ años', 'Deglución', 'Post-ACV'],
    msg: WHATSAPP_MESSAGES.general,
    color: 'from-purple-50 to-indigo-50',
    accent: 'text-purple-600',
    border: 'border-purple-100',
  },
  {
    icon: '🦻',
    title: 'Limpieza de Oído',
    desc: 'Extracción profesional de tapón de cera de forma segura e indolora. Mejora la audición y previene infecciones. Todas las edades.',
    tags: ['Todas las edades', 'Cerumen', 'Audición'],
    msg: WHATSAPP_MESSAGES.earCleaning,
    color: 'from-amber-50 to-yellow-50',
    accent: 'text-amber-600',
    border: 'border-amber-100',
  },
  {
    icon: '💻',
    title: 'Atención Online',
    desc: 'Sesiones por videollamada con la misma calidad profesional. Sin desplazamiento. Ideal para seguimiento y pacientes de todo Chile.',
    tags: ['Online', 'Todo Chile', 'Flexible'],
    msg: WHATSAPP_MESSAGES.online,
    color: 'from-cyan-50 to-sky-50',
    accent: 'text-cyan-600',
    border: 'border-cyan-100',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-teal-600 font-body font-semibold text-sm uppercase tracking-widest mb-3 block">Nuestros Servicios</span>
          <h2 className="section-title mb-4">Servicios fonoaudiológicos integrales</h2>
          <p className="section-subtitle">
            Evaluación, diagnóstico y terapia personalizada para cada etapa de la vida, con un enfoque humano y basado en evidencia científica.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <article
              key={i}
              className={`card-service bg-gradient-to-br ${service.color} border ${service.border}`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{service.icon}</span>
              </div>
              <h3 className="font-display font-semibold text-gray-800 text-xl mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm font-body leading-relaxed mb-4">{service.desc}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {service.tags.map((tag, j) => (
                  <span key={j} className="tag-pill">{tag}</span>
                ))}
              </div>
              <a
                href={getWhatsAppUrl(service.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 font-semibold text-sm ${service.accent} hover:underline transition-colors font-body group`}
              >
                Consultar
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <p className="text-gray-600 font-body mb-5">¿No encuentras lo que buscas? Contáctame directamente.</p>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base px-8 py-4"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12.004 2.003C6.476 2.003 2 6.48 2 12.008c0 1.77.461 3.491 1.337 5.006L2.046 22l5.128-1.345a10.006 10.006 0 004.83 1.236h.004c5.526 0 10.002-4.476 10.002-10.004C22.01 6.48 17.53 2.003 12.004 2.003z"/>
            </svg>
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
