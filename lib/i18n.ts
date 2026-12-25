import type { Lang } from "./questions";
export const tr = (s: string, lang: Lang) => { const [en, ar] = s.split("|"); return lang === "ar" ? ar ?? en : en; };
export const ui = {
  title: "Fandom Trivia|تحدي المعجبين", tagline: "Shows, games & anime. How big a fan are you?|مسلسلات وألعاب وأنمي. ما مدى معرفتك؟",
  mode: "Mode|النمط", classic: "Trivia|أسئلة", guess: "Guess the character|خمّن الشخصية",
  category: "Category|التصنيف", all: "All categories|كل التصنيفات", difficulty: "Difficulty|الصعوبة",
  easy: "Easy|سهل", medium: "Medium|متوسط", hard: "Hard|صعب", impossible: "Impossible|مستحيل",
  start: "Start game|ابدأ اللعب", score: "Score|النقاط", who: "Who is it?|من هي الشخصية؟", next: "Next|التالي",
  finish: "See results|النتيجة", right: "Correct!|إجابة صحيحة!", wrong: "Wrong|إجابة خاطئة", timeup: "Time is up|انتهى الوقت",
  result: "Your result|نتيجتك", correct: "correct answers|إجابات صحيحة", name: "Your name|اسمك", save: "Save score|احفظ النتيجة",
  saved: "Saved|تم الحفظ", again: "Play again|العب مرة أخرى", home: "Home|الرئيسية", quit: "Quit|خروج",
  board: "Leaderboard|المتصدرون", empty: "No scores yet.|لا توجد نتائج بعد.",
  local: "Scores are saved on this device only.|النتائج محفوظة على هذا الجهاز فقط.",
  disclaimer: "Unofficial fan project. Not affiliated with any show or game publisher.|مشروع معجبين غير رسمي ولا يتبع أي جهة منتجة.",
};
