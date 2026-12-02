"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { AmbientAudioEngine } from "@/lib/ambient-audio";
import type { Locale } from "@/lib/locale";
import { uiCopy } from "@/data/ui-copy";

export function AmbientAudioToggle({ locale }: { locale: Locale }) {
  const engineRef = useRef<AmbientAudioEngine | null>(null);
  const userMutedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const copy = uiCopy[locale];

  useEffect(() => {
    const engine = new AmbientAudioEngine();
    engineRef.current = engine;

    const tryStart = async () => {
      if (userMutedRef.current) return;
      const started = await engine.start();
      if (started) {
        setIsPlaying(true);
        cleanupListeners();
      }
    };

    const handleFirstInteraction = () => {
      void tryStart();
    };

    const cleanupListeners = () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };

    // Attempt subtle autoplay; if blocked by browser policy, start smoothly on first interaction
    void tryStart();
    window.addEventListener("pointerdown", handleFirstInteraction, {
      passive: true,
    });
    window.addEventListener("keydown", handleFirstInteraction, {
      passive: true,
    });

    return () => {
      cleanupListeners();
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const handleToggle = async () => {
    const engine = engineRef.current;
    if (!engine) return;

    if (isPlaying) {
      userMutedRef.current = true;
      engine.stop();
      setIsPlaying(false);
    } else {
      userMutedRef.current = false;
      const started = await engine.start();
      setIsPlaying(started);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isPlaying ? copy.nav.muteAudio : copy.nav.playAudio}
      title={isPlaying ? copy.nav.muteAudio : copy.nav.playAudio}
      className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition ${
        isPlaying
          ? "border-cyan-400/45 bg-cyan-400/12 text-cyan-200 hover:bg-cyan-400/20"
          : "border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-cyan-400/45 hover:text-cyan-200"
      }`}
    >
      {isPlaying ? (
        <Volume2 className="h-3.5 w-3.5 text-cyan-300" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-slate-400" />
      )}
      <span className="hidden sm:inline">
        {isPlaying ? copy.nav.audioOn : copy.nav.audioOff}
      </span>
    </button>
  );
}
