/**
 * LoadKitPage.jsx
 *
 * Loads a saved survival kit configuration from Supabase using
 * the passcode in the URL (e.g. /#/kit/abc123). Once loaded,
 * the config is injected into KitContext and the user is
 * redirected to the normal KitPage.
 */

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useKit } from "../context/KitContext";

export default function LoadKitPage() {
  const { passcode } = useParams();
  const navigate = useNavigate();
  const { setConfig } = useKit();
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      const { data, error: fetchError } = await supabase
        .from("survival_kits")
        .select("config")
        .eq("passcode", passcode)
        .single();

      if (fetchError || !data) {
        setError("Kit not found. The passcode may be incorrect or expired.");
        return;
      }

      // Inject the loaded config into context and navigate to kit
      setConfig(data.config);
      navigate("/kit");
    }

    load();
  }, [passcode, navigate, setConfig]);

  // Loading / error state
  return (
    <div style={{
      maxWidth: 480, margin: "0 auto", padding: "80px 16px", textAlign: "center",
    }}>
      {error ? (
        <>
          <div style={{ fontSize: 40, marginBottom: 16 }}>😕</div>
          <div style={{
            fontFamily: "'Space Mono', monospace", fontSize: 14,
            color: "#FF6B6B", marginBottom: 24,
          }}>
            {error}
          </div>
          <a
            href="#/"
            style={{
              fontFamily: "'Space Mono', monospace", fontSize: 12,
              color: "#4ECDC4", textDecoration: "none",
              padding: "8px 16px", border: "1px solid #4ECDC444",
              borderRadius: 20,
            }}
          >
            Create Your Own Kit →
          </a>
        </>
      ) : (
        <>
          <div style={{ fontSize: 40, marginBottom: 16, animation: "pulse 1s infinite" }}>🌀</div>
          <div style={{
            fontFamily: "'Space Mono', monospace", fontSize: 13,
            color: "var(--text-muted)",
          }}>
            Loading survival kit...
          </div>
        </>
      )}
    </div>
  );
}
