/**
 * CountdownTimer.jsx
 *
 * A "Freedom Countdown" timer that counts down the remaining
 * minutes in a meeting. Preset durations of 30/60/90/120 minutes.
 * Progress bar turns red when under 5 minutes remain.
 * Celebrates with "FREE!" when the timer hits zero.
 */

import { useState, useEffect, useRef } from "react";

export default function CountdownTimer() {
  const [duration, setDuration] = useState(60);       // selected duration in minutes
  const [remaining, setRemaining] = useState(null);    // remaining seconds (null = not started)
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  // Tick the timer every second while running
  useEffect(() => {
    if (running && remaining > 0) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            setRunning(false);
            clearInterval(intervalRef.current);
            return 0;
          }
          return r - 1;
        });
      }, 1000);
    }
    // Clean up interval on unmount or when running state changes
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const start = () => {
    setRemaining(duration * 60);
    setRunning(true);
  };

  // Format seconds as M:SS
  const formatTime = (s) => {
    if (s === null) return "--:--";
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  // Progress percentage for the bar (100% = full, 0% = done)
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
        {/* Time display — green when done, red when < 5 min */}
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: 48, fontWeight: 700,
          color: remaining === 0 ? "#4ECDC4" : remaining !== null && remaining < 300 ? "#FF6B6B" : "var(--text)",
          transition: "color 0.3s",
        }}>
          {remaining === 0 ? "🎉 FREE!" : formatTime(remaining)}
        </div>

        {/* Progress bar */}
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

        {/* Controls: duration presets + start, or reset */}
        {!running ? (
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
            {[30, 60, 90, 120].map((m) => (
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
