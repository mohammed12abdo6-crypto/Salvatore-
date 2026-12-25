"use client";
import { useEffect, useState } from "react";
import { categories, openQuestions, questions, type Cat, type Lang, type Q } from "@/lib/questions";
import { tr } from "@/lib/i18n";

const ALL = [...questions, ...openQuestions];
const VALUES = [200, 200, 400, 400, 600, 600];
const fits = (q: Q, value: number) => (value === 200 ? q.level === 0 : value === 400 ? q.level === 1 : q.level >= 2);
const random = <T,>(list: T[]): T | undefined => list[Math.floor(Math.random() * list.length)];

type Power = "double" | "bomb" | "change";
const POWERS: { id: Power; label: string; help: string }[] = [
  { id: "double", label: "✖️2 Double|✖️2 دبل", help: "Answer right and get double points.|إذا جاوبت صح تأخذ ضعف النقاط." },
  { id: "bomb", label: "💣 Bomb|💣 قنبلة", help: "Answer right and the other team loses the same points.|إذا جاوبت صح ينخصم من الخصم نفس النقاط." },
  { id: "change", label: "🔄 Change|🔄 غيّر السؤال", help: "Swap this question for another.|يبدل السؤال بسؤال ثاني." },
];

type Cell = { key: string; cat: Cat; value: number; q: Q; done: boolean };

const btn = "rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 font-semibold disabled:opacity-30";
const primary = "w-full rounded-xl bg-purple-600 px-5 py-3 font-bold disabled:opacity-40";

