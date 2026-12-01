export const MAX_FLOWERS = 120;

export type SpeciesId =
  | "sunflower"
  | "cosmos"
  | "daisy"
  | "poppy"
  | "buttercup";

export interface Species {
  id: SpeciesId;
  label: string;
  petals: number;
  centerSize: number;
  stemHeight: number;
  minScale: number;
  maxScale: number;
}

export const SPECIES: Record<SpeciesId, Species> = {
  sunflower: {
    id: "sunflower",
    label: "Girasol",
    petals: 14,
    centerSize: 62,
    stemHeight: 136,
    minScale: 0.85,
    maxScale: 1.2,
  },
  cosmos: {
    id: "cosmos",
    label: "Cosmos",
    petals: 8,
    centerSize: 26,
    stemHeight: 172,
    minScale: 0.7,
    maxScale: 1.05,
  },
  daisy: {
    id: "daisy",
    label: "Margarita",
    petals: 16,
    centerSize: 30,
    stemHeight: 150,
    minScale: 0.65,
    maxScale: 0.95,
  },
  poppy: {
    id: "poppy",
    label: "Amapola",
    petals: 5,
    centerSize: 24,
    stemHeight: 162,
    minScale: 0.7,
    maxScale: 1.05,
  },
  buttercup: {
    id: "buttercup",
    label: "Botón de oro",
    petals: 5,
    centerSize: 18,
    stemHeight: 118,
    minScale: 0.6,
    maxScale: 0.9,
  },
};

export interface FlowerData {
  id: number;
  x: number;
  y: number;
  scale: number;
  swayDelay: number;
  species: SpeciesId;
  tilt: number;
}

const SPECIES_WEIGHTS: Record<SpeciesId, number> = {
  sunflower: 4,
  cosmos: 3,
  daisy: 2,
  poppy: 2,
  buttercup: 1,
};

const WEIGHTED_SPECIES = (Object.keys(SPECIES_WEIGHTS) as SpeciesId[]).flatMap(
  (id) => Array.from({ length: SPECIES_WEIGHTS[id] }, () => id),
);

export function pickSpecies(): SpeciesId {
  return WEIGHTED_SPECIES[Math.floor(Math.random() * WEIGHTED_SPECIES.length)];
}

export function pickScale(species: SpeciesId): number {
  const { minScale, maxScale } = SPECIES[species];
  return Number((Math.random() * (maxScale - minScale) + minScale).toFixed(2));
}

export function createFlower(x: number, y: number, id = Date.now() + Math.random()): FlowerData {
  const species = pickSpecies();

  return {
    id,
    x,
    y,
    scale: pickScale(species),
    swayDelay: Number((Math.random() * 3).toFixed(2)),
    species,
    tilt: Number((Math.random() * 14 - 7).toFixed(1)),
  };
}

export function randomPosition(minY = 170): { x: number; y: number } {
  const marginX = window.innerWidth < 640 ? 56 : 110;
  const maxY = window.innerHeight - 130;
  const top = Math.min(minY, maxY - 1);

  return {
    x: marginX + Math.random() * (window.innerWidth - marginX * 2),
    y: top + Math.random() * Math.max(maxY - top, 1),
  };
}

/**
 * Elige un punto con separación respecto a las flores ya plantadas para que
 * el jardín no se amontone. Prueba varios candidatos y se queda con el que
 * esté más lejos de su vecina más cercana.
 */
export function pickPosition(
  occupied: ReadonlyArray<{ x: number; y: number }>,
  minDistance = 96,
  minY = 170,
): { x: number; y: number } {
  let best = randomPosition(minY);
  let bestDistance = -1;

  for (let attempt = 0; attempt < 16; attempt++) {
    const candidate = randomPosition(minY);
    const nearest = occupied.reduce((distance, flower) => {
      const dx = candidate.x - flower.x;
      const dy = candidate.y - flower.y;
      return Math.min(distance, Math.hypot(dx, dy));
    }, Infinity);

    if (nearest > bestDistance) {
      best = candidate;
      bestDistance = nearest;
    }

    if (nearest >= minDistance) break;
  }

  return best;
}
