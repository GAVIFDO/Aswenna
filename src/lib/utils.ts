export function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatLkr(amount: number, decimals = 2): string {
  const formatted = new Intl.NumberFormat("en-LK", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
  return `LKR ${formatted}`;
}

export function formatWeightKg(weightKg: number): string {
  const hasFraction = Math.abs(weightKg % 1) > 0.001;
  const formatted = new Intl.NumberFormat("en-LK", {
    minimumFractionDigits: hasFraction ? 1 : 0,
    maximumFractionDigits: 2,
  }).format(weightKg);
  return `${formatted} kg`;
}

export function formatCountdown(target: Date | string, now = new Date()): string {
  const targetDate = typeof target === "string" ? new Date(target) : target;
  const diffMs = targetDate.getTime() - now.getTime();
  if (Number.isNaN(diffMs) || diffMs <= 0) {
    return "Closed";
  }

  const totalMinutes = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) {
    return `${days}d ${hours}h`;
  }
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${Math.max(1, minutes)}m`;
}
