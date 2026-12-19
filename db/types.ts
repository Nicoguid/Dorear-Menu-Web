export type Language = 'es' | 'en' | 'pt';

export type DietaryTag = 'sin_tacc' | 'vegano' | 'sin_lactosa';

export type AllergenTag = 'tacc' | 'lacteos' | 'frutos_secos' | 'huevo';

export interface LocalizedString {
  es: string;
  en: string;
  pt: string;
}

export interface ProductModifier {
  id: string;
  name: LocalizedString;
  price: number;
  invalidatesDietary?: DietaryTag[];
  allergens?: AllergenTag[];
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: LocalizedString;
  description: LocalizedString;
  price: number;
  available: boolean;
  imageUrl?: string;
  dietary?: DietaryTag[];
  allergens?: AllergenTag[];
  modifiers?: ProductModifier[];
}

export interface MenuCategory {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  order: number;
}

export interface WeeklyDish {
  dayName: LocalizedString;
  dayNumber: number;
  title: LocalizedString;
  description: LocalizedString;
  imageUrl: string;
  priceDineIn: number;
  priceTakeAway: number;
  dietary?: DietaryTag[];
  allergens?: AllergenTag[];
}

/** Estado de un día del calendario de cocina (db/menuCalendar.ts). */
export type CalendarStatus = 'open' | 'lunch_only' | 'closed' | 'tbc';

/**
 * Plato de un día con fecha concreta. Es un WeeklyDish más la fecha y el estado:
 * así la tarjeta y la hoja del menú ejecutivo lo muestran igual que a un plato semanal.
 */
export interface CalendarDish extends WeeklyDish {
  isoDate: string;
  /** Nombre del día sin la fecha ("Martes"); `dayName` lleva "Martes 15". */
  weekdayName: LocalizedString;
  status: CalendarStatus;
  note?: LocalizedString;
  /** Sábado y domingo: "menú del día", sin precio ni bebida ni café. */
  isDayMenu: boolean;
}

export interface StoreSettings {
  whatsappNumber: string;
  wifiSSID: string;
  wifiPassword: string;
  groupMenuPricePerPerson: number;
}
