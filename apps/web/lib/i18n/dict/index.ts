import type { Locale } from '../locale';
import { de, type Dict } from './de';
import { en } from './en';

export type { Dict };
export const dict: Record<Locale, Dict> = { de, en };
