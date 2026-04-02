import { useState, useEffect, useRef } from "react";

const PHASES = [
  { name: "Denial", emoji: "😐", color: "#4ECDC4", desc: "\"This meeting will be different.\"" },
  { name: "Bargaining", emoji: "🙏", color: "#FFE66D", desc: "\"Maybe if I volunteer for something they'll let us leave early.\"" },
  { name: "The Spiral", emoji: "🌀", color: "#FF6B6B", desc: "\"We're now discussing the discussion we had about discussing this.\"" },
  { name: "Acceptance", emoji: "😶", color: "#95E1D3", desc: "\"Time is a construct. This meeting is eternal.\"" },
  { name: "Rebirth", emoji: "🦋", color: "#A8E6CF", desc: "\"It's over. I am free. Until next month.\"" },
];

const BINGO_ITEMS = [
  "Someone says 'circle back'",
  "Agenda item from 3 months ago returns",
  "Unclear action item assigned",
  "Someone's on mute",
  "Meeting could've been an email",
  "Awkward silence after 'any questions?'",
  "Side conversation derails topic",
  "Someone joins 10 min late",
  "Passive-aggressive 'per my last email'",
  "New committee proposed",
  "Same person dominates discussion",
  "Technical difficulties",
  "Someone eating on camera",
  "Vague deadline: 'soonish'",
  "Minutes from last meeting not done",
  "Rehashing a decided decision",
  "Uncomfortable eye contact via webcam",
  "Someone volunteers you for something",
  "The phrase 'going forward'",
  "Surprise agenda item",
  "Mysterious acronym nobody defines",
  "Reply-all catastrophe referenced",
  "Budget concerns hand-waved away",
  "Meeting runs over",
  "Victory: meeting ends EARLY",
];

const SURVIVAL_TIPS = [
  { tip: "Strategic Nodding", detail: "Nod every 30 seconds. Vary between 'thoughtful nod' and 'agreeable nod' for authenticity." },
  { tip: "The Fake Notes Technique", detail: "Open a doc and type furiously. Nobody needs to know it's your grocery list." },
  { tip: "Coffee Shield", detail: "Always have a mug. Sipping buys you 3-5 seconds before having to respond to anything." },
  { tip: "The Bandwidth Excuse", detail: "\"Sorry, my connection is spotty\" works exactly once per meeting. Use it wisely." },
  { tip: "Ally Identification", detail: "Find the other person who also looks like they're quietly losing it. You are now bonded for life." },
  { tip: "Deep Breathing", detail: "Inhale for 4 counts during agenda items. Exhale for 8 during 'action items.' You'll survive." },
];

