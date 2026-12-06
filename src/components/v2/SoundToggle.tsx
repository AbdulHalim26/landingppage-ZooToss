"use client";

import { useSyncExternalStore } from "react";
import { onSoundChange, setSoundEnabled, soundEnabled } from "@/lib/sfx";

// Tombol suara di navbar (bulat krem chunky). Default nyala; pilihan disimpan di localStorage.
export default function SoundToggle() {
  const on = useSyncExternalStore(onSoundChange, soundEnabled, () => true);

  return (
    <button
      type="button"
      className="nav-sound"
      aria-pressed={on}
      aria-label={on ? "Mute sound" : "Unmute sound"}
      title={on ? "Mute sound" : "Unmute sound"}
      onClick={() => setSoundEnabled(!on)}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        {on ? (
          <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        ) : (
          <path d="M16.5 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        )}
      </svg>
    </button>
  );
}
