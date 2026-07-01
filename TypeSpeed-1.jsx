import { useState, useEffect, useRef } from "react";

// ─── Quotes ───────────────────────────────────────────────────────────────────
const QUOTES = {
  easy: [
    "The cat sat on the warm mat by the window and watched the birds fly past in the clear blue sky all morning long while the rest of the house was still fast asleep.",
    "I love to read good books every single day because they help me learn so many new things and explore amazing new worlds that I could never visit on my own without them.",
    "She walked slowly to the store to buy some fresh bread, cold milk, and a dozen eggs for the big family breakfast that she was planning to cook on Sunday morning for everyone.",
    "The happy dog runs very fast in the big green park every afternoon and always comes back home feeling very tired but completely satisfied after a long and fun day of play.",
    "He plays the piano beautifully every single morning and his warm music fills the whole house with a peaceful and calm feeling that makes everyone in the family stop and smile together.",
    "The small bird sang a very sweet and gentle song in the tall old tree near our house and we all stopped what we were doing just to listen to it quietly.",
    "We went to the beautiful sandy beach on a warm and sunny summer day and built a very big sandcastle right before the tide came rushing in and washed it all away.",
    "The red car drives carefully and slowly down the long winding road that passes through the deep forest where very tall and ancient trees line both sides of the narrow path ahead.",
    "I drink a large hot cup of fresh coffee each morning while sitting by the window and reading the daily news and planning out all the many things I want to do today.",
    "The sky turns a brilliant orange and deep pink every single evening when the sun slowly goes down and the whole world outside looks truly peaceful and absolutely beautiful at that quiet moment.",
  ],
  medium: [
    "Programming is really not about what you already know but is always about what you are truly willing to figure out entirely by yourself when things start to get really hard and confusing.",
    "The best error message in any software program is always the one that never shows up in the first place because the code was written with such great care and deep attention to detail.",
    "Code is a lot like humor in many ways, and when you have to sit down and carefully explain it to another person, it is probably just not very good code at all.",
    "Make it work properly first, then take the time to make it right, and only after all of that should you try to make it fast enough to keep all of your users truly happy.",
    "Technology is truly at its very best when it brings people closer together and helps them build and create amazing things that they simply could not have done entirely on their own before.",
    "In the very middle of every great difficulty that you face in life lies an incredible opportunity to grow stronger and learn something truly valuable and new about yourself and the world around you.",
    "The only real way to do truly great and meaningful work in your life is to deeply love what you do every single day and give it absolutely everything that you have inside.",
    "Success is never truly final and failure is never truly fatal in life. It is the courage and determination to keep going no matter what that truly counts and makes all the real difference.",
    "The very long journey of a thousand miles has always and will always begin with just one single small step taken confidently and deliberately in the right direction with full belief in yourself.",
    "Simplicity is the true and timeless soul of great efficiency and will always remain the greatest and most reliable mark of a true master who deeply knows their chosen craft inside and out.",
  ],
  hard: [
    "Any fool can easily write code that a computer can understand just fine without any difficulty. But truly good programmers always write code that other human beings can also read and clearly understand.",
    "The computer was originally born and designed to solve complex problems that did not exist anywhere in the world before it arrived on the scene, which is quite an ironic truth when you really think about it carefully.",
    "First you must completely and very clearly solve the entire problem in your own mind before anything else. Then write the code carefully and methodically. Always make sure you fully understand it before you even begin.",
    "A truly good and experienced programmer always looks both ways before crossing a one-way street because wrong assumptions are always the root cause of almost every single serious and extremely hard-to-find bug in any program.",
    "Measuring software development progress by simply counting the total number of lines of code written is exactly like trying to measure the entire progress of building a large commercial aircraft solely by its total finished weight.",
    "The real and true function of great well-written software is always to take something that is incredibly complex and make it appear completely and effortlessly simple to every single person who uses it on a daily basis.",
    "Walking on water and developing fully finished software from a written specification are both completely easy things to do, but only if both of them happen to be completely and totally frozen solid at the exact same time.",
    "There are really only two kinds of programming languages in the entire world: those that people complain about loudly and endlessly every single day, and those that absolutely nobody ever uses or even talks about anymore at all.",
    "Debugging your own code is always at least twice as hard as writing it was in the first place, so you should never write it too cleverly or you will never ever be able to fix it later.",
    "The most important single property of any software program in the entire world is whether it truly and completely accomplishes the real and genuine intention of the actual person who is sitting down and using it right now.",
  ],
};

