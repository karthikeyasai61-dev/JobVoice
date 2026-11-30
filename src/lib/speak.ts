"use client";

let currentAudio: HTMLAudioElement | null = null;

export const ELEVENLABS_VOICES = [
  { id: "JBFqnCBsd6RMkjVDRZzb", name: "George", label: "George (Professional Warm - Male)" },
  { id: "Xb7hH8MSUJpSbSDYk0k2", name: "Alice", label: "Alice (Clear Confident - Female)" },
  { id: "cgSgspJ2msm6clMCkdW9", name: "Jessica", label: "Jessica (Friendly Natural - Female)" },
  { id: "onwK4e9ZLuTAKqWW03F9", name: "Daniel", label: "Daniel (Authoritative Interviewer - Male)" },
];

export function stopSpeech() {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {}
    currentAudio = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export async function speakText(
  text: string,
  options?: {
    voiceId?: string;
    lang?: string;
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
  }
): Promise<void> {
  stopSpeech();

  if (!text || typeof window === "undefined") return;

  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        voiceId: options?.voiceId,
      }),
    });

    const contentType = res.headers.get("content-type");

    if (res.ok && contentType?.includes("audio/mpeg")) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      currentAudio = audio;

      audio.onplay = () => {
        options?.onStart?.();
      };
      audio.onended = () => {
        options?.onEnd?.();
        URL.revokeObjectURL(url);
        if (currentAudio === audio) currentAudio = null;
      };
      audio.onerror = () => {
        URL.revokeObjectURL(url);
        fallbackSpeech(text, options);
      };

      await audio.play();
      return;
    }
  } catch (err) {
    console.warn("ElevenLabs TTS audio play failed, falling back to browser speech:", err);
  }

  // Fallback to browser SpeechSynthesis
  fallbackSpeech(text, options);
}

function fallbackSpeech(
  text: string,
  options?: {
    lang?: string;
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
  }
) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = options?.lang || "en-IN";
  u.rate = options?.rate || 0.95;
  if (options?.onStart) u.onstart = options.onStart;
  if (options?.onEnd) u.onend = options.onEnd;
  window.speechSynthesis.speak(u);
}
