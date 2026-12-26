"use client";
import { useEffect, useState } from "react";
import { categories, groups, openQuestions, questions, type Cat, type Lang, type Q } from "@/lib/questions";
import { tr } from "@/lib/i18n";

const ALL = [...questions, ...openQuestions];
const VALUES = [100, 100, 300, 300, 500, 500];
const fits = (q: Q, value: number) => (value === 500 ? !!q.tough : !q.tough && (value === 100 ? q.level === 0 : q.level > 0));
const random = <T,>(list: T[]): T | undefined => list[Math.floor(Math.random() * list.length)];
const shuffle = <T,>(list: T[]) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

const HELPERS = [
  { id: "double", icon: "✖️2", name: "Double|دبلها", help: "Double the points. Use before picking a question.|دبّل النقاط، قبل ما تختار السؤال." },
  { id: "block", icon: "🚫", name: "Block|حظر", help: "Other teams can't answer this question.|تمنع الفرق الثانية تجاوب." },
  { id: "two", icon: "💬", name: "Two answers|إجابتين", help: "Your team gets two tries.|لفريقك محاولتين." },
  { id: "call", icon: "📞", name: "Call a friend|اتصال بصديق", help: "One minute to call someone.|دقيقة تتصلون فيها على صديق." },
  { id: "choices", icon: "📋", name: "Choices|اختيارات", help: "Shows choices, one is right.|تطلع لك اختيارات وحدة منها صح." },
  { id: "change", icon: "🔄", name: "Change question|غيّر السؤال", help: "Same category and level.|سؤال ثاني بنفس الفئة والمستوى." },
  { id: "bomb", icon: "💣", name: "Bomb|القنبلة", help: "Throw the question at the next team. Wrong answer: they lose the points.|ترمي السؤال على الفريق اللي بعدك، ولو غلطوا تنخصم منهم النقاط." },
  { id: "hint", icon: "💡", name: "Hint|تلميح", help: "First letter and length.|أول حرف وطول الإجابة." },
] as const;
type Helper = (typeof HELPERS)[number]["id"];

const COLORS = ["bg-purple-700", "bg-fuchsia-800", "bg-indigo-700", "bg-violet-900"];
const DEFAULT_NAMES = ["Team 1|الفريق الأول", "Team 2|الفريق الثاني", "Team 3|الفريق الثالث", "Team 4|الفريق الرابع"];
const LEVEL_NAME: Record<number, string> = { 100: "Easy|سهل", 300: "Medium|متوسط", 500: "Hard|صعب" };

type Team = { name: string; helpers: Helper[]; used: Helper[]; score: number };
type Cell = { key: string; cat: Cat; value: number; q: Q; done: boolean };
const newTeam = (): Team => ({ name: "", helpers: [], used: [], score: 0 });

const card = "rounded-2xl border border-purple-500/20 bg-white/[0.03] p-3";
const btn = "rounded-xl border border-white/10 bg-white/[0.06] px-3 py-3 font-semibold disabled:opacity-30";
const primary = "w-full rounded-xl bg-purple-600 px-5 py-3 font-bold disabled:opacity-40";

