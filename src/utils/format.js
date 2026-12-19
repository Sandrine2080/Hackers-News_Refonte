const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** 0.5 -> « il y a 30 minutes », 2 -> « il y a 2 heures », 48 -> « il y a 2 jours ». */
export function formatRelativeTime(hoursAgo) {
  if (hoursAgo < 1) {
    const minutes = Math.max(1, Math.round(hoursAgo * 60));
    return `il y a ${plural(minutes, "minute", "minutes")}`;
  }
  if (hoursAgo < 24) {
    return `il y a ${plural(Math.round(hoursAgo), "heure", "heures")}`;
  }
  return `il y a ${plural(Math.round(hoursAgo / 24), "jour", "jours")}`;
}

/** 850 -> « 850 », 1200 -> « 1,2K ». */
export function formatPoints(points) {
  if (points < 1000) return String(points);
  return `${(points / 1000).toFixed(1).replace(".", ",")}K`;
}

export function formatComments(count) {
  return plural(count, "commentaire", "commentaires");
}

export function getInitials(name) {
  return name.slice(0, 2).toUpperCase();
}
