import { CalendarDish, CalendarStatus, LocalizedString } from './types';

/**
 * Calendario de cocina por fecha. La tarjeta del menú ejecutivo lo usa sola:
 * si hoy (hora de Buenos Aires) tiene una entrada, muestra la semana de lunes a
 * domingo con estos platos. Si hoy no tiene entrada, o la dueña fijó un día a mano
 * en el panel, la carta vuelve al menú semanal de siempre (lunes a viernes).
 *
 * Para cargar un mes nuevo: agregar líneas `day(...)` al final de CALENDAR.
 * Fecha en formato AAAA-MM-DD. Los precios salen del menú semanal de la carta.
 */

interface Entry {
  date: string;
  title: LocalizedString;
  description?: LocalizedString;
  note?: LocalizedString;
  status: CalendarStatus;
}

const L = (es: string, en: string, pt: string): LocalizedString => ({ es, en, pt });

function day(
  date: string,
  title: LocalizedString,
  opts: { description?: LocalizedString; note?: LocalizedString; status?: CalendarStatus } = {}
): Entry {
  return { date, title, status: opts.status ?? 'open', description: opts.description, note: opts.note };
}

const CLOSED = L('Cerrado', 'Closed', 'Fechado');
const LUNCH_ONLY = L('Solo mediodía', 'Lunch only', 'Só no almoço');
const PASTA_FESTIVAL = L('Festival de pastas', 'Pasta festival', 'Festival de massas');
const PASTA_NOTE = L(
  '2 pastas · 4 salsas a elección',
  '2 pastas · 4 sauces of your choice',
  '2 massas · 4 molhos à escolha'
);

export const CALENDAR: Entry[] = [
  // Diciembre 2026
  day('2026-12-09', L('Risotto al curry con champiñones', 'Curry risotto with mushrooms', 'Risoto de curry com cogumelos')),
  day('2026-12-10', L('Roll de merluza con puré mixto', 'Hake roll with mixed mash', 'Rocambole de merluza com purê misto')),
  day('2026-12-11', L('Milanesa de peceto con ensalada fresca y puré', 'Beef eye-round cutlet with fresh salad and mash', 'Milanesa de peceto com salada fresca e purê')),
  day('2026-12-12', L('Ribs con dips y papa al horno', 'Ribs with dips and baked potato', 'Ribs com molhos e batata assada')),
  day('2026-12-13', L('Lasaña de jamón, queso, boloñesa y verdura con salsa bechamel', 'Lasagna with ham, cheese, bolognese and vegetables in béchamel', 'Lasanha de presunto, queijo, bolonhesa e legumes com molho bechamel')),
  day('2026-12-14', L('Tarta de atún con ensalada de acompañamiento', 'Tuna tart with side salad', 'Torta de atum com salada')),
  day('2026-12-15', L('Bondiola braseada con puré de papa rústico', 'Braised pork shoulder with rustic mashed potatoes', 'Copa lombo braseado com purê rústico de batata')),
  day('2026-12-16', L('Maccheroni con salsa de ave', 'Maccheroni with poultry sauce', 'Maccheroni com molho de ave')),
  day('2026-12-17', L('Ensalada César (de atún o de pollo)', 'Caesar salad (tuna or chicken)', 'Salada Caesar (de atum ou de frango)')),
  day('2026-12-18', L('Pastel de calabaza', 'Pumpkin bake', 'Pastel de abóbora')),
  day('2026-12-19', L('Salmón con boniato al horno y crema azafranada', 'Salmon with baked sweet potato and saffron cream', 'Salmão com batata-doce assada e creme de açafrão')),
  day('2026-12-20', L('Arepas rellenas de pollo y palta', 'Arepas stuffed with chicken and avocado', 'Arepas recheadas com frango e abacate')),
  day('2026-12-21', L('Filet de merluza a la romana con papas provenzal', 'Roman-style hake fillet with provençal potatoes', 'Filé de merluza à romana com batatas provençal')),
  day('2026-12-22', L('Pollo al limón con ensalada rusa', 'Lemon chicken with Russian salad', 'Frango ao limão com salada russa')),
  day('2026-12-23', L('Crepe de pollo con ensalada', 'Chicken crepe with salad', 'Crepe de frango com salada')),
  day('2026-12-24', L('Pizza individual', 'Individual pizza', 'Pizza individual'), { status: 'lunch_only', note: LUNCH_ONLY }),
  day('2026-12-25', CLOSED, { status: 'closed', note: L('Navidad', 'Christmas Day', 'Natal') }),
  day('2026-12-26', L('Carne de cocción lenta con calabaza al horno', 'Slow-cooked beef with roasted pumpkin', 'Carne de cozimento lento com abóbora assada')),
  day('2026-12-27', PASTA_FESTIVAL, { note: PASTA_NOTE }),
  day('2026-12-28', L('2 mini tartas (jamón, queso, huevo y tomate) con papas noisette', '2 mini tarts (ham, cheese, egg and tomato) with noisette potatoes', '2 mini tortas (presunto, queijo, ovo e tomate) com batatas noisette')),
  day('2026-12-29', L('Pechuga rellena de jamón y queso con papa al horno', 'Chicken breast stuffed with ham and cheese, with baked potato', 'Peito de frango recheado com presunto e queijo, com batata assada')),
  day('2026-12-30', L('Ensalada con legumbres', 'Legume salad', 'Salada com leguminosas')),
  day('2026-12-31', L('A confirmar', 'To be confirmed', 'A confirmar'), { status: 'tbc' }),
  // Enero 2027
  day('2027-01-01', CLOSED, { status: 'closed', note: L('Año Nuevo', "New Year's Day", 'Ano Novo') }),
  day('2027-01-02', PASTA_FESTIVAL, { note: PASTA_NOTE }),
];

