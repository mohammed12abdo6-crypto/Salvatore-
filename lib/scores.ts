// Local leaderboard. To add Supabase later, replace only these two functions.
export type Score = { name: string; score: number; level: number; mode: string; date: string };
const KEY = "trivia-scores";
export async function getScores(): Promise<Score[]> {
  try { return JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { return []; }
}
export async function saveScore(s: Score): Promise<void> {
  const list = [...(await getScores()), s].sort((a, b) => b.score - a.score).slice(0, 10);
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {}
}
