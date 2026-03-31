import { useCallback } from "react";

export function useTTS() {
  const speak = useCallback((text, { rate = 1, pitch = 1 } = {}) => {
    window.speechSynthesis.cancel(); // stop any ongoing speech
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang  = "en-IN";
    utt.rate  = rate;
    utt.pitch = pitch;
    // Pick a natural voice if available
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v => v.lang === "en-IN") || voices[0];
    if (preferred) utt.voice = preferred;
    window.speechSynthesis.speak(utt);
  }, []);

  return { speak };
}