const AFFIRMATIONS = [
  "You are more than this meeting.",
  "This too shall be adjourned.",
  "Your patience is a superpower.",
  "Somewhere, a dog is napping in a sunbeam. Hold onto that.",
  "You've survived 100% of staff councils so far. Undefeated.",
  "The meeting will end. The snacks in your kitchen will not.",
  "Future you is already past this. Present you just has to get there.",
  "Ponyo believes in you. 🐱",
];

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function SpiralTracker({ phase, setPhase }) {
  const progress = ((phase + 1) / PHASES.length) * 100;
  
  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 16, color: "var(--text)" }}>
        Current Spiral Phase
      </h2>
      <div style={{
        display: "flex", gap: 4, marginBottom: 16, alignItems: "flex-end",
      }}>
        {PHASES.map((p, i) => (
          <button
            key={i}
            onClick={() => setPhase(i)}
            style={{
              flex: 1,
              padding: "12px 4px",
              background: i <= phase ? p.color : "var(--card-bg)",
              border: i === phase ? `3px solid ${p.color}` : "2px solid var(--border)",
              borderRadius: 8,
              cursor: "pointer",
              transition: "all 0.3s ease",
              transform: i === phase ? "scale(1.08)" : "scale(1)",
              boxShadow: i === phase ? `0 4px 20px ${p.color}66` : "none",
            }}
          >
            <div style={{ fontSize: 24 }}>{p.emoji}</div>
            <div style={{
              fontSize: 10, fontWeight: 700, marginTop: 4,
              color: i <= phase ? "#1a1a2e" : "var(--text-muted)",
              fontFamily: "'Space Mono', monospace",
            }}>{p.name}</div>
          </button>
        ))}
      </div>
      <div style={{
        background: "var(--card-bg)", borderRadius: 12, padding: 20,
        border: `2px solid ${PHASES[phase].color}44`,
        textAlign: "center",
      }}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>{PHASES[phase].emoji}</div>
        <div style={{
          fontFamily: "'Playfair Display', serif", fontSize: 20,
          color: PHASES[phase].color, fontWeight: 700,
        }}>
          Phase {phase + 1}: {PHASES[phase].name}
        </div>
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: 13,
          color: "var(--text-muted)", marginTop: 8, fontStyle: "italic",
        }}>
          {PHASES[phase].desc}
        </div>
      </div>
      <div style={{
        height: 6, background: "var(--card-bg)", borderRadius: 3, marginTop: 16, overflow: "hidden",
      }}>
        <div style={{
          height: "100%", width: `${progress}%`,
          background: `linear-gradient(90deg, ${PHASES[0].color}, ${PHASES[phase].color})`,
          borderRadius: 3, transition: "width 0.5s ease",
        }} />
      </div>
    </div>
  );
}

