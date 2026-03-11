/** ランダムに1つ選択 */
export function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** ランダムにN個選択（重複なし） */
export function pickN<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

/** テンプレート内の {name} を置換 */
export function fillName(template: string, name: string): string {
  return template.replace(/\{name\}/g, name);
}

/** ランダム整数（min〜max） */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** バズ数値をランダム生成 */
export function randomBuzzNumbers() {
  const views = randomInt(500, 3000);
  const rts = randomInt(10, Math.floor(views * 0.3));
  const likes = randomInt(rts, Math.floor(views * 0.5));
  const replies = randomInt(5, Math.floor(rts * 0.5));

  return {
    views: formatCount(views * 10000),
    rts: formatCount(rts * 100),
    likes: formatCount(likes * 100),
    replies: formatCount(replies),
  };
}

/** 数値をフォーマット（1.2万、345 等） */
function formatCount(n: number): string {
  if (n >= 100000000) return (n / 100000000).toFixed(1) + "億";
  if (n >= 10000) return (n / 10000).toFixed(1).replace(/\.0$/, "") + "万";
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "千";
  return String(n);
}

/** ランダム日時文字列 */
export function randomDateTime(): string {
  const year = 2025;
  const month = randomInt(1, 12);
  const day = randomInt(1, 28);
  const hour = randomInt(0, 23);
  const min = randomInt(0, 59);
  const ampm = hour < 12 ? "AM" : "PM";
  const h12 = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${year}.${String(month).padStart(2, "0")}.${String(day).padStart(2, "0")} ${ampm} ${h12}:${String(min).padStart(2, "0")}`;
}

/** ランダム雑誌号数 */
export function randomIssue(): string {
  const num = randomInt(2800, 3200);
  const month = randomInt(1, 12);
  const day = randomInt(1, 28);
  return `第${num}号 ${month}月${day}日号`;
}