// ─── Medal System ─────────────────────────────────────────────────────────────
const MEDALS = [
  { id: "red_ruby",    emoji: "🔴", name: "THE SPARK",     title: "Red Ruby",      tagline: "Every legend starts somewhere.",          minWpm: 0,   color: "#EF4444", grad: "from-red-400 to-red-600" },
  { id: "blue_ruby",  emoji: "💙", name: "THE GRINDER",   title: "Blue Ruby",     tagline: "You show up. That already matters.",       minWpm: 20,  color: "#3B82F6", grad: "from-blue-400 to-blue-600" },
  { id: "silver",     emoji: "🥈", name: "THE SWIFT",     title: "Silver",        tagline: "Speed is becoming your best friend.",      minWpm: 35,  color: "#94A3B8", grad: "from-slate-300 to-slate-500" },
  { id: "platinum",   emoji: "🪙", name: "THE PRECISE",   title: "Platinum",      tagline: "Accuracy meets velocity. Beautiful.",      minWpm: 50,  color: "#06B6D4", grad: "from-cyan-400 to-cyan-600" },
  { id: "diamond",    emoji: "💎", name: "THE ELITE",     title: "Diamond",       tagline: "You operate at a different level.",        minWpm: 65,  color: "#818CF8", grad: "from-indigo-400 to-violet-600" },
  { id: "gold",       emoji: "🥇", name: "THE CHAMPION",  title: "Gold",          tagline: "Few athletes reach where you stand.",     minWpm: 80,  color: "#F59E0B", grad: "from-yellow-400 to-amber-500" },
  { id: "trophy",     emoji: "🏆", name: "THE LEGEND",    title: "Golden Trophy", tagline: "This is your kingdom. Own it.",            minWpm: 100, color: "#EAB308", grad: "from-yellow-300 to-yellow-500" },
];

