const DAY_MS = 86_400_000; // 하루 = 24시간 x 60분 x 60초 x 1000밀리초

/** 시험일까지 남은 날 수. 오늘이면 0, 지났으면 음수 */
export function calcDday(target: string, today: Date = new Date()): number {
  // 'YYYY-MM-DD'를 "현지 시각 자정"으로 해석해야 하루 오차가 생기지 않는다
  const [y, m, d] = target.split('-').map(Number);
  const targetDate = new Date(y, m - 1, d);
  const base = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((targetDate.getTime() - base.getTime()) / DAY_MS);
}

export function formatDday(diff: number): string {
  if (diff === 0) return 'D-Day 🔥';
  return diff > 0 ? `D-${diff}` : `D+${-diff}`;
}

/** D-7부터 D-Day까지는 임박한 시험 */
export function isUrgent(diff: number): boolean {
  return diff >= 0 && diff <= 7;
}
