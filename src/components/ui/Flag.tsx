/** Banderas en SVG: los emojis de bandera no se dibujan en Windows (salen como letras). */
const props = {
  viewBox: '0 0 30 20',
  'aria-hidden': true,
  className: 'h-[15px] w-[22px] rounded-[3px] shadow-[0_0_0_1px_rgb(255_255_255/0.18)]',
} as const;

/** Colombia: amarillo la mitad superior, azul y rojo un cuarto cada uno. */
export function FlagCO() {
  return (
    <svg {...props}>
      <rect width="30" height="20" fill="#FCD116" />
      <rect y="10" width="30" height="5" fill="#003893" />
      <rect y="15" width="30" height="5" fill="#CE1126" />
    </svg>
  );
}

/** Estados Unidos, simplificada: a este tamaño las estrellas son puntos. */
export function FlagUS() {
  const stripes = Array.from({ length: 6 }, (_, i) => (
    <rect key={i} y={(i * 2 + 1) * (20 / 13)} width="30" height={20 / 13} fill="#fff" />
  ));
  const stars = Array.from({ length: 12 }, (_, i) => (
    <circle
      key={i}
      cx={1.6 + (i % 4) * 2.9 + (Math.floor(i / 4) % 2) * 1.45}
      cy={1.7 + Math.floor(i / 4) * 3.4}
      r="0.55"
      fill="#fff"
    />
  ));
  return (
    <svg {...props}>
      <rect width="30" height="20" fill="#B22234" />
      {stripes}
      <rect width="12" height={(20 / 13) * 7} fill="#3C3B6E" />
      {stars}
    </svg>
  );
}