export default function Board({ lang }: { lang: Lang }) {
  const t = (s: string) => tr(s, lang);
  const [names, setNames] = useState(["", ""]);
  const [picked, setPicked] = useState<Cat[]>([]);
  const [cells, setCells] = useState<Cell[]>([]);
  const [scores, setScores] = useState([0, 0]);
  const [turn, setTurn] = useState(0);
  const [used, setUsed] = useState<Power[][]>([[], []]);
  const [active, setActive] = useState<Cell | null>(null);
  const [armed, setArmed] = useState<Power[]>([]);
  const [shown, setShown] = useState(false);
  const [left, setLeft] = useState(60);
  const [seen, setSeen] = useState<Q[]>([]);

  const teamName = (i: number) => names[i].trim() || t(i === 0 ? "Team 1|الفريق 1" : "Team 2|الفريق 2");

  useEffect(() => {
    if (!active || shown) return;
    const id = setInterval(() => setLeft(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [active, shown]);

  const start = () => {
    const taken: Q[] = [];
    const list = picked.flatMap(cat => VALUES.map((value, i) => {
      const q = random(ALL.filter(x => x.cat === cat && fits(x, value) && !taken.includes(x)))!;
      taken.push(q);
      return { key: `${cat}-${i}`, cat, value, q, done: false };
    }));
    setSeen(taken); setCells(list); setScores([0, 0]); setTurn(0); setUsed([[], []]);
  };

  const spare = (cell: Cell) => ALL.filter(x => x.cat === cell.cat && fits(x, cell.value) && !seen.includes(x));

  const open = (cell: Cell) => { setActive(cell); setArmed([]); setShown(false); setLeft(60); };

  const power = (p: Power) => {
    if (!active) return;
    if (p === "change") {
      const q = random(spare(active));
      if (!q) return;
      setSeen([...seen, q]); setActive({ ...active, q }); setLeft(60);
    } else setArmed([...armed, p]);
    setUsed(used.map((list, i) => (i === turn ? [...list, p] : list)));
  };

  const award = (winner: number | null) => {
    if (!active) return;
    const next = [...scores];
    const own = winner === turn;
    if (winner !== null) next[winner] += active.value * (own && armed.includes("double") ? 2 : 1);
    if (own && armed.includes("bomb")) next[1 - turn] -= active.value;
    setScores(next);
    setCells(cells.map(c => (c.key === active.key ? { ...c, done: true } : c)));
    setActive(null); setTurn(1 - turn);
  };

  const scoreBar = (
    <div className="grid grid-cols-2 gap-2">
      {[0, 1].map(i => (
        <div key={i} className={`rounded-xl border p-3 text-center ${turn === i ? "border-purple-400 bg-purple-600/30" : "border-white/10"}`}>
          <div className="truncate text-sm"><bdi>{teamName(i)}</bdi></div>
          <div className="text-2xl font-black">{scores[i]}</div>
        </div>
      ))}
    </div>
  );

  // 1. Setup
  if (!cells.length) return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        {[0, 1].map(i => (
          <input key={i} value={names[i]} maxLength={16} placeholder={teamName(i)} aria-label={teamName(i)}
            onChange={e => setNames(names.map((n, j) => (j === i ? e.target.value : n)))}
            className="min-w-0 rounded-xl border border-white/10 bg-black px-3 py-3" />
        ))}
      </div>
      <p className="font-bold">{t("Pick 6 categories|اختاروا 6 فئات")} ({picked.length}/6)</p>
      <div className="grid grid-cols-2 gap-3">
        {categories.map(c => {
          const on = picked.includes(c.id);
          return (
            <button key={c.id} aria-pressed={on} disabled={!on && picked.length === 6}
              onClick={() => setPicked(on ? picked.filter(x => x !== c.id) : [...picked, c.id])}
              className={`rounded-2xl border p-4 text-center disabled:opacity-30 ${on ? "border-purple-300 bg-purple-600/40" : "border-purple-500/20 bg-white/[0.03]"}`}>
              <span className="block text-4xl">{c.icon}</span>
              <span className="mt-2 block text-sm font-bold">{t(c.name)}</span>
            </button>
          );
        })}
      </div>
      <button onClick={start} disabled={picked.length !== 6} className={primary}>{t("Start|ابدأ")}</button>
    </div>
  );

  // 2. Question
  if (active) return (
    <div className="space-y-4">
      {scoreBar}
      <div className="flex justify-between text-sm text-zinc-400">
        <span>{t(categories.find(c => c.id === active.cat)!.name)} · {active.value}</span>
        <span className={left <= 10 ? "font-bold text-red-400" : ""}>⏱ {left}</span>
      </div>
      <h2 className="rounded-2xl border border-purple-500/30 p-5 text-center text-2xl font-bold">{t(active.q.q)}</h2>
      {!shown ? (
        <>
          <p className="text-center text-sm text-zinc-400"><bdi>{teamName(turn)}</bdi> · {t("Power-ups (once each)|المساعدات (كل وحدة مرة)")}</p>
          <div className="space-y-2">
            {POWERS.map(p => (
              <button key={p.id} onClick={() => power(p.id)}
                disabled={used[turn].includes(p.id) || (p.id === "change" && !spare(active).length)}
                className={`${btn} w-full text-start ${armed.includes(p.id) ? "!border-yellow-300 !opacity-100" : ""}`}>
                <span className="block">{t(p.label)}</span>
                <span className="block text-xs font-normal text-zinc-400">{t(p.help)}</span>
              </button>
            ))}
          </div>
          <button onClick={() => setShown(true)} className={primary}>{t("Show answer|اظهر الإجابة")}</button>
        </>
      ) : (
        <>
          <p className="rounded-xl bg-green-500/20 p-4 text-center text-xl font-bold"><bdi>{t(active.q.a[0])}</bdi></p>
          <p className="text-center text-sm text-zinc-400">{t("Who got it right?|مين جاوب صح؟")}</p>
          <div className="grid grid-cols-2 gap-2">
            {[0, 1].map(i => <button key={i} onClick={() => award(i)} className={`${btn} truncate`}>{teamName(i)}</button>)}
          </div>
          <button onClick={() => award(null)} className={`${btn} w-full`}>{t("No one|ولا أحد")}</button>
        </>
      )}
    </div>
  );

  // 3. Board
  const over = cells.every(c => c.done);
  return (
    <div className="space-y-4">
      {scoreBar}
      <p role="status" className="text-center font-bold">
        {over
          ? scores[0] === scores[1] ? t("It's a draw!|تعادل!") : <>🏆 <bdi>{teamName(scores[0] > scores[1] ? 0 : 1)}</bdi></>
          : <>{t("Turn:|الدور على:")} <bdi>{teamName(turn)}</bdi></>}
      </p>
      <div className="grid grid-cols-2 gap-3">
        {picked.map(id => {
          const c = categories.find(x => x.id === id)!;
          return (
            <section key={id} className="rounded-2xl border border-purple-500/20 p-2">
              <h3 className="mb-2 min-h-10 text-center text-sm font-bold">{c.icon} {t(c.name)}</h3>
              <div className="grid grid-cols-2 gap-1">
                {cells.filter(x => x.cat === id).map(cell => (
                  <button key={cell.key} disabled={cell.done} onClick={() => open(cell)}
                    className="rounded-lg bg-purple-600/40 py-2 font-bold disabled:bg-white/5 disabled:text-zinc-700">{cell.value}</button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      {over && <button onClick={() => { setCells([]); setPicked([]); }} className={primary}>{t("New game|لعبة جديدة")}</button>}
    </div>
  );
}