const WEEKDAYS: LocalizedString[] = [
  L('Domingo', 'Sunday', 'Domingo'),
  L('Lunes', 'Monday', 'Segunda'),
  L('Martes', 'Tuesday', 'Terça'),
  L('Miércoles', 'Wednesday', 'Quarta'),
  L('Jueves', 'Thursday', 'Quinta'),
  L('Viernes', 'Friday', 'Sexta'),
  L('Sábado', 'Saturday', 'Sábado'),
];

const BY_DATE = new Map(CALENDAR.map((e) => [e.date, e]));

function parseIso(iso: string): Date {
  const [y, m, d] = iso.split('-').map((n) => parseInt(n, 10));
  return new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
}

function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Semana (lunes a domingo) que contiene a `todayIso`, solo con los días cargados.
 * Devuelve null si hoy no tiene entrada: en ese caso la carta usa el menú semanal.
 */
export function buildCalendarWeek(
  todayIso: string,
  prices: { priceDineIn: number; priceTakeAway: number }
): CalendarDish[] | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(todayIso) || !BY_DATE.has(todayIso)) return null;

  const today = parseIso(todayIso);
  const monday = new Date(today.getTime() - ((today.getUTCDay() + 6) % 7) * 86_400_000);
  const week: CalendarDish[] = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(monday.getTime() + i * 86_400_000);
    const entry = BY_DATE.get(toIso(date));
    if (!entry) continue;
    const dow = date.getUTCDay();
    const wd = WEEKDAYS[dow];
    const n = date.getUTCDate();
    const isDayMenu = dow === 0 || dow === 6;
    const noPrice = isDayMenu || entry.status === 'closed' || entry.status === 'tbc';
    week.push({
      isoDate: entry.date,
      dayNumber: dow === 0 ? 7 : dow,
      weekdayName: wd,
      dayName: { es: `${wd.es} ${n}`, en: `${wd.en} ${n}`, pt: `${wd.pt} ${n}` },
      title: entry.title,
      description: entry.description ?? { es: '', en: '', pt: '' },
      note: entry.note,
      status: entry.status,
      isDayMenu,
      imageUrl: '',
      priceDineIn: noPrice ? 0 : prices.priceDineIn,
      priceTakeAway: noPrice ? 0 : prices.priceTakeAway,
      dietary: [],
      allergens: [],
    });
  }
  return week;
}
