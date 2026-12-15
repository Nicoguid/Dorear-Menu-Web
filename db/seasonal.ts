/**
 * Decoración de fiestas. Se prende y se apaga sola según la fecha de Buenos Aires.
 * Para cambiar los días, editar estas dos fechas (inclusive, formato AAAA-MM-DD).
 */
export const CHRISTMAS_FROM = '2026-12-15';
export const CHRISTMAS_UNTIL = '2026-12-30';

export function isChristmasSeason(todayIso: string): boolean {
  return todayIso >= CHRISTMAS_FROM && todayIso <= CHRISTMAS_UNTIL;
}
