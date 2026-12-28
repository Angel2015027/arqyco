/** Agrega el elemento si no está en la lista; lo quita si ya estaba. */
export function toggleItem<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item]
}

/** Fecha local de hoy en formato YYYY-MM-DD (el que usa <input type="date">). */
export function todayISO() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

export const firstName = (fullName: string) => fullName.trim().split(/\s+/)[0]
