"use client";
import { useEffect, useState } from "react";
import Board from "./Board";
import { openQuestions, categories, characters, questions, type Cat, type Lang, type Level, type Q } from "@/lib/questions";
import { tr, ui } from "@/lib/i18n";
import { getScores, saveScore, type Score } from "@/lib/scores";

const SECONDS = [30, 25, 20, 15];
const POINTS = [100, 200, 300, 500];
const LEVELS = [ui.easy, ui.medium, ui.hard, ui.impossible];
type Mode = "classic" | "guess";

function shuffle<T>(list: T[]) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const card = "rounded-2xl border border-purple-500/20 bg-white/[0.03] p-4";
const primary = "w-full rounded-xl bg-purple-600 px-5 py-3 font-bold transition hover:bg-purple-500";
const chip = (on: boolean) =>
  `rounded-xl border px-3 py-3 text-sm font-semibold transition ${on ? "border-purple-400 bg-purple-600/30" : "border-white/10 bg-white/[0.03] hover:border-purple-500/60"}`;

export default function Game() {
  const [lang, setLang] = useState<Lang>("en");
  const [screen, setScreen] = useState<"home" | "play" | "end" | "board" | "teams">("home");
  const [mode, setMode] = useState<Mode>("classic");
  const [cat, setCat] = useState<Cat | "all">("all");
  const [level, setLevel] = useState<Level>(0);
  const [deck, setDeck] = useState<Q[]>([]);
  const [index, setIndex] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [picked, setPicked] = useState<string | null>(null); // "" means time ran out
  const [left, setLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);
  const [board, setBoard] = useState<Score[]>([]);
  const t = (s: string) => tr(s, lang);

  useEffect(() => { try { if (localStorage.getItem("lang") === "ar") setLang("ar"); } catch {} }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const toggleLang = () => {
    const next = lang === "en" ? "ar" : "en";
    setLang(next);
    try { localStorage.setItem("lang", next); } catch {}
  };

  // Countdown based on a deadline, so it stays accurate in background tabs.
  useEffect(() => {
    if (screen !== "play" || picked !== null || !deck[index]) return;
    const end = Date.now() + SECONDS[deck[index].level] * 1000;
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) setPicked("");
    }, 200);
    return () => clearInterval(id);
  }, [screen, index, deck, picked]);

  const show = (list: Q[], i: number) => {
    setIndex(i); setPicked(null); setOptions(shuffle(list[i].a)); setLeft(SECONDS[list[i].level]);
  };

  // Guess mode has few clues per level, so it includes every level up to the chosen one.
  const pool = (mode === "classic" ? [...questions, ...openQuestions] : characters).filter(
    q => (cat === "all" || q.cat === cat) && (mode === "classic" ? (level === 2 ? q.level >= 2 : q.level === level) : q.level <= level));

  const start = () => {
    if (!pool.length) return;
    const list = shuffle(pool).slice(0, 10);
    setDeck(list); setScore(0); setHits(0); setSaved(false); setScreen("play"); show(list, 0);
  };

  const answer = (option: string) => {
    if (picked !== null) return;
    const q = deck[index];
    setPicked(option);
    if (option === q.a[0]) {
      setScore(s => s + POINTS[q.level] + Math.round((left / SECONDS[q.level]) * POINTS[q.level] * 0.5));
      setHits(h => h + 1);
    }
  };

  const openBoard = async () => { setBoard(await getScores()); setScreen("board"); };
  const save = async () => {
    await saveScore({ name: name.trim() || "Player", score, level, mode, date: new Date().toISOString() });
    setSaved(true);
  };

  const q = deck[index];

  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col gap-5 px-4 py-5">
      <header className="flex items-center justify-between gap-2">
        <button onClick={() => { if (screen !== "teams" || confirm(t("Leave the board? The game will be lost.|الخروج من اللوحة؟ ستضيع اللعبة."))) setScreen("home"); }} className="text-xl font-black text-purple-400">{t(ui.title)}</button>
        <div className="flex gap-2">
          {screen !== "teams" && <button onClick={openBoard} aria-label={t(ui.board)} className={chip(false)}>🏆</button>}
          <button onClick={toggleLang} className={chip(false)}>{lang === "en" ? "العربية" : "English"}</button>
        </div>
      </header>

      {screen === "home" && (
        <>
          <p className="text-lg text-zinc-300">{t(ui.tagline)}</p>
          <button onClick={() => setScreen("teams")} className="w-full rounded-2xl border border-purple-400 bg-gradient-to-br from-purple-700 to-purple-950 p-5 text-start">
            <span className="block text-xl font-black">🎲 {t("Question board|لوحة الأسئلة")}</span>
            <span className="text-sm text-purple-100">{t("2 teams · 6 categories · bomb and double points|فريقان · 6 فئات · قنبلة ونقاط مضاعفة")}</span>
          </button>
          <section className={card}>
            <h2 className="mb-2 text-sm text-zinc-400">{t(ui.mode)}</h2>
            <div className="grid grid-cols-2 gap-2">
              {(["classic", "guess"] as const).map(m => (
                <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)} className={chip(mode === m)}>{t(ui[m])}</button>
              ))}
            </div>
          </section>
          <section className={card}>
            <h2 className="mb-2 text-sm text-zinc-400">{t(ui.category)}</h2>
            <div className="grid grid-cols-2 gap-2">
              <button aria-pressed={cat === "all"} onClick={() => setCat("all")} className={`col-span-2 ${chip(cat === "all")}`}>✨ {t(ui.all)}</button>
              {categories.map(c => (
                <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className={chip(cat === c.id)}>{c.icon} {t(c.name)}</button>
              ))}
            </div>
          </section>
          <section className={card}>
            <h2 className="mb-2 text-sm text-zinc-400">{t(ui.difficulty)}</h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {LEVELS.map((l, i) => (
                <button key={l} aria-pressed={level === i} onClick={() => setLevel(i as Level)} className={chip(level === i)}>{t(l)}</button>
              ))}
            </div>
          </section>
          <button onClick={start} disabled={!pool.length} className={`${primary} disabled:opacity-40`}>{t(ui.start)}</button>
        </>
      )}

      {screen === "teams" && <Board lang={lang} />}

      {screen === "play" && q && (
        <>
          <div className="flex justify-between text-sm text-zinc-400">
            <span>{index + 1} / {deck.length}</span>
            <span>{t(ui.score)}: {score}</span>
            <span className={left <= 5 ? "font-bold text-red-400" : ""}>⏱ {left}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full bg-purple-500 transition-all" style={{ width: `${(left / SECONDS[q.level]) * 100}%` }} />
          </div>
          <div className={card}>
            {mode === "guess" ? (
              <>
                <h2 className="mb-3 font-bold">{t(ui.who)}</h2>
                <ul className="space-y-2">{t(q.q).split("/").map(c => <li key={c} className="rounded-lg bg-purple-500/10 px-3 py-2">{c.trim()}</li>)}</ul>
              </>
            ) : <h2 className="text-xl font-bold">{t(q.q)}</h2>}
          </div>
          <div className="grid gap-3">
            {options.map(o => {
              const state = picked === null ? "border-white/10 hover:border-purple-500"
                : o === q.a[0] ? "border-green-400 bg-green-500/20"
                : o === picked ? "border-red-400 bg-red-500/20" : "border-white/10 opacity-50";
              return (
                <button key={o} disabled={picked !== null} onClick={() => answer(o)} className={`rounded-xl border p-4 text-start font-semibold ${state}`}>
                  <bdi>{t(o)}</bdi>
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <>
              <p role="status" className="text-center font-bold">{t(picked === q.a[0] ? ui.right : picked === "" ? ui.timeup : ui.wrong)}</p>
              <button className={primary} onClick={() => (index + 1 < deck.length ? show(deck, index + 1) : setScreen("end"))}>
                {t(index + 1 < deck.length ? ui.next : ui.finish)}
              </button>
            </>
          )}
          <button onClick={() => setScreen("home")} className="text-sm text-zinc-500">{t(ui.quit)}</button>
        </>
      )}

      {screen === "end" && (
        <section className={`${card} space-y-4 text-center`}>
          <h2 className="text-zinc-400">{t(ui.result)}</h2>
          <p className="text-6xl font-black text-purple-400">{score}</p>
          <p>{hits} / {deck.length} {t(ui.correct)}</p>
          <input value={name} onChange={e => setName(e.target.value)} maxLength={20} placeholder={t(ui.name)} aria-label={t(ui.name)}
            className="w-full rounded-xl border border-white/10 bg-black px-4 py-3" />
          <button onClick={save} disabled={saved} className={`${primary} disabled:opacity-50`}>{t(saved ? ui.saved : ui.save)}</button>
          <button onClick={start} className={`w-full ${chip(false)}`}>{t(ui.again)}</button>
          <button onClick={() => setScreen("home")} className={`w-full ${chip(false)}`}>{t(ui.home)}</button>
        </section>
      )}

      {screen === "board" && (
        <section className={`${card} space-y-3`}>
          <h2 className="text-xl font-bold">🏆 {t(ui.board)}</h2>
          {board.length === 0 && <p className="text-zinc-400">{t(ui.empty)}</p>}
          <ol className="space-y-2">
            {board.map((s, i) => (
              <li key={s.date} className="flex justify-between gap-3 rounded-lg bg-white/5 px-3 py-2">
                <span className="truncate">{i + 1}. <bdi>{s.name}</bdi> <small className="text-zinc-500">{t(LEVELS[s.level])}</small></span>
                <b className="text-purple-300">{s.score}</b>
              </li>
            ))}
          </ol>
          <p className="text-xs text-zinc-500">{t(ui.local)}</p>
          <button onClick={() => setScreen("home")} className={primary}>{t(ui.home)}</button>
        </section>
      )}

      <footer className="mt-auto pt-4 text-center text-xs text-zinc-600">{t(ui.disclaimer)}</footer>
    </main>
  );
}
