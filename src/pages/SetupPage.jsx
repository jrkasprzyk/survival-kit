/**
 * SetupPage.jsx
 *
 * The "mad lib" entry screen where users fill in their name,
 * meeting name, a sarcastic nickname, and their pet's name.
 * These values personalize the entire Survival Kit experience.
 *
 * Also provides a link to the standalone Bingo Builder for
 * users who just want to make a custom bingo card.
 */

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useKit } from "../context/KitContext";

export default function SetupPage() {
  const { config, setConfig } = useKit();
  const navigate = useNavigate();

  // Local form state — pre-fill from context if returning
  const [name, setName] = useState(config.name || "");
  const [meetingName, setMeetingName] = useState(config.meetingName || "");
  const [meetingNickname, setMeetingNickname] = useState(config.meetingNickname || "");
  const [petName, setPetName] = useState(config.petName || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfig({
      name: name.trim() || "Your",
      meetingName: meetingName.trim() || "Meeting",
      meetingNickname: meetingNickname.trim() || "Monthly Spiral of Despair",
      petName: petName.trim() || "Ponyo",
    });
    navigate("/kit");
  };

  // Shared input styling
  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    background: "var(--card-bg)",
    border: "2px solid var(--border)",
    borderRadius: 10,
    color: "var(--text)",
    fontFamily: "'Space Mono', monospace",
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.2s ease",
  };

  const labelStyle = {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    color: "#4ECDC4",
    fontWeight: 700,
    marginBottom: 6,
    display: "block",
    letterSpacing: 1,
  };

  // The playful prompt shown next to each field
  const hintStyle = {
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    color: "var(--text-muted)",
    marginTop: 4,
    fontStyle: "italic",
  };

  return (
    <div style={{
      maxWidth: 480, margin: "0 auto", padding: "40px 16px",
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>🌀</div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 900,
          background: "linear-gradient(135deg, #4ECDC4, #FFE66D, #FF6B6B)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          lineHeight: 1.2, marginBottom: 8,
        }}>
          Meeting Survival Kit
        </h1>
        <div style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.6 }}>
          Choose your adventure.
        </div>
      </div>

      {/* Quick-start: Bingo Builder card */}
      <Link to="/bingo-builder" style={{ textDecoration: "none" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 14,
          padding: "16px 20px", marginBottom: 32,
          background: "linear-gradient(135deg, #FFE66D11, #FF6B6B11)",
          border: "1px solid #FFE66D44", borderRadius: 14,
          cursor: "pointer", transition: "all 0.2s ease",
        }}
        onMouseOver={(e) => { e.currentTarget.style.borderColor = "#FFE66D"; e.currentTarget.style.transform = "scale(1.02)"; }}
        onMouseOut={(e) => { e.currentTarget.style.borderColor = "#FFE66D44"; e.currentTarget.style.transform = "scale(1)"; }}
        >
          <div style={{ fontSize: 28 }}>🎯</div>
          <div>
            <div style={{
              fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 900,
              color: "#FFE66D", marginBottom: 2,
            }}>
              Bingo Builder
            </div>
            <div style={{
              fontFamily: "'Space Mono', monospace", fontSize: 11,
              color: "var(--text-muted)",
            }}>
              Create a custom bingo card for your next team event
            </div>
          </div>
          <div style={{ marginLeft: "auto", color: "#FFE66D", fontSize: 18 }}>→</div>
        </div>
      </Link>

      {/* Divider with label */}
      <div style={{
        display: "flex", alignItems: "center", gap: 12, marginBottom: 24,
      }}>
        <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: 10,
          color: "var(--text-muted)", letterSpacing: 1,
        }}>
          OR BUILD A FULL KIT
        </div>
        <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
      </div>

      {/* Mad-lib form */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Name */}
        <div>
          <label style={labelStyle}>YOUR NAME</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. John J. S. Schmidt"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = "#4ECDC4"}
            onBlur={(e) => e.target.style.borderColor = "var(--border)"}
          />
          <div style={hintStyle}>This will appear as "[YOUR NAME]'S Survival Kit"</div>
        </div>

        {/* Meeting name */}
        <div>
          <label style={labelStyle}>MEETING NAME</label>
          <input
            type="text"
            value={meetingName}
            onChange={(e) => setMeetingName(e.target.value)}
            placeholder="e.g. Meeting to Discuss that That's My Name Too"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = "#4ECDC4"}
            onBlur={(e) => e.target.style.borderColor = "var(--border)"}
          />
          <div style={hintStyle}>The meeting you need to survive</div>
        </div>

        {/* Meeting nickname */}
        <div>
          <label style={labelStyle}>MEETING NICKNAME</label>
          <input
            type="text"
            value={meetingNickname}
            onChange={(e) => setMeetingNickname(e.target.value)}
            placeholder="e.g. What People are Shouting About"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = "#FFE66D"}
            onBlur={(e) => e.target.style.borderColor = "var(--border)"}
          />
          <div style={hintStyle}>Your private name for this meeting (the sassier, the better)</div>
        </div>

        {/* Pet name */}
        <div>
          <label style={labelStyle}>EMOTIONAL SUPPORT CREATURE</label>
          <input
            type="text"
            value={petName}
            onChange={(e) => setPetName(e.target.value)}
            placeholder="e.g. Ponyo"
            style={inputStyle}
            onFocus={(e) => e.target.style.borderColor = "#A8E6CF"}
            onBlur={(e) => e.target.style.borderColor = "var(--border)"}
          />
          <div style={hintStyle}>A pet, stuffed animal, or entity that believes in you</div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          style={{
            marginTop: 8,
            padding: "14px 28px",
            background: "linear-gradient(135deg, #4ECDC4, #45B7AA)",
            border: "none",
            borderRadius: 12,
            color: "#1a1a2e",
            fontFamily: "'Playfair Display', serif",
            fontSize: 18,
            fontWeight: 900,
            cursor: "pointer",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            boxShadow: "0 4px 20px #4ECDC444",
          }}
          onMouseOver={(e) => { e.target.style.transform = "scale(1.03)"; }}
          onMouseOut={(e) => { e.target.style.transform = "scale(1)"; }}
        >
          Generate My Survival Kit →
        </button>
      </form>

    </div>
  );
}
