/**
 * SpiralTracker.jsx
 *
 * Tracks the user's emotional journey through a meeting via five
 * phases: Denial -> Bargaining -> The Spiral -> Acceptance -> Rebirth.
 * Each phase is a clickable button with a color, emoji, and description.
 */

import { PHASES } from "../data/defaults";

export default function SpiralTracker({ phase, setPhase }) {
  // Progress bar fills proportionally to how many phases have been reached
  const progress = ((phase + 1) / PHASES.length) * 100;

  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 16, color: "var(--text)" }}>
        Current Spiral Phase
      </h2>

      {/* Phase selector — row of buttons, active phase is enlarged */}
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

      {/* Active phase detail card */}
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

      {/* Progress bar */}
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
