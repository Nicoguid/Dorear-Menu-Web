import React from 'react';

/**
 * Decoración de fiestas (se muestra solo entre las fechas de db/seasonal.ts).
 * Es solo dibujo: no se puede tocar y los lectores de pantalla la ignoran.
 */

/** Guirnalda de focos con tres bolas colgando. Ocupa una franja arriba de todo, del ancho de la carta (máx. 480 px). */
export const ChristmasGarland: React.FC = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 390 32"
    className="block w-full max-w-[480px] h-auto mx-auto pointer-events-none select-none"
  >
    <path d="M-10 2 Q47 26 105 4 Q163 26 220 5 Q277 26 335 5 Q380 24 400 3" fill="none" stroke="#1f5a43" strokeWidth="1.4" />
    <g>
      <circle cx="18" cy="9" r="3.2" fill="#a67c3f" />
      <circle cx="47" cy="14.5" r="3.2" fill="#1f5a43" />
      <circle cx="76" cy="11.5" r="3.2" fill="#8a2d3b" />
      <circle cx="134" cy="12" r="3.2" fill="#a67c3f" />
      <circle cx="163" cy="15" r="3.2" fill="#1f5a43" />
      <circle cx="191" cy="12.5" r="3.2" fill="#8a2d3b" />
      <circle cx="249" cy="12.5" r="3.2" fill="#a67c3f" />
      <circle cx="277" cy="15" r="3.2" fill="#1f5a43" />
      <circle cx="306" cy="12.5" r="3.2" fill="#8a2d3b" />
      <circle cx="368" cy="13" r="3.2" fill="#a67c3f" />
    </g>
    <g>
      <line x1="105" y1="4" x2="105" y2="14" stroke="#a67c3f" strokeWidth="0.8" />
      <circle cx="105" cy="21" r="6.5" fill="#8a2d3b" />
      <path d="M100.5 18.5a5.5 5.5 0 0 1 3.5-2.6" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="220" y1="5" x2="220" y2="13" stroke="#a67c3f" strokeWidth="0.8" />
      <circle cx="220" cy="21" r="7.5" fill="#1f5a43" />
      <path d="M214.6 18.6a6.5 6.5 0 0 1 4.4-3.4" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M213.5 22.5q6.5 3.4 13 0" fill="none" stroke="#c9a45f" strokeWidth="1" />
      <line x1="335" y1="5" x2="335" y2="14" stroke="#a67c3f" strokeWidth="0.8" />
      <circle cx="335" cy="21" r="6.5" fill="#c9a45f" />
      <path d="M330.5 18.5a5.5 5.5 0 0 1 3.5-2.6" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  </svg>
);

/** Brillos dorados a los costados del logo. Van dentro de un contenedor `relative`. */
export const ChristmasSparkles: React.FC = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 390 80"
    preserveAspectRatio="none"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
  >
    <g fill="#c9a45f" opacity="0.8">
      <path d="M28 14l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
      <path d="M356 30l2.4 7 7 2.4-7 2.4-2.4 7-2.4-7-7-2.4 7-2.4z" />
      <path d="M62 56l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" />
      <path d="M326 8l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" />
    </g>
  </svg>
);

/** Ramita de acebo para el título de cada sección. */
export const ChristmasHolly: React.FC = () => (
  <svg aria-hidden="true" focusable="false" viewBox="0 0 46 30" className="w-11 h-7 shrink-0 pointer-events-none select-none">
    <path d="M23 15C16 4 6 6 3 12c6-1 11 2 20 3z" fill="#1f5a43" />
    <path d="M23 15C30 4 40 6 43 12c-6-1-11 2-20 3z" fill="#2f7a5a" />
    <path d="M23 15C16 26 8 26 4 21c6-1 11-3 19-6z" fill="#2f7a5a" />
    <path d="M23 15C30 26 38 26 42 21c-6-1-11-3-19-6z" fill="#1f5a43" />
    <circle cx="21" cy="15" r="3.2" fill="#8a2d3b" />
    <circle cx="26" cy="14" r="3.2" fill="#8a2d3b" />
    <circle cx="23.5" cy="19" r="3.2" fill="#8a2d3b" />
  </svg>
);