const DIFFICULTY = [
  { id: "easy",   emoji: "🌱", label: "Easy",   desc: "Short & simple sentences",      border: "border-emerald-200", bg: "bg-emerald-50", tc: "text-emerald-700" },
  { id: "medium", emoji: "⚡", label: "Medium", desc: "Quotes & programming wisdom",   border: "border-blue-200",    bg: "bg-blue-50",    tc: "text-blue-700" },
  { id: "hard",   emoji: "🔥", label: "Hard",   desc: "Long & technical sentences",    border: "border-red-200",     bg: "bg-red-50",     tc: "text-red-700" },
];

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Sora:wght@400;500;600;700;800;900&display=swap');
*{font-family:'Sora',sans-serif;-webkit-tap-highlight-color:transparent;}
.mono{font-family:'DM Mono',monospace;}
@keyframes pop{0%{transform:scale(0.7);opacity:0}70%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}
.pop{animation:pop 0.45s cubic-bezier(0.34,1.56,0.64,1) forwards;}
@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
.fu{animation:fadeUp 0.3s ease forwards;}
@keyframes shine{0%,100%{opacity:1}50%{opacity:0.6}}
.shine{animation:shine 1.4s ease-in-out infinite;}`;

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getMedal = (wpm) => [...MEDALS].reverse().find((m) => wpm >= m.minWpm) || MEDALS[0];
const getRandQuote = (diff, customs) => {
  const pool = [...QUOTES[diff], ...customs];
  return pool[Math.floor(Math.random() * pool.length)];
};
const calcWpm = (str, t0) => {
  if (!t0 || !str.trim()) return 0;
  const mins = (Date.now() - t0) / 60000;
  return mins > 0 ? Math.round(str.trim().split(/\s+/).filter(Boolean).length / mins) : 0;
};
const calcAcc = (typed, quote) => {
  if (!typed.length) return 100;
  let ok = 0;
  for (let i = 0; i < typed.length; i++) if (typed[i] === quote[i]) ok++;
  return Math.round((ok / typed.length) * 100);
};

// ─── Sub-components ───────────────────────────────────────────────────────────
function RoundPips({ current }) {
  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3].map((r) => (
        <div key={r} className={`rounded-full transition-all duration-300 ${
          r < current  ? "w-5 h-2 bg-blue-500" :
          r === current? "w-5 h-2 bg-[#1A1A18]" :
                         "w-2 h-2 bg-[#D4D1CA]"
        }`} />
      ))}
    </div>
  );
}

function StatBox({ value, label, color = "text-[#1A1A18]", bg = "" }) {
  return (
    <div className={`text-center rounded-xl p-3 ${bg}`}>
      <div className={`text-2xl font-bold mono leading-none ${color}`}>{value}</div>
      <div className="text-[9px] uppercase tracking-widest text-gray-400 mt-1">{label}</div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function TypeSpeed() {
  const [screen, setScreen]             = useState("menu");
  const [difficulty, setDifficulty]     = useState(null);
  const [customQuotes, setCustomQuotes] = useState([]);
  const [newQuoteText, setNewQuoteText] = useState("");
  const [round, setRound]               = useState(1);
  const [roundResults, setRoundResults] = useState([]);
  const [medalHistory, setMedalHistory] = useState([]);
  const [lastMedal, setLastMedal]       = useState(null);

  // Typing state
  const [quote, setQuote]   = useState("");
  const [typed, setTyped]   = useState("");
  const [tStatus, setTStatus] = useState("idle"); // idle | typing | done
  const [liveWpm, setLiveWpm] = useState(0);
  const [liveAcc, setLiveAcc] = useState(100);
  const [elapsed, setElapsed] = useState(0);

  const inputRef    = useRef(null);
  const t0Ref       = useRef(null);
  const typedRef    = useRef("");
  const timerRef    = useRef(null);

  // Load medal history
  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get("ts_medals");
        if (r) setMedalHistory(JSON.parse(r.value));
      } catch {}
    })();
  }, []);

  const saveAndRank = async (medal, avgWpm, avgAcc, diff) => {
    const entry = {
      id: Date.now(), medal: medal.id, emoji: medal.emoji,
      name: medal.name, title: medal.title, avgWpm, avgAcc,
      difficulty: diff, date: new Date().toLocaleDateString(),
    };
    const updated = [entry, ...medalHistory].slice(0, 30);
    setMedalHistory(updated);
    try { await window.storage.set("ts_medals", JSON.stringify(updated)); } catch {}
    try {
      const lb = await window.storage.get("ts_leaderboard", true);
      const board = lb ? JSON.parse(lb.value) : [];
      const myEntry = { id: entry.id, wpm: avgWpm };
      const updatedBoard = [...board, myEntry].slice(-1000);
      await window.storage.set("ts_leaderboard", JSON.stringify(updatedBoard), true);
      const sorted = [...updatedBoard].sort((a, b) => b.wpm - a.wpm);
      const pos = sorted.findIndex((e) => e.id === myEntry.id) + 1;
      return { rank: pos, total: updatedBoard.length };
    } catch {
      return { rank: null, total: null };
    }
  };

  const beginRound = (diff, rnd, customs) => {
    clearInterval(timerRef.current);
    const q = getRandQuote(diff, customs ?? customQuotes);
    setQuote(q);
    setTyped(""); typedRef.current = "";
    t0Ref.current = null;
    setTStatus("idle");
    setLiveWpm(0); setLiveAcc(100); setElapsed(0);
    setRound(rnd);
    setScreen("typing");
    setTimeout(() => inputRef.current?.focus(), 400);
  };

  const handleType = (e) => {
    const val = e.target.value;
    if (tStatus === "done") return;

    if (tStatus === "idle" && val.length > 0) {
      t0Ref.current = Date.now();
      setTStatus("typing");
      timerRef.current = setInterval(() => {
        setElapsed(Math.round((Date.now() - t0Ref.current) / 1000));
        setLiveWpm(calcWpm(typedRef.current, t0Ref.current));
      }, 800);
    }

    typedRef.current = val;
    setTyped(val);
    setLiveAcc(calcAcc(val, quote));

    if (val === quote) {
      clearInterval(timerRef.current);
      const finalWpm = calcWpm(val, t0Ref.current);
      const finalAcc = calcAcc(val, quote);
      const time = ((Date.now() - t0Ref.current) / 1000).toFixed(1);
      const result = { wpm: finalWpm, accuracy: finalAcc, time };
      const newResults = [...roundResults, result];
      setRoundResults(newResults);
      setTStatus("done");

      if (round < 3) {
        setTimeout(() => setScreen("between"), 600);
      } else {
        const avgWpm = Math.round(newResults.reduce((s, r) => s + r.wpm, 0) / 3);
        const avgAcc = Math.round(newResults.reduce((s, r) => s + r.accuracy, 0) / 3);
        const medal = getMedal(avgWpm);
        setLastMedal({ medal, avgWpm, avgAcc, results: newResults, rank: null, total: null });
        saveAndRank(medal, avgWpm, avgAcc, difficulty).then(({ rank, total }) => {
          setLastMedal((prev) => prev ? { ...prev, rank, total } : prev);
        });
        setTimeout(() => setScreen("result"), 600);
      }
    }
  };

  const renderQuote = () =>
    quote.split("").map((ch, i) => {
      let cls = "text-[#C5C2BA]";
      if (i < typed.length)      cls = typed[i] === ch ? "text-[#1A1A18]" : "bg-red-100 text-red-500";
      else if (i === typed.length) cls = "border-b-2 border-blue-500 text-[#C5C2BA] shine";
      return <span key={i} className={`mono ${cls}`}>{ch}</span>;
    });

  const progress = quote.length > 0 ? Math.min((typed.length / quote.length) * 100, 100) : 0;

  // ── MENU ──────────────────────────────────────────────────────────────────
  if (screen === "menu") return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col px-5 pt-10 pb-8">
      <style>{FONTS}</style>

      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-2xl font-black text-[#1A1A18] leading-none">
            Type<span className="text-blue-500">Speed</span>
          </h1>
          <p className="text-[11px] text-[#9B9890] mt-0.5 tracking-wide">Just you and the keyboard</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setScreen("custom")}
            className="w-10 h-10 bg-white border border-[#E8E5DE] rounded-xl flex items-center justify-center text-[#6B6966] active:scale-90 transition-transform">
            <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
              <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <button onClick={() => setScreen("history")}
            className="w-10 h-10 bg-white border border-[#E8E5DE] rounded-xl flex items-center justify-center text-[#6B6966] active:scale-90 transition-transform">
            <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
              <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M8 5v3.5l2 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Difficulty */}
      <h2 className="text-lg font-bold text-[#1A1A18] mb-1">Choose Difficulty</h2>
      <p className="text-sm text-[#9B9890] mb-6">3 rounds · earn your medal 🏅</p>

      <div className="flex flex-col gap-3 mb-8">
        {DIFFICULTY.map((d) => (
          <button key={d.id}
            onClick={() => {
              setDifficulty(d.id);
              setRoundResults([]);
              beginRound(d.id, 1, customQuotes);
            }}
            className={`flex items-center gap-4 p-5 rounded-2xl border-2 text-left active:scale-95 transition-transform ${d.border} ${d.bg}`}>
            <span className="text-3xl">{d.emoji}</span>
            <div className="flex-1">
              <div className={`font-bold text-base ${d.tc}`}>{d.label}</div>
              <div className="text-[#6B6966] text-sm mt-0.5">{d.desc}</div>
            </div>
            <svg width="18" height="18" fill="none" viewBox="0 0 18 18" className="text-[#C0BDB6]">
              <path d="M6 3l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        ))}
      </div>

      {customQuotes.length > 0 && (
        <p className="text-center text-xs text-[#9B9890]">
          ✏️ {customQuotes.length} custom quote{customQuotes.length > 1 ? "s" : ""} added to all levels
        </p>
      )}
    </div>
  );

  // ── TYPING ────────────────────────────────────────────────────────────────
  if (screen === "typing") return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col px-5 pt-8 pb-6">
      <style>{FONTS}</style>

      {/* Top bar */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => { clearInterval(timerRef.current); setRoundResults([]); setScreen("menu"); }}
          className="w-9 h-9 flex items-center justify-center text-[#6B6966] active:scale-90">
          <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
            <path d="M13 4l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <RoundPips current={round} />
        <span className="text-[11px] text-[#9B9890] font-semibold uppercase tracking-wider">{difficulty}</span>
      </div>

      {/* Live stats */}
      <div className="flex justify-around mb-5">
        <div className="text-center">
          <div className="text-[28px] font-bold mono text-[#1A1A18] leading-none">{liveWpm}</div>
          <div className="text-[9px] text-[#9B9890] uppercase tracking-widest mt-1">WPM</div>
        </div>
        <div className="text-center">
          <div className={`text-[28px] font-bold mono leading-none ${liveAcc < 90 ? "text-red-500" : "text-[#1A1A18]"}`}>{liveAcc}%</div>
          <div className="text-[9px] text-[#9B9890] uppercase tracking-widest mt-1">Accuracy</div>
        </div>
        <div className="text-center">
          <div className="text-[28px] font-bold mono text-[#1A1A18] leading-none">{elapsed}s</div>
          <div className="text-[9px] text-[#9B9890] uppercase tracking-widest mt-1">Time</div>
        </div>
      </div>

      {/* Progress */}
      <div className="h-[3px] bg-[#E8E5DE] rounded-full mb-5 overflow-hidden">
        <div className="h-full bg-blue-500 rounded-full transition-all duration-200" style={{ width: `${progress}%` }} />
      </div>

      {/* Quote display */}
      <div className="text-[22px] leading-[2.1] p-5 bg-white rounded-2xl border border-[#E8E5DE] mb-4 min-h-[110px]"
        onClick={() => inputRef.current?.focus()}>
        {renderQuote()}
      </div>

      {/* Input */}
      <textarea
        ref={inputRef}
        value={typed}
        onChange={handleType}
        placeholder={tStatus === "done" ? "✅ Done!" : "Tap here and start typing..."}
        rows={2}
        disabled={tStatus === "done"}
        className="w-full p-4 bg-white border-2 border-[#E8E5DE] focus:border-blue-400 rounded-2xl text-[16px] text-[#1A1A18] resize-none outline-none mono transition-colors disabled:opacity-60"
        autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck="false"
      />

      <p className="text-center text-[11px] text-[#C0BDB6] mt-3">
        {tStatus === "done" ? "⏳ Moving to next round..." : `Round ${round} of 3 · ${Math.max(0, quote.length - typed.length)} chars left`}
      </p>
    </div>
  );

  // ── BETWEEN ROUNDS ────────────────────────────────────────────────────────
  if (screen === "between") {
    const last = roundResults[roundResults.length - 1];
    return (
      <div className="relative min-h-screen bg-[#F7F5F0] flex flex-col px-5 justify-center pb-10">
        <style>{FONTS}</style>
        <div className="absolute top-8 left-5">
          <button onClick={() => { clearInterval(timerRef.current); setRoundResults([]); setScreen("menu"); }}
            className="w-9 h-9 flex items-center justify-center text-[#6B6966] active:scale-90">
            <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
              <path d="M13 4l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

      <div className="text-center mb-8 fu">
          <RoundPips current={round} />
          <div className="mt-4">
            <p className="text-[11px] text-[#9B9890] uppercase tracking-widest">Round {round} Done</p>
            <h2 className="text-2xl font-black text-[#1A1A18] mt-1">
              {last?.wpm >= 60 ? "🔥 Blazing!" : last?.wpm >= 40 ? "⚡ Nice!" : "💪 Keep Going!"}
            </h2>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8E5DE] p-5 mb-6 fu">
          <div className="grid grid-cols-3 gap-3">
            <StatBox value={last?.wpm}          label="WPM"      color="text-blue-500"    bg="bg-blue-50" />
            <StatBox value={`${last?.accuracy}%`} label="Accuracy" color="text-emerald-500" bg="bg-emerald-50" />
            <StatBox value={`${last?.time}s`}   label="Time"     color="text-amber-500"   bg="bg-amber-50" />
          </div>
        </div>

        <button
          onClick={() => beginRound(difficulty, round + 1, customQuotes)}
          className="w-full py-4 bg-blue-500 text-white rounded-2xl font-bold text-base active:scale-95 transition-transform fu">
          Round {round + 1} →
        </button>
      </div>
    );
  }

  // ── FINAL RESULT ──────────────────────────────────────────────────────────
  if (screen === "result" && lastMedal) {
    const { medal, avgWpm, avgAcc, results, rank, total } = lastMedal;
    const percentile = rank && total ? Math.ceil((rank / total) * 100) : null;
    return (
      <div className="min-h-screen bg-[#F7F5F0] flex flex-col px-5 pt-10 pb-8 overflow-y-auto">
        <style>{FONTS}</style>

        {/* Medal hero */}
        <div className="text-center mb-7 pop">
          <div className="text-[72px] leading-none mb-3">{medal.emoji}</div>
          <div className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-2"
            style={{ background: `${medal.color}22`, color: medal.color }}>
            {medal.title}
          </div>
          <h1 className="text-3xl font-black text-[#1A1A18] tracking-tight">{medal.name}</h1>
          <p className="text-[#9B9890] text-sm mt-2 italic">"{medal.tagline}"</p>
        </div>

        {/* Global Rank card */}
        <div className="bg-[#1A1A18] rounded-2xl p-5 mb-3 fu text-center">
          <p className="text-[10px] text-[#6B6966] uppercase tracking-widest mb-3">🌍 Global Rank</p>
          {rank ? (
            <div className="flex items-center justify-around">
              <div>
                <div className="text-3xl font-black text-white mono">#{rank}</div>
                <div className="text-[10px] text-[#6B6966] uppercase tracking-widest mt-1">Position</div>
              </div>
              <div className="w-px h-10 bg-[#333]" />
              <div>
                <div className="text-3xl font-black text-white mono">{total}</div>
                <div className="text-[10px] text-[#6B6966] uppercase tracking-widest mt-1">Players</div>
              </div>
              <div className="w-px h-10 bg-[#333]" />
              <div>
                <div className="text-3xl font-black mono" style={{ color: percentile <= 10 ? "#F59E0B" : percentile <= 30 ? "#818CF8" : "#94A3B8" }}>
                  Top {percentile}%
                </div>
                <div className="text-[10px] text-[#6B6966] uppercase tracking-widest mt-1">Percentile</div>
              </div>
            </div>
          ) : (
            <div className="text-[#6B6966] text-sm py-2">Calculating rank...</div>
          )}
        </div>
        <div className="bg-white rounded-2xl border border-[#E8E5DE] p-5 mb-3 fu">
          <p className="text-[10px] text-[#9B9890] uppercase tracking-widest mb-3">3-Round Average</p>
          <div className="grid grid-cols-2 gap-3">
            <StatBox value={avgWpm}      label="Avg WPM"      color="text-blue-500"    bg="bg-blue-50" />
            <StatBox value={`${avgAcc}%`} label="Avg Accuracy" color="text-emerald-500" bg="bg-emerald-50" />
          </div>
        </div>

        {/* Round breakdown */}
        <div className="bg-white rounded-2xl border border-[#E8E5DE] p-5 mb-5 fu">
          <p className="text-[10px] text-[#9B9890] uppercase tracking-widest mb-3">Round Breakdown</p>
          {results.map((r, i) => (
            <div key={i} className={`flex items-center justify-between py-3 ${i < 2 ? "border-b border-[#F0EDE6]" : ""}`}>
              <span className="text-sm text-[#6B6966]">Round {i + 1}</span>
              <div className="flex gap-5">
                <span className="text-sm font-bold text-[#1A1A18] mono">{r.wpm} <span className="font-normal text-[#9B9890]">WPM</span></span>
                <span className="text-sm mono text-[#9B9890]">{r.accuracy}%</span>
                <span className="text-sm mono text-[#9B9890]">{r.time}s</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mb-3">
          <button
            onClick={() => { setRoundResults([]); beginRound(difficulty, 1, customQuotes); }}
            className="flex-1 py-4 bg-[#1A1A18] text-white rounded-2xl font-bold text-sm active:scale-95 transition-transform">
            Play Again
          </button>
          <button onClick={() => setScreen("menu")}
            className="px-5 py-4 bg-[#ECEAE4] text-[#6B6966] rounded-2xl font-medium text-sm active:scale-95 transition-transform">
            Menu
          </button>
        </div>

        <button onClick={() => setScreen("history")}
          className="text-center text-sm text-[#9B9890] py-2 active:text-[#1A1A18] transition-colors">
          View All Medals →
        </button>
      </div>
    );
  }

  // ── CUSTOM QUOTES ─────────────────────────────────────────────────────────
  if (screen === "custom") return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col px-5 pt-8 pb-8">
      <style>{FONTS}</style>
      <div className="flex items-center gap-3 mb-7">
        <button onClick={() => setScreen("menu")} className="w-9 h-9 flex items-center justify-center text-[#6B6966]">
          <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
            <path d="M13 4l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-bold text-[#1A1A18]">Custom Quotes</h2>
          <p className="text-[11px] text-[#9B9890]">Added to all difficulty levels</p>
        </div>
      </div>

      <textarea
        value={newQuoteText}
        onChange={(e) => setNewQuoteText(e.target.value)}
        placeholder="Write your own practice sentence here..."
        rows={4}
        className="w-full p-4 bg-white border-2 border-[#E8E5DE] focus:border-blue-400 rounded-2xl text-[16px] text-[#1A1A18] resize-none outline-none mb-3 transition-colors"
      />
      <div className="flex items-center justify-between mb-6">
        <span className="text-xs text-[#9B9890]">{newQuoteText.trim().length} chars {newQuoteText.trim().length < 15 ? "(min 15)" : "✓"}</span>
        <button
          onClick={() => {
            const q = newQuoteText.trim();
            if (q.length >= 15) { setCustomQuotes((prev) => [...prev, q]); setNewQuoteText(""); }
          }}
          disabled={newQuoteText.trim().length < 15}
          className="px-5 py-2.5 bg-[#1A1A18] text-white rounded-xl font-semibold text-sm disabled:opacity-30 active:scale-95 transition-all">
          Add Quote
        </button>
      </div>

      {customQuotes.length > 0 ? (
        <div>
          <p className="text-[10px] text-[#9B9890] uppercase tracking-widest mb-3">Your Quotes ({customQuotes.length})</p>
          {customQuotes.map((q, i) => (
            <div key={i} className="flex items-start gap-3 bg-white rounded-xl border border-[#E8E5DE] p-4 mb-2">
              <p className="flex-1 text-sm text-[#1A1A18] leading-relaxed">{q}</p>
              <button onClick={() => setCustomQuotes((prev) => prev.filter((_, j) => j !== i))}
                className="text-[#C0BDB6] shrink-0 mt-0.5 active:text-red-400 transition-colors">
                <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
          <div className="text-4xl mb-3">✏️</div>
          <p className="text-sm text-[#9B9890]">No custom quotes yet.<br/>Add your own text to practice!</p>
        </div>
      )}
    </div>
  );

  // ── MEDAL HISTORY ─────────────────────────────────────────────────────────
  if (screen === "history") return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col px-5 pt-8 pb-8">
      <style>{FONTS}</style>
      <div className="flex items-center gap-3 mb-7">
        <button onClick={() => setScreen("menu")} className="w-9 h-9 flex items-center justify-center text-[#6B6966]">
          <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
            <path d="M13 4l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div>
          <h2 className="text-xl font-bold text-[#1A1A18]">Medal History</h2>
          <p className="text-[11px] text-[#9B9890]">{medalHistory.length} session{medalHistory.length !== 1 ? "s" : ""} saved</p>
        </div>
      </div>

      {medalHistory.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center pb-16">
          <div className="text-5xl mb-4">🏅</div>
          <p className="text-base font-semibold text-[#1A1A18] mb-1">No medals yet</p>
          <p className="text-sm text-[#9B9890]">Complete 3 rounds to earn your first medal!</p>
        </div>
      ) : (
        <div>
          {/* Best medal */}
          {(() => {
            const best = [...medalHistory].sort((a, b) => b.avgWpm - a.avgWpm)[0];
            const m = MEDALS.find((x) => x.id === best.medal) || MEDALS[0];
            return (
              <div className="bg-[#1A1A18] rounded-2xl p-5 mb-5 text-center">
                <p className="text-[10px] text-[#6B6966] uppercase tracking-widest mb-2">Personal Best</p>
                <div className="text-4xl mb-1">{m.emoji}</div>
                <p className="text-white font-black text-xl">{m.name}</p>
                <p className="text-[#9B9890] text-sm">{best.avgWpm} WPM · {best.avgAcc}% accuracy</p>
              </div>
            );
          })()}

          {medalHistory.map((entry) => {
            const m = MEDALS.find((x) => x.id === entry.medal) || MEDALS[0];
            return (
              <div key={entry.id} className="bg-white rounded-xl border border-[#E8E5DE] p-4 mb-2 flex items-center gap-3">
                <span className="text-3xl">{entry.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[#1A1A18] text-sm truncate">{entry.name}</p>
                  <p className="text-[#9B9890] text-xs">{entry.title} · {entry.difficulty} · {entry.date}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-[#1A1A18] mono text-sm">{entry.avgWpm}</p>
                  <p className="text-[#9B9890] text-[10px]">WPM</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  return null;
}