function BingoCard() {
  const [board, setBoard] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [bingo, setBingo] = useState(false);

  useEffect(() => {
    const shuffled = shuffleArray(BINGO_ITEMS).slice(0, 25);
    shuffled[12] = "FREE: You showed up";
    setBoard(shuffled);
    setSelected(new Set([12]));
  }, []);

  const toggle = (i) => {
    if (i === 12) return;
    const next = new Set(selected);
    if (next.has(i)) next.delete(i); else next.add(i);
    setSelected(next);
    checkBingo(next);
  };

  const checkBingo = (sel) => {
    const lines = [];
    for (let r = 0; r < 5; r++) lines.push([0,1,2,3,4].map(c => r * 5 + c));
    for (let c = 0; c < 5; c++) lines.push([0,1,2,3,4].map(r => r * 5 + c));
    lines.push([0,6,12,18,24]);
    lines.push([4,8,12,16,20]);
    setBingo(lines.some(line => line.every(i => sel.has(i))));
  };

  const resetBoard = () => {
    const shuffled = shuffleArray(BINGO_ITEMS).slice(0, 25);
    shuffled[12] = "FREE: You showed up";
    setBoard(shuffled);
    setSelected(new Set([12]));
    setBingo(false);
  };

  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "var(--text)", margin: 0 }}>
          Meeting Bingo
        </h2>
        <button onClick={resetBoard} style={{
          background: "none", border: "1px solid var(--border)", borderRadius: 6,
          padding: "6px 14px", color: "var(--text-muted)", cursor: "pointer",
          fontFamily: "'Space Mono', monospace", fontSize: 11,
        }}>↻ New Card</button>
      </div>
      {bingo && (
        <div style={{
          background: "linear-gradient(135deg, #FFE66D, #FF6B6B)", borderRadius: 12,
          padding: 16, textAlign: "center", marginBottom: 12, animation: "pulse 1s infinite",
        }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#1a1a2e", fontFamily: "'Playfair Display', serif" }}>
            🎉 BINGO! 🎉
          </div>
          <div style={{ fontSize: 13, color: "#1a1a2e", fontFamily: "'Space Mono', monospace" }}>
            You win! (Your prize is that the meeting is still going.)
          </div>
        </div>
      )}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 4,
      }}>
        {board.map((item, i) => (
          <button
            key={i}
            onClick={() => toggle(i)}
            style={{
              aspectRatio: "1", padding: 6, fontSize: 9, lineHeight: 1.3,
              fontFamily: "'Space Mono', monospace",
              background: selected.has(i)
                ? i === 12 ? "#4ECDC4" : "#FF6B6B"
                : "var(--card-bg)",
              color: selected.has(i) ? "#1a1a2e" : "var(--text-muted)",
              border: "1px solid var(--border)", borderRadius: 6,
              cursor: i === 12 ? "default" : "pointer",
              transition: "all 0.2s ease",
              display: "flex", alignItems: "center", justifyContent: "center",
              textAlign: "center", fontWeight: selected.has(i) ? 700 : 400,
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

function SurvivalTips() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 16, color: "var(--text)" }}>
        Survival Techniques
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {SURVIVAL_TIPS.map((t, i) => (
          <button
            key={i}
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: 10,
              padding: "14px 18px", cursor: "pointer", textAlign: "left", transition: "all 0.2s ease",
            }}
          >
            <div style={{
              fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700,
              color: "#4ECDC4", display: "flex", justifyContent: "space-between",
            }}>
              <span>🛡️ {t.tip}</span>
              <span style={{ transform: open === i ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>▾</span>
            </div>
            {open === i && (
              <div style={{
                fontFamily: "'Space Mono', monospace", fontSize: 12,
                color: "var(--text-muted)", marginTop: 10, lineHeight: 1.6,
              }}>
                {t.detail}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function AffirmationGenerator() {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(true);

  const next = () => {
    setFade(false);
    setTimeout(() => {
      setCurrent((current + 1) % AFFIRMATIONS.length);
      setFade(true);
    }, 200);
  };

  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 16, color: "var(--text)" }}>
        Emergency Affirmation
      </h2>
      <div style={{
        background: "linear-gradient(135deg, #1a1a2e, #16213e)", borderRadius: 16,
        padding: 32, textAlign: "center", border: "1px solid #4ECDC433",
        cursor: "pointer", transition: "all 0.3s ease",
      }} onClick={next}>
        <div style={{
          fontFamily: "'Playfair Display', serif", fontSize: 20,
          color: "#FFE66D", lineHeight: 1.6, opacity: fade ? 1 : 0,
          transition: "opacity 0.2s ease", minHeight: 60,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {AFFIRMATIONS[current]}
        </div>
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: 10,
          color: "#4ECDC466", marginTop: 16,
        }}>
          tap for another
        </div>
      </div>
    </div>
  );
}

function CountdownTimer() {
  const [duration, setDuration] = useState(60);
  const [remaining, setRemaining] = useState(null);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running && remaining > 0) {
      intervalRef.current = setInterval(() => {
        setRemaining(r => {
          if (r <= 1) {
            setRunning(false);
            clearInterval(intervalRef.current);
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const start = () => {
    setRemaining(duration * 60);
    setRunning(true);
  };

  const formatTime = (s) => {
    if (s === null) return "--:--";
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const pct = remaining !== null ? (remaining / (duration * 60)) * 100 : 100;

  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 16, color: "var(--text)" }}>
        Freedom Countdown
      </h2>
      <div style={{
        background: "var(--card-bg)", borderRadius: 16, padding: 24,
        textAlign: "center", border: "1px solid var(--border)",
      }}>
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: 48, fontWeight: 700,
          color: remaining === 0 ? "#4ECDC4" : remaining !== null && remaining < 300 ? "#FF6B6B" : "var(--text)",
          transition: "color 0.3s",
        }}>
          {remaining === 0 ? "🎉 FREE!" : formatTime(remaining)}
        </div>
        <div style={{
          height: 4, background: "var(--border)", borderRadius: 2, margin: "16px 0",
          overflow: "hidden",
        }}>
          <div style={{
            height: "100%", width: `${pct}%`,
            background: pct < 20 ? "#FF6B6B" : "#4ECDC4",
            borderRadius: 2, transition: "width 1s linear",
          }} />
        </div>
        {!running ? (
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
            {[30, 60, 90, 120].map(m => (
              <button key={m} onClick={() => { setDuration(m); setRemaining(null); }} style={{
                background: duration === m ? "#4ECDC4" : "transparent",
                color: duration === m ? "#1a1a2e" : "var(--text-muted)",
                border: "1px solid var(--border)", borderRadius: 20,
                padding: "6px 16px", cursor: "pointer",
                fontFamily: "'Space Mono', monospace", fontSize: 12,
              }}>{m}m</button>
            ))}
            <button onClick={start} style={{
              background: "#FF6B6B", color: "#1a1a2e", border: "none", borderRadius: 20,
              padding: "6px 20px", cursor: "pointer", fontWeight: 700,
              fontFamily: "'Space Mono', monospace", fontSize: 12,
            }}>Start</button>
          </div>
        ) : (
          <button onClick={() => { setRunning(false); clearInterval(intervalRef.current); setRemaining(null); }} style={{
            background: "transparent", color: "var(--text-muted)",
            border: "1px solid var(--border)", borderRadius: 20,
            padding: "6px 20px", cursor: "pointer",
            fontFamily: "'Space Mono', monospace", fontSize: 12,
          }}>Reset</button>
        )}
      </div>
    </div>
  );
}

const TABS = ["Spiral Tracker", "Bingo", "Survival Tips", "Affirmations", "Countdown"];

export default function App() {
  const [tab, setTab] = useState(0);
  const [phase, setPhase] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div style={{
      "--bg": "#0f0f1a",
      "--card-bg": "#1a1a2e",
      "--text": "#eaeaea",
      "--text-muted": "#8888aa",
      "--border": "#2a2a4a",
      "--accent": "#4ECDC4",
      minHeight: "100vh",
      background: "var(--bg)",
      color: "var(--text)",
      fontFamily: "'Space Mono', monospace",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Space+Mono:wght@400;700&display=swap');
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button:hover { opacity: 0.85; }
      `}</style>

      <div style={{
        maxWidth: 520, margin: "0 auto", padding: "24px 16px",
        opacity: mounted ? 1 : 0, transition: "opacity 0.5s ease",
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 12, letterSpacing: 4, color: "var(--text-muted)", marginBottom: 8 }}>
            LAUREN'S
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 900,
            background: "linear-gradient(135deg, #4ECDC4, #FFE66D, #FF6B6B)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            lineHeight: 1.2, marginBottom: 8,
          }}>
            Staff Council<br/>Survival Kit
          </h1>
          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
            Monthly Spiral of Despair™ Edition
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 4, marginBottom: 24, overflowX: "auto",
          paddingBottom: 4,
        }}>
          {TABS.map((t, i) => (
            <button
              key={i}
              onClick={() => setTab(i)}
              style={{
                padding: "8px 14px", borderRadius: 20, border: "none",
                background: tab === i ? "#4ECDC4" : "var(--card-bg)",
                color: tab === i ? "#1a1a2e" : "var(--text-muted)",
                fontFamily: "'Space Mono', monospace", fontSize: 11,
                fontWeight: tab === i ? 700 : 400, cursor: "pointer",
                whiteSpace: "nowrap", transition: "all 0.2s ease",
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ animation: "fadeIn 0.3s ease" }} key={tab}>
          {tab === 0 && <SpiralTracker phase={phase} setPhase={setPhase} />}
          {tab === 1 && <BingoCard />}
          {tab === 2 && <SurvivalTips />}
          {tab === 3 && <AffirmationGenerator />}
          {tab === 4 && <CountdownTimer />}
        </div>

        {/* Footer */}
        <div style={{
          textAlign: "center", padding: "24px 0", fontSize: 10,
          color: "var(--text-muted)", borderTop: "1px solid var(--border)",
          marginTop: 16,
        }}>
          Built from a single sentence of despair 💜
        </div>
      </div>
    </div>
  );
}
