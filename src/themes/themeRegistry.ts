export const DESIGN_IDS = ['aurora', 'bosque', 'neon'] as const;

export type DesignId = (typeof DESIGN_IDS)[number];

export interface ThemeDefinition {
  id: DesignId;
  name: string;
  description: string;
}

/**
 * Single source of truth for the available card designs.
 * Each entry needs a matching `<id>.css` stylesheet in this folder that scopes
 * its custom properties to `[data-theme='<id>']`.
 */
export const themeRegistry = {
  aurora: {
    id: 'aurora',
    name: 'Aurora',
    description: 'Degradados violeta, rosa y azul con luces suaves.',
  },
  bosque: {
    id: 'bosque',
    name: 'Bosque',
    description: 'Verdes profundos, dorados y adornos clásicos.',
  },
  neon: {
    id: 'neon',
    name: 'Neón',
    description: 'Noche oscura con brillos cian, magenta y amarillo.',
  },
} as const satisfies Record<DesignId, ThemeDefinition>;

export function isDesignId(value: unknown): value is DesignId {
  return typeof value === 'string' && Object.hasOwn(themeRegistry, value);
}
