import React from 'react';

// La página de Centro Leas en Llenalo: cada profesional con su botón de
// WhatsApp. Los links de WhatsApp abren en otra pestaña, así que funcionan
// igual desde adentro del iframe.
const LLENALO_URL = 'https://llenalo.ar/r/centroleas?src=iframe';

const TurnosSection: React.FC = () => {
  return (
    <section id="turnos" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream-50 to-cream-100" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="text-center mb-12 animate-on-scroll">
          <span className="inline-block text-teal-600 font-medium text-sm tracking-wider uppercase mb-3">
            Turnos
          </span>
          <h2 className="text-sage-900 mb-4">Consultá con cada profesional</h2>
          <p className="text-sage-600 text-lg max-w-2xl mx-auto">
            Elegí con quién querés atenderte y escribile directo por WhatsApp para coordinar tu turno.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden bg-white shadow-xl ring-1 ring-sage-200/60">
          <iframe
            src={LLENALO_URL}
            title="Consultas y turnos con las profesionales de Centro Leas"
            loading="lazy"
            className="block w-full border-0 h-[2320px] md:h-[1960px]"
          />
        </div>

        <p className="text-center text-sage-500 text-sm mt-6">
          ¿No se ve bien?{' '}
          <a
            href={LLENALO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:text-teal-700 underline underline-offset-4"
          >
            Abrí las consultas en otra pestaña
          </a>
        </p>
      </div>
    </section>
  );
};

export default TurnosSection;
