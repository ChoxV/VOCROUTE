import { useEffect, useRef, useState } from "react";
import { PorcupineWorker } from "@picovoice/porcupine-web";
import { WebVoiceProcessor } from "@picovoice/web-voice-processor";

export function useWakeWord({ onDetected }) {
  const [ready, setReady] = useState(false);
  const porcupineRef = useRef(null);

  useEffect(() => {
    let wvp;

    async function init() {
      const porcupine = await PorcupineWorker.create(
        import.meta.env.VITE_PORCUPINE_KEY,
        // Use a built-in keyword like "Hey Google" for testing,
        // or upload your custom "Hey Transit" ppn file here
        [{ builtin: "Hey Google", sensitivity: 0.5 }],
        (detection) => {
          if (detection.label) onDetected();
        }
      );
      porcupineRef.current = porcupine;
      wvp = await WebVoiceProcessor.init({ engines: [porcupine] });
      setReady(true);
    }

    init().catch(console.error);

    return () => {
      wvp?.release();
      porcupineRef.current?.terminate();
    };
  }, [onDetected]);

  return { ready };
}