/**
 * App.jsx
 *
 * Root component — sets up the HashRouter and global theme.
 *
 * Routes:
 *   /               — SetupPage (mad-lib form to customize the kit)
 *   /kit            — KitPage (the personalized survival kit)
 *   /kit/:passcode  — KitPage loaded from a shared Supabase config
 *   /bingo-builder  — BingoBuilderPage (custom bingo card editor)
 *   /bingo/:passcode — SharedBingoPage (play a shared bingo card)
 *
 * Uses HashRouter (/#/...) so the app works on any static host
 * without server-side routing configuration.
 */

import { HashRouter, Routes, Route } from "react-router-dom";
import { KitProvider } from "./context/KitContext";
import SetupPage from "./pages/SetupPage";
import KitPage from "./pages/KitPage";
import BingoBuilderPage from "./pages/BingoBuilderPage";
import SharedBingoPage from "./pages/SharedBingoPage";
import LoadKitPage from "./pages/LoadKitPage";

export default function App() {
  return (
    <KitProvider>
      {/* Global theme wrapper — CSS variables used by all pages */}
      <div style={{
        "--bg": "#0f0f1a",
        "--card-bg": "#1a1a2e",
        "--text": "#eaeaea",
        "--text-muted": "#8888aa",
        "--border": "#2a2a4a",
        "--accent": "#4ECDC4",
        "--bingo-cell-font": "11px",
        "--bingo-cell-padding": "6px",
        "--bingo-gap": "4px",
        minHeight: "100vh",
        background: "var(--bg)",
        color: "var(--text)",
        fontFamily: "'Space Mono', monospace",
      }}>
        {/* Global styles — fonts, animations, resets */}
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

          /* Print styles — hide everything except the bingo grid */
          @media print {
            body { background: white !important; }
            .no-print { display: none !important; }
            .print-only { display: block !important; }
            :root {
              --bingo-cell-font: 14px;
              --bingo-cell-padding: 10px;
              --bingo-gap: 6px;
            }
            .bingo-grid-wrapper {
              max-width: 100% !important;
              width: 100% !important;
            }
          }
        `}</style>

        <HashRouter>
          <Routes>
            <Route path="/" element={<SetupPage />} />
            <Route path="/kit" element={<KitPage />} />
            <Route path="/kit/:passcode" element={<LoadKitPage />} />
            <Route path="/bingo-builder" element={<BingoBuilderPage />} />
            <Route path="/bingo/:passcode" element={<SharedBingoPage />} />
          </Routes>
        </HashRouter>
      </div>
    </KitProvider>
  );
}
