/**
 * KitContext.jsx
 *
 * React Context that holds the user's mad-lib customization data.
 * The config is persisted to sessionStorage so it survives page
 * refreshes within the same browser tab.
 *
 * Config shape:
 *   {
 *     name: string,           // e.g. "John JS Schmidt"
 *     meetingName: string,     // e.g. "Meeting to Discuss that That's My Name Too"
 *     meetingNickname: string, // e.g. "What People are Shouting About"
 *     petName: string,         // e.g. "Ponyo"
 *   }
 */

import { createContext, useContext, useState } from "react";

const KitContext = createContext();

const STORAGE_KEY = "survival-kit-config";

// Default config values used when nothing has been entered yet
const DEFAULT_CONFIG = {
  name: "",
  meetingName: "",
  meetingNickname: "",
  petName: "",
};

/**
 * Try to load saved config from sessionStorage.
 * Returns DEFAULT_CONFIG if nothing is saved or parsing fails.
 */
function loadConfig() {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) return { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
  } catch {
    // Ignore parse errors — fall through to defaults
  }
  return DEFAULT_CONFIG;
}

export function KitProvider({ children }) {
  const [config, setConfigState] = useState(loadConfig);

  // Wrap setConfig to also persist to sessionStorage
  const setConfig = (newConfig) => {
    setConfigState(newConfig);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(newConfig));
    } catch {
      // sessionStorage might be unavailable in some environments
    }
  };

  return (
    <KitContext.Provider value={{ config, setConfig }}>
      {children}
    </KitContext.Provider>
  );
}

/**
 * Hook to access the kit config from any component.
 * Usage: const { config, setConfig } = useKit();
 */
export function useKit() {
  const ctx = useContext(KitContext);
  if (!ctx) throw new Error("useKit must be used within a KitProvider");
  return ctx;
}
