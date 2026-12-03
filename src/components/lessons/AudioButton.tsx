
"use client";

import { useState } from "react";
import { Volume2 } from "lucide-react";

type AudioButtonProps = {
  text: string;
};

export default function AudioButton({ text }: AudioButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSpeak = () => {
    if (!("speechSynthesis" in window)) {
      alert("Audio is not supported in this browser.");
      return;
    }

    // Stop previously playing audio
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // German pronunciation
    utterance.lang = "de-DE";

    // Slightly slower pronunciation for learners
    utterance.rate = 0.85;

    utterance.onstart = () => setIsPlaying(true);

    utterance.onend = () => setIsPlaying(false);

    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={handleSpeak}
      aria-label={`Listen to ${text}`}
      className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
    >
      <Volume2 size={17} />
      {isPlaying ? "Playing..." : "Listen"}
    </button>
  );
}