export default function Board({ lang }: { lang: Lang }) {
  const t = (s: string) => tr(s, lang);
  const [step, setStep] = useState<"cats" | "teams" | "game">("cats");
  const [picked, setPicked] = useState<Cat[]>([]);
  const [search, setSearch] = useState("");
  const [teams, setTeams] = useState<Team[]>([newTeam(), newTeam()]);
  const [hide, setHide] = useState(true);
  const [timed, setTimed] = useState(true);
  const [seconds, setSeconds] = useState(60);
  const [cells, setCells] = useState<Cell[]>([]);
  const [seen, setSeen] = useState<Q[]>([]);
  const [turn, setTurn] = useState(0);
  const [active, setActive] = useState<Cell | null>(null);
  const [armed, setArmed] = useState<Helper[]>([]);
  const [choices, setChoices] = useState<string[]>([]);
  const [shown, setShown] = useState(false);
  const [left, setLeft] = useState(60);

  const teamName = (i: number) => teams[i].name.trim() || t(DEFAULT_NAMES[i]);
  const patchTeam = (i: number, patch: Partial<Team>) => setTeams(teams.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const ready = teams.every(x => x.helpers.length === 3);

  useEffect(() => {
    if (!active || shown) return;
    const id = setInterval(() => setLeft(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [active, shown]);
  useEffect(() => { window.scrollTo(0, 0); }, [step, active]);

  const start = () => {
    const taken: Q[] = [];
    const list = picked.flatMap(cat => {
      const column = VALUES.map((value, i) => {
        const q = random(ALL.filter(x => x.cat === cat && fits(x, value) && !taken.includes(x)))!;
        taken.push(q);
        return { key: `${cat}-${i}`, cat, value, q, done: false };
      });
      return hide ? shuffle(column) : column;
    });
    setSeen(taken); setCells(list); setTurn(0); setArmed([]); setActive(null);
    setTeams(teams.map(x => ({ ...x, used: [], score: 0 })));
    setStep("game");
  };

  const spare = (cell: Cell) => ALL.filter(x => x.cat === cell.cat && fits(x, cell.value) && !seen.includes(x));

  const open = (cell: Cell) => { setActive(cell); setChoices([]); setShown(false); setLeft(seconds); };

  const use = (h: Helper) => {
    if (h === "double") {
      setArmed([...armed, h]);
    } else {
      if (!active) return;
      if (h === "change") {
        const q = random(spare(active));
        if (!q) return;
        setSeen([...seen, q]); setActive({ ...active, q }); setLeft(seconds);
        setChoices([]); setArmed(armed.filter(x => x !== "hint" && x !== "choices"));
      } else {
        if (h === "choices") setChoices(shuffle(active.q.a));
        if (h === "call" || h === "bomb") setLeft(h === "call" ? 60 : seconds);
        setArmed(a => [...a, h]);
      }
    }
    patchTeam(turn, { used: [...teams[turn].used, h] });
  };

  const canUse = (h: Helper) => {
    if (teams[turn].used.includes(h)) return false;
    if (!active) return h === "double";
    if (shown || h === "double") return false;
    if (h === "change") return !armed.includes("bomb") && spare(active).length > 0;
    if (h === "bomb") return !armed.includes("block");
    if (h === "block") return !armed.includes("bomb");
    return true;
  };

  const target = (turn + 1) % teams.length;
  const bombed = armed.includes("bomb");

  const award = (winner: number | null) => {
    if (!active) return;
    const points = active.value * (armed.includes("double") ? 2 : 1);
    setTeams(teams.map((x, i) => {
      if (i === winner) return { ...x, score: x.score + (i === turn || bombed ? points : active.value) };
      if (bombed && i === target) return { ...x, score: x.score - points };
      return x;
    }));
    setCells(cells.map(c => (c.key === active.key ? { ...c, done: true } : c)));
    setActive(null); setArmed([]); setTurn((turn + 1) % teams.length);
  };

  const hint = () => {
    const answer = t(active!.q.a[0]);
    if (/^[\d.]+/.test(answer)) return `${t("A number, digits:|رقم، عدد خاناته:")} ${answer.replace(/\D/g, "").length}`;
    return `${t("Starts with|يبدأ بحرف")} «${answer[0]}» · ${t("letters:|عدد الحروف:")} ${answer.replace(/\s/g, "").length}`;
  };

  // 1. Categories
  if (step === "cats") return (
    <div className="space-y-4">
      <input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder={t("Search categories|ابحث عن فئة")}
        aria-label={t("Search categories|ابحث عن فئة")} className="w-full rounded-xl border border-white/10 bg-black px-4 py-3" />
      {groups.map(group => ({ ...group, items: group.items.filter(([id]) => categories.find(x => x.id === id)!.name.toLowerCase().includes(search.trim().toLowerCase())) }))
        .filter(group => group.items.length > 0).map(group => (
        <section key={group.name}>
          <h2 className="mb-3 border-b border-purple-500/40 pb-2 text-xl font-black">
            {t(group.name)} <span className="text-sm font-normal text-zinc-400">{group.items.length} {t("categories|فئات")}</span>
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {group.items.map(([id, about]) => {
              const c = categories.find(x => x.id === id)!;
              const on = picked.includes(id);
              return (
                <button key={id} aria-pressed={on} disabled={!on && picked.length === 6}
                  onClick={() => setPicked(on ? picked.filter(x => x !== id) : [...picked, id])}
                  className={`flex flex-col overflow-hidden rounded-2xl border-2 text-start disabled:opacity-30 ${on ? "border-purple-300 bg-purple-600/40" : "border-purple-500/20 bg-white/[0.03]"}`}>
                  <span className="relative flex h-24 w-full items-center justify-center bg-gradient-to-br from-purple-600 via-purple-900 to-black text-5xl">
                    {c.icon}
                    {on && <span className="absolute end-2 top-2 rounded-full bg-white px-2 text-sm font-black text-purple-700">✓</span>}
                  </span>
                  <span className="px-3 pt-2 text-sm font-bold">{t(c.name)}</span>
                  <span className="px-3 pb-3 text-xs text-zinc-400">{t(about)}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <div className="sticky bottom-0 -mx-4 space-y-2 border-t border-purple-500/30 bg-[#08050d] px-4 py-3">
        <p className="text-sm">
          {picked.length === 6 ? t("Ready! Tap Next.|جاهزين! اضغط التالي.") : `${t("Pick 6 categories. Left:|اختاروا 6 فئات. باقي:")} ${6 - picked.length}`}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => setPicked(shuffle(categories.map(c => c.id)).slice(0, 6))} className={btn}>🎲 {t("Surprise me|اختار عني")}</button>
          <button onClick={() => setStep("teams")} disabled={picked.length !== 6} className={primary}>{t("Next|التالي")}</button>
        </div>
      </div>
    </div>
  );

  // 2. Teams and settings
  if (step === "teams") return (
    <div className="space-y-4">
      <h2 className="text-center text-2xl font-black">{t("Teams|أسماء الفرق")}</h2>
      {teams.map((team, i) => (
        <section key={i} className={`${card} space-y-2`}>
          <h3 className={`rounded-xl p-2 text-center font-bold ${COLORS[i]}`}>{t(DEFAULT_NAMES[i])}</h3>
          <input value={team.name} maxLength={16} placeholder={t("Team name|اسم الفريق")} aria-label={t(DEFAULT_NAMES[i])}
            onChange={e => patchTeam(i, { name: e.target.value })} className="w-full rounded-xl border border-white/10 bg-black px-3 py-3" />
          <p className="text-sm text-zinc-400">{t("Pick 3 helpers|اختاروا 3 وسائل مساعدة")} ({team.helpers.length}/3)</p>
          <div className="grid grid-cols-2 gap-2">
            {HELPERS.map(h => {
              const on = team.helpers.includes(h.id);
              return (
                <button key={h.id} aria-pressed={on} disabled={!on && team.helpers.length === 3}
                  onClick={() => patchTeam(i, { helpers: on ? team.helpers.filter(x => x !== h.id) : [...team.helpers, h.id] })}
                  className={`rounded-xl border p-2 text-start disabled:opacity-30 ${on ? `border-white/50 ${COLORS[i]}` : "border-white/10 bg-white/[0.04]"}`}>
                  <span className="block text-sm font-bold">{h.icon} {t(h.name)}</span>
                  <span className="block text-xs text-zinc-300">{t(h.help)}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <div className="grid grid-cols-2 gap-2">
        <button disabled={teams.length === 4} onClick={() => setTeams([...teams, newTeam()])} className={btn}>+ {t("Add team|أضف فريق")}</button>
        <button disabled={teams.length === 2} onClick={() => setTeams(teams.slice(0, -1))} className={btn}>− {t("Remove team|احذف فريق")}</button>
      </div>
      <section className={`${card} space-y-3`}>
        <h3 className="font-bold">{t("Game settings|إعدادات اللعبة")}</h3>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={hide} onChange={e => setHide(e.target.checked)} className="size-5 accent-purple-500" />
          {t("Hide difficulty before picking|أخفِ صعوبة السؤال قبل الاختيار")}
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={timed} onChange={e => setTimed(e.target.checked)} className="size-5 accent-purple-500" />
          {t("Question timer|مؤقت للأسئلة")}
        </label>
        {timed && (
          <div className="flex items-center justify-center gap-4">
            <button aria-label="−15" onClick={() => setSeconds(Math.max(15, seconds - 15))} className={btn}>−</button>
            <b className="w-16 text-center text-xl">{seconds}</b>
            <button aria-label="+15" onClick={() => setSeconds(Math.min(180, seconds + 15))} className={btn}>+</button>
          </div>
        )}
      </section>
      <button onClick={start} disabled={!ready} className={primary}>{t("Start the challenge|ابدأ التحدي")}</button>
      <button onClick={() => setStep("cats")} className={`${btn} w-full`}>{t("Back|رجوع")}</button>
    </div>
  );

  // 3. Game
  const over = cells.every(c => c.done);
  const best = Math.max(...teams.map(x => x.score));
  const teamCards = (
    <div className="grid grid-cols-2 gap-2">
      {teams.map((team, i) => (
        <div key={i} className={`rounded-xl border-2 p-2 text-center ${COLORS[i]} ${turn === i ? "border-yellow-300" : "border-transparent opacity-70"}`}>
          <div className="truncate text-sm font-bold">{turn === i ? "▶ " : ""}<bdi>{teamName(i)}</bdi></div>
          <div className="flex items-center justify-between">
            <button aria-label={`${teamName(i)} −100`} onClick={() => patchTeam(i, { score: team.score - 100 })} className="rounded-lg bg-black/30 px-3">−</button>
            <b dir="ltr" className="text-2xl">{team.score}</b>
            <button aria-label={`${teamName(i)} +100`} onClick={() => patchTeam(i, { score: team.score + 100 })} className="rounded-lg bg-black/30 px-3">+</button>
          </div>
          <div className="mt-1 flex justify-center gap-1">
            {team.helpers.map(id => {
              const h = HELPERS.find(x => x.id === id)!;
              return (
                <button key={id} aria-label={t(h.name)} title={t(h.name)} disabled={turn !== i || !canUse(id)} onClick={() => use(id)}
                  className={`flex-1 rounded-lg py-1 text-sm disabled:opacity-30 ${armed.includes(id) && turn === i ? "bg-yellow-400/60" : "bg-black/30"}`}>{h.icon}</button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  if (active) return (
    <div className="space-y-4">
      {teamCards}
      {timed && <p className={`text-center text-2xl font-black ${left <= 10 ? "text-red-400" : ""}`}>⏱ {left}</p>}
      <div className={`${card} space-y-4 text-center`}>
        <div className="flex justify-between text-sm">
          <b>{t(categories.find(c => c.id === active.cat)!.name)}</b>
          <span className="rounded-lg bg-purple-600/50 px-2">{t(LEVEL_NAME[active.value])} · {active.value}{armed.includes("double") ? " ×2" : ""}</span>
        </div>
        <h2 className="py-4 text-2xl font-bold">{t(active.q.q)}</h2>
        {bombed && <p className="font-bold text-yellow-300">💣 <bdi>{teamName(target)}</bdi> {t("must answer!|لازم يجاوب!")}</p>}
        {armed.includes("block") && <p className="text-yellow-300">🚫 {t("Other teams can't answer.|الفرق الثانية محظورة.")}</p>}
        {armed.includes("two") && <p className="text-yellow-300">💬 {t("Two tries.|محاولتين.")}</p>}
        {armed.includes("call") && <p className="text-yellow-300">📞 {t("Call now!|اتصلوا الآن!")}</p>}
        {armed.includes("hint") && <p className="text-yellow-300">💡 {hint()}</p>}
        {choices.length > 0 && <ul className="grid gap-2">{choices.map(c => <li key={c} className="rounded-lg bg-white/10 p-2"><bdi>{t(c)}</bdi></li>)}</ul>}
      </div>
      {!shown ? (
        <button onClick={() => setShown(true)} className={primary}>{t("Reveal answer|كشف الإجابة")}</button>
      ) : (
        <div className="space-y-2 text-center">
          <p className="rounded-xl border border-green-400 bg-green-500/20 p-4 text-2xl font-black"><bdi>{t(active.q.a[0])}</bdi></p>
          <p className="font-bold">{t("Who got it right?|مين جاوب صح؟")}</p>
          {teams.map((_, i) => ((bombed && i !== target) || (armed.includes("block") && i !== turn) ? null : (
            <button key={i} onClick={() => award(i)} className={`w-full rounded-xl p-3 font-bold ${COLORS[i]}`}>✓ <bdi>{teamName(i)}</bdi></button>
          )))}
          <button onClick={() => award(null)} className={`${btn} w-full`}>✕ {t("No one|ولا أحد")}</button>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      {teamCards}
      {over && (
        <p role="status" className="text-center text-xl font-black">
          🏆 {teams.filter(x => x.score === best).length > 1 ? t("It's a draw!|تعادل!") : <bdi>{teamName(teams.findIndex(x => x.score === best))}</bdi>}
        </p>
      )}
      <div className="grid grid-cols-6 gap-1">
        {picked.map(id => {
          const c = categories.find(x => x.id === id)!;
          return (
            <div key={id} className="flex min-w-0 flex-col gap-1">
              <div className="flex h-20 flex-col items-center justify-center rounded-lg border border-purple-500/40 text-center">
                <span className="text-xl">{c.icon}</span>
                <span className="line-clamp-3 text-[10px] leading-tight font-bold">{t(c.name)}</span>
              </div>
              {cells.filter(x => x.cat === id).map(cell => (
                <button key={cell.key} disabled={cell.done} onClick={() => open(cell)}
                  className="h-14 rounded-lg border border-purple-400/40 bg-gradient-to-b from-purple-700 to-purple-950 text-sm font-black disabled:border-white/5 disabled:bg-none disabled:text-zinc-700">
                  {cell.done ? "✕" : hide ? (lang === "ar" ? "؟" : "?") : cell.value}
                </button>
              ))}
            </div>
          );
        })}
      </div>
      {over && <button onClick={() => { setPicked([]); setStep("cats"); }} className={primary}>{t("New game|لعبة جديدة")}</button>}
    </div>
  );
}
