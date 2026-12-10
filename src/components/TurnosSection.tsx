import React, { useEffect, useRef } from 'react';

// La página de Centro Leas en Llenalo, embebida: con `embed=1` muestra sólo
// las tarjetas de las profesionales (sin su encabezado ni el aviso de cookies)
// y avisa su alto para que el iframe no tenga scroll adentro. Los links de
// WhatsApp abren en otra pestaña, así que funcionan igual desde el iframe.
const LLENALO_ORIGIN = 'https://llenalo.ar';
const LLENALO_URL = `${LLENALO_ORIGIN}/r/centroleas?embed=1&src=iframe`;
const LLENALO_PAGINA = `${LLENALO_ORIGIN}/r/centroleas`;

type MensajeDeAlto = { type: 'llenalo:embed-height'; height: number };

function esMensajeDeAlto(data: unknown): data is MensajeDeAlto {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  return d.type === 'llenalo:embed-height' && typeof d.height === 'number' && d.height > 0;
}

const TurnosSection: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // El alto lo manda Llenalo cada vez que cambia (cargan las fotos, se abre
  // un «Ver más»). Hasta que llega, el iframe usa el alto fijo de las clases.
  useEffect(() => {
    const alRecibir = (e: MessageEvent) => {
      const iframe = iframeRef.current;
      if (e.origin !== LLENALO_ORIGIN || !iframe || e.source !== iframe.contentWindow) return;
      if (!esMensajeDeAlto(e.data)) return;
      iframe.style.height = `${Math.min(Math.ceil(e.data.height), 8000)}px`;
    };
    window.addEventListener('message', alRecibir);
    return () => window.removeEventListener('message', alRecibir);
  }, []);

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
            ref={iframeRef}
            src={LLENALO_URL}
            title="Consultas y turnos con las profesionales de Centro Leas"
            loading="lazy"
            className="block w-full border-0 h-[2320px] md:h-[1960px]"
          />
        </div>

        <p className="text-center text-sage-500 text-sm mt-6">
          ¿No se ve bien?{' '}
          <a
            href={LLENALO_PAGINA}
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
