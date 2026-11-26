import type { VisualItemMeta } from '../types/schema';
import { MANDATORY_AND_PROHIBITORY_SIGNS } from './catalog/signsCatalogPart1';
import { WARNING_AND_INFO_SIGNS } from './catalog/signsCatalogPart2';
import { MARKINGS_SCENARIOS_SIGNALS_CATALOG } from './catalog/markingsScenariosSignalsCatalog';

export const VISUAL_CATALOG: VisualItemMeta[] = [
  ...MANDATORY_AND_PROHIBITORY_SIGNS,
  ...WARNING_AND_INFO_SIGNS,
  ...MARKINGS_SCENARIOS_SIGNALS_CATALOG,
];

export const VISUAL_MAP: Record<string, VisualItemMeta> = Object.fromEntries(
  VISUAL_CATALOG.map((item) => [item.id, item])
);
