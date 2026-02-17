import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '../lib/config';

const heroCards = [
  {
    icon: '🧒',
    title: 'Mi hijo no habla como sus compañeros',
    desc: 'Detectar retrasos a tiempo es fundamental. La intervención temprana multiplica los resultados.',
  },
  {
    icon: '🗣️',
    title: 'Tartamudez o pronunciación difícil',
    desc: 'Con técnicas actualizadas, la fluidez y claridad del habla mejoran significativamente.',
  },
  {
    icon: '🧓',
    title: 'Dificultades tras un ACV o envejecimiento',
    desc: 'La fonoaudiología recupera y mantiene la comunicación y la deglución en adultos mayores.',
  },
  {
    icon: '🦻',
    title: 'Sensación de oído tapado',
    desc: 'El cerumen acumulado puede afectar la audición. La limpieza profesional es segura y eficaz.',
  },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="hero-mesh min-h-screen pt-24 pb-16 flex flex-col justify-center relative overflow-hidden"
      aria-label="Sección principal"
    >
      {/* Decorative circles */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Top label */}
        <div className="flex justify-center mb-8">
          <span className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-700 text-sm font-medium px-4 py-2 rounded-full font-body">
            <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
            Fonoaudióloga en Valparaíso · Atención Presencial y Online
          </span>
        </div>

        {/* Main heading */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="section-title mb-4">
            <span className="text-gray-800">¿Por qué consultar a un</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-primary-500">
              fonoaudiólogo?
            </span>
          </h1>
          <p className="text-2xl md:text-3xl font-accent italic text-gray-500 mb-4">
            Comunicar es mucho más que hablar
          </p>
          <p className="section-subtitle max-w-2xl mx-auto">
            El lenguaje es la base del pensamiento, el aprendizaje y los vínculos. Un diagnóstico oportuno cambia trayectorias de vida enteras. Estas son las situaciones más frecuentes en las que puedo ayudarte:
          </p>
        </div>

        {/* Hero content: cards + image */}
        <div className="grid lg:grid-cols-2 gap-10 items-center mt-12">
          {/* Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {heroCards.map((card, i) => (
              <div
                key={i}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 border border-white hover:border-teal-200 group cursor-default"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <span className="text-3xl block mb-3">{card.icon}</span>
                <h3 className="font-display font-semibold text-gray-800 text-sm mb-2 group-hover:text-teal-700 transition-colors leading-tight">
                  {card.title}
                </h3>
                <p className="text-xs text-gray-500 font-body leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          {/* Image + CTA */}
          <div className="flex flex-col items-center gap-6">
            {/* Placeholder image - fonoaudiología themed */}
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-200 to-primary-200 rounded-3xl transform rotate-2 opacity-30" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-gradient-to-br from-teal-50 to-primary-50 border border-white">
                {/* SVG illustration placeholder */}
                <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full p-8">
                  {/* Background */}
                  <rect width="400" height="300" fill="url(#heroGrad)" />
                  
                  {/* Person silhouette */}
                  <ellipse cx="200" cy="100" rx="35" ry="40" fill="#a7f3d0" opacity="0.8"/>
                  <path d="M160 160 Q180 140 200 145 Q220 140 240 160 L250 240 Q220 250 200 248 Q180 250 150 240 Z" fill="#a7f3d0" opacity="0.8"/>
                  
                  {/* Speech bubble */}
                  <rect x="240" y="60" width="110" height="70" rx="12" fill="white" opacity="0.9"/>
                  <path d="M240 90 L225 100 L245 95Z" fill="white" opacity="0.9"/>
                  <text x="260" y="85" fontSize="10" fill="#0d9488" fontFamily="sans-serif" fontWeight="600">Hola, te</text>
                  <text x="260" y="99" fontSize="10" fill="#0d9488" fontFamily="sans-serif" fontWeight="600">escucho 😊</text>
                  <text x="260" y="118" fontSize="8" fill="#6b7280" fontFamily="sans-serif">¿En qué puedo</text>
                  <text x="260" y="130" fontSize="8" fill="#6b7280" fontFamily="sans-serif">ayudarte?</text>
                  
                  {/* Soundwave */}
                  <g transform="translate(55, 130)">
                    {[0,10,20,30,40,50,60,70,80,90].map((x, i) => (
                      <rect key={i} x={x} y={25 - [8,18,12,22,16,20,10,24,14,8][i]} width="6" height={[16,36,24,44,32,40,20,48,28,16][i]} rx="3" fill="#14b8a6" opacity="0.7"/>
                    ))}
                  </g>
                  
                  {/* Ear icon */}
                  <g transform="translate(280, 170)">
                    <circle cx="30" cy="30" r="28" fill="#d1fae5" opacity="0.8"/>
                    <text x="16" y="38" fontSize="24">🦻</text>
                  </g>
                  
                  {/* Child icon */}
                  <g transform="translate(50, 190)">
                    <circle cx="30" cy="30" r="28" fill="#ccfbf1" opacity="0.8"/>
                    <text x="16" y="38" fontSize="24">🧒</text>
                  </g>
                  
                  {/* Gradient def */}
                  <defs>
                    <linearGradient id="heroGrad" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#f0fdf4"/>
                      <stop offset="100%" stopColor="#ccfbf1"/>
                    </linearGradient>
                  </defs>
                </svg>

                {/* Badge overlay */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-xl px-4 py-2 shadow-md">
                  <p className="text-xs font-body text-gray-500">Universidad de Playa Ancha</p>
                  <p className="text-sm font-display font-semibold text-teal-700">Cinthya López Suazo</p>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.appointment)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp flex-1 justify-center text-base py-4"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12.004 2.003C6.476 2.003 2 6.48 2 12.008c0 1.77.461 3.491 1.337 5.006L2.046 22l5.128-1.345a10.006 10.006 0 004.83 1.236h.004c5.526 0 10.002-4.476 10.002-10.004C22.01 6.48 17.53 2.003 12.004 2.003z"/>
                </svg>
                Agendar Cita
              </a>
              <a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-outline flex-1 justify-center text-base py-4"
              >
                Ver Servicios
              </a>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap justify-center gap-8 mt-16 pt-8 border-t border-gray-100">
          {[
            { num: '5+', label: 'Años de experiencia' },
            { num: '100%', label: 'Compromiso con el paciente' },
            { num: '🎓', label: 'U. de Playa Ancha' },
            { num: '📱', label: 'Atención Online disponible' },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-display font-bold text-teal-600">{item.num}</div>
              <div className="text-sm text-gray-500 font-body">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
