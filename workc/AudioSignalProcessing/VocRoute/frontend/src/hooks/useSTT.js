import { useRef, useCallback } from "react";

export function useSTT({ onResult, onEnd }) {
  const recogRef = useRef(null);

  const start = useCallback(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return alert("Speech Recognition not supported.");

    const rec = new SR();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = (e) => onResult(e.results[0][0].transcript);
    rec.onerror  = (e) => console.error("STT error:", e.error);
    rec.onend    = () => onEnd?.();

    recogRef.current = rec;
    rec.start();
  }, [onResult, onEnd]);

  const stop = useCallback(() => {
    recogRef.current?.stop();
  }, []);

  return { start, stop };
}