/**
 * KitPage.jsx
 *
 * The main Meeting Survival Kit view — a tabbed interface with
 * five sections: Spiral Tracker, Bingo, Survival Tips, Affirmations,
 * and Freedom Countdown.
 *
 * Reads the user's name and meeting details from KitContext to
 * personalize the header. If no config exists, redirects to setup.
 */

import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useKit } from "../context/KitContext";
import { supabase } from "../lib/supabase";
import { generatePasscode } from "../lib/passcode";
import SpiralTracker from "../components/SpiralTracker";
import PlayableBingoCard from "../components/PlayableBingoCard";
import SurvivalTips from "../components/SurvivalTips";
import AffirmationGenerator from "../components/AffirmationGenerator";
import CountdownTimer from "../components/CountdownTimer";

const TABS = ["Spiral Tracker", "Bingo", "Survival Tips", "Affirmations", "Countdown"];

export default function KitPage() {
  const [tab, setTab] = useState(0);
  const [phase, setPhase] = useState(0);
  const [mounted, setMounted] = useState(false);
  const { config, setConfig } = useKit();
  const navigate = useNavigate();
  const [shareUrl, setShareUrl] = useState(null);
  const [sharing, setSharing] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // If no name has been entered, send user back to setup
  useEffect(() => {
    if (!config.name) {
      navigate("/");
    }
  }, [config.name, navigate]);

  // Build display strings from config, with sensible fallbacks
  const displayName = config.name || "YOUR";
  const meetingName = config.meetingName || "Meeting";
  const meetingNickname = config.meetingNickname || "Monthly Spiral of Despair";

  return (
    <div style={{
      maxWidth: 520, margin: "0 auto", padding: "24px 16px",
      opacity: mounted ? 1 : 0, transition: "opacity 0.5s ease",
    }}>
      {/* Header — personalized with user's name and meeting */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontSize: 12, letterSpacing: 4, color: "var(--text-muted)", marginBottom: 8 }}>
          {displayName.toUpperCase()}'S
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 900,
          background: "linear-gradient(135deg, #4ECDC4, #FFE66D, #FF6B6B)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          lineHeight: 1.2, marginBottom: 8,
        }}>
          {meetingName}<br />Survival Kit
        </h1>
        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
          {meetingNickname}™ Edition
        </div>
      </div>

      {/* Tab bar */}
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

      {/* Tab content — key forces re-mount for fade animation */}
      <div style={{ animation: "fadeIn 0.3s ease" }} key={tab}>
        {tab === 0 && <SpiralTracker phase={phase} setPhase={setPhase} />}
        {tab === 1 && <PlayableBingoCard />}
        {tab === 2 && <SurvivalTips />}
        {tab === 3 && <AffirmationGenerator />}
        {tab === 4 && <CountdownTimer />}
      </div>

      {/* Share kit config */}
      <div style={{
        textAlign: "center", marginTop: 24, paddingTop: 16,
        borderTop: "1px solid var(--border)",
      }}>
        {!shareUrl ? (
          <button
            onClick={async () => {
              setSharing(true);
              for (let attempt = 0; attempt < 3; attempt++) {
                const passcode = generatePasscode();
                const { error } = await supabase
                  .from("survival_kits")
                  .insert({ passcode, config });
                if (!error) {
                  const base = window.location.origin + window.location.pathname;
                  setShareUrl(`${base}#/kit/${passcode}`);
                  setSharing(false);
                  return;
                }
              }
              setSharing(false);
            }}
            disabled={sharing}
            style={{
              background: "none", border: "1px solid #4ECDC466",
              borderRadius: 8, padding: "8px 16px",
              color: "#4ECDC4", cursor: "pointer",
              fontFamily: "'Space Mono', monospace", fontSize: 11,
              fontWeight: 700, opacity: sharing ? 0.5 : 1,
            }}
          >
            {sharing ? "Saving..." : "📤 Share This Kit"}
          </button>
        ) : (
          <div style={{
            padding: 12, background: "var(--card-bg)", borderRadius: 10,
            border: "1px solid #4ECDC444",
          }}>
            <div style={{
              fontFamily: "'Space Mono', monospace", fontSize: 11,
              color: "#4ECDC4", marginBottom: 6,
            }}>
              Share this link:
            </div>
            <div style={{
              fontFamily: "'Space Mono', monospace", fontSize: 10,
              color: "var(--text)", wordBreak: "break-all",
              padding: "6px 10px", background: "#0f0f1a",
              borderRadius: 6, marginBottom: 8,
            }}>
              {shareUrl}
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(shareUrl)}
              style={{
                background: "none", border: "1px solid #4ECDC444",
                borderRadius: 6, padding: "4px 12px",
                color: "#4ECDC4", cursor: "pointer",
                fontFamily: "'Space Mono', monospace", fontSize: 10,
              }}
            >
              Copy to Clipboard
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: "center", padding: "24px 0", fontSize: 10,
        color: "var(--text-muted)", borderTop: "1px solid var(--border)",
        marginTop: 16, display: "flex", justifyContent: "center", gap: 16,
        flexDirection: "column", alignItems: "center",
      }}>
        <div>Originally built by Claude from a single sentence of despair 💜</div>
        <div style={{ display: "flex", gap: 16 }}>
          <Link to="/" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: 10 }}>
            ← Edit Setup
          </Link>
          <button
            onClick={() => {
              setConfig({ name: "", meetingName: "", meetingNickname: "", petName: "" });
              navigate("/");
            }}
            style={{
              background: "none", border: "none", padding: 0,
              color: "#FF6B6B", cursor: "pointer",
              fontFamily: "'Space Mono', monospace", fontSize: 10,
            }}
          >
            + New Kit
          </button>
          <Link to="/bingo-builder" style={{ color: "#FFE66D", textDecoration: "none", fontSize: 10 }}>
            Bingo Builder →
          </Link>
        </div>
      </div>
    </div>
  );
}
