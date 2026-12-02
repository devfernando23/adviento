export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  targetDate: Date;
}

/**
 * Determina si un día (1..24) está disponible para abrirse.
 * En Modo Vista Previa todos los días están desbloqueados.
 * En Modo Real se desbloquean los días de diciembre <= día actual.
 */
export function isDayUnlocked(
  day: number,
  previewMode: boolean,
  now: Date = new Date()
): boolean {
  if (previewMode) return true;
  const month = now.getMonth(); // 0 = enero, 11 = diciembre
  if (month === 11) {
    return now.getDate() >= day;
  }
  return false;
}

/**
 * Devuelve la fecha objetivo (00:00:00 del día `day` de diciembre)
 * y el tiempo restante hasta ella.
 */
export function getCountdownToDay(
  day: number,
  now: Date = new Date()
): CountdownParts {
  const year = now.getFullYear();
  let targetDate = new Date(year, 11, day, 0, 0, 0, 0);

  // Si hoy ya pasó ese día de diciembre (p. ej. enero), apuntar a diciembre de este mismo año
  if (now.getMonth() === 11 && now.getDate() >= day) {
    targetDate = new Date(year, 11, day, 0, 0, 0, 0);
  }

  const diffMs = Math.max(0, targetDate.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, targetDate };
}

export function formatFriendlyCountdown(parts: CountdownParts): string {
  if (parts.days > 1) {
    return `Faltan ${parts.days} días y ${parts.hours} h`;
  }
  if (parts.days === 1) {
    return `Falta 1 día y ${parts.hours} h`;
  }
  if (parts.hours > 0) {
    return `Faltan ${parts.hours} h y ${parts.minutes} min`;
  }
  if (parts.minutes > 0) {
    return `Faltan ${parts.minutes} min`;
  }
  return "Ya casi llega el momento";
}
