export interface GiftPlacement {
  day: number;
  position: [number, number, number];
  rotationY: number;
  size: [number, number, number]; // [width, height, depth]
  wrapColor: string;
  ribbonColor: string;
  isGrandFinale?: boolean;
}

const WRAP_PALETTE = [
  { wrap: "#7d2331", ribbon: "#e4b96c" }, // Burdeos terciopelo + oro
  { wrap: "#1e493d", ribbon: "#e8ca86" }, // Pino profundo + champán
  { wrap: "#223454", ribbon: "#dfc080" }, // Azul medianoche + latón
  { wrap: "#5a2a3e", ribbon: "#ebd2a0" }, // Ciruela cálida + marfil oro
  { wrap: "#8f372f", ribbon: "#f0d8a8" }, // Granate navideño + crema oro
  { wrap: "#2e4f4f", ribbon: "#e3b96c" }, // Verde invernal + oro viejo
  { wrap: "#4c2c24", ribbon: "#e7bf72" }, // Cacao cálido + dorado
  { wrap: "#2b3b5c", ribbon: "#e8c888" }, // Índigo nocturno + oro suave
] as const;

const SIZE_VARIANTS: readonly [number, number, number][] = [
  [0.78, 0.64, 0.78],
  [0.86, 0.56, 0.72],
  [0.72, 0.74, 0.72],
  [0.82, 0.62, 0.78],
  [0.74, 0.68, 0.76],
];

/**
 * Distribuye las 24 cajitas en dos anillos concéntricos alrededor de la cabaña
 * y el árbol navideño, con el Día 1 al frente-izquierda y el Día 24 en un lugar
 * destacado al frente-centro.
 */
export function buildGiftPlacements(): GiftPlacement[] {
  const placements: GiftPlacement[] = [];

  // Anillo interior: días 1 al 8 (radio 3.45)
  const innerCount = 8;
  const innerRadius = 3.45;
  for (let i = 0; i < innerCount; i++) {
    const day = i + 1;
    // Empezamos cerca del frente-izquierda (angle = -0.35 rad respecto al eje +Z)
    const angle = -0.45 + (i / innerCount) * Math.PI * 2;
    const x = Math.sin(angle) * innerRadius;
    const z = Math.cos(angle) * innerRadius;
    const palette = WRAP_PALETTE[i % WRAP_PALETTE.length];
    const size = SIZE_VARIANTS[i % SIZE_VARIANTS.length];

    placements.push({
      day,
      position: [x, 0, z],
      rotationY: angle, // Cara frontal mirando hacia afuera del centro
      size,
      wrapColor: palette.wrap,
      ribbonColor: palette.ribbon,
    });
  }

  // Anillo exterior: días 9 al 24 (radio 5.25), escalonados respecto al anillo interior
  const outerCount = 16;
  const outerRadius = 5.25;
  for (let i = 0; i < outerCount; i++) {
    const day = i + 9;
    // Desfase para que el día 24 quede en el frente-centro (+Z) y ninguno quede tapado
    const angle = ((i + 1) / outerCount) * Math.PI * 2;
    const isFinale = day === 24;
    const radius = isFinale ? 5.05 : outerRadius + (i % 2 === 0 ? 0.12 : -0.1);
    const x = Math.sin(angle) * radius;
    const z = Math.cos(angle) * radius;
    const palette = isFinale
      ? { wrap: "#8f1d2c", ribbon: "#f5cf76" }
      : WRAP_PALETTE[(i + 3) % WRAP_PALETTE.length];
    const size: [number, number, number] = isFinale
      ? [0.96, 0.82, 0.96]
      : SIZE_VARIANTS[(i + 2) % SIZE_VARIANTS.length];

    placements.push({
      day,
      position: [x, 0, z],
      rotationY: angle,
      size,
      wrapColor: palette.wrap,
      ribbonColor: palette.ribbon,
      isGrandFinale: isFinale,
    });
  }

  return placements;
}

export const GIFT_PLACEMENTS: readonly GiftPlacement[] = buildGiftPlacements();
