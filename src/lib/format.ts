/**
 * Tempo relativo em PT-BR. Usado para mostrar "há X dias" / "há X horas"
 * em cards de pipeline e em entradas de notas.
 */
export function timeAgo(iso: string, reference: Date = new Date()): string {
  const then = new Date(iso).getTime();
  const now = reference.getTime();
  const diffMs = Math.max(now - then, 0);

  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "agora há pouco";
  if (minutes < 60) return `há ${minutes} ${minutes === 1 ? "minuto" : "minutos"}`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `há ${hours} ${hours === 1 ? "hora" : "horas"}`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `há ${days} ${days === 1 ? "dia" : "dias"}`;

  const months = Math.floor(days / 30);
  if (months < 12) return `há ${months} ${months === 1 ? "mês" : "meses"}`;

  const years = Math.floor(months / 12);
  return `há ${years} ${years === 1 ? "ano" : "anos"}`;
}

/**
 * Para o card no pipeline: indica quando uma etapa está "parada" há tempo demais.
 * Retorna um tom (neutro, atenção, perigo) para o badge de tempo na etapa.
 */
export function stageStaleness(
  iso: string,
  reference: Date = new Date(),
): "fresh" | "watch" | "stale" {
  const days = (reference.getTime() - new Date(iso).getTime()) / 86400000;
  if (days < 3) return "fresh";
  if (days < 7) return "watch";
  return "stale";
}
