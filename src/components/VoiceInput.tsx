"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Keyboard, Mic, RotateCcw, Square } from "lucide-react";

interface VoiceInputProps {
  sttProvider: "wispr" | "browser";
  sttMode: "mock" | "live";
  langCode: string;
  bcp47: string;
  /** True on English Fluency Test so raw uncleaned Web Speech API text is captured */
  forceRawBrowser?: boolean;
  dictionaryContext?: string[];
  onConfirmed: (text: string, durationSec: number) => void;
  confirmLabel?: string;
  placeholder?: string;
  disabled?: boolean;
}

interface SpeechRecLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function encodeWav16k(samples: Float32Array, sampleRate: number): string {
  const targetRate = 16000;
  const ratio = sampleRate / targetRate;
  const newLength = Math.max(1, Math.round(samples.length / ratio));
  const downsampled = new Int16Array(newLength);

  for (let i = 0; i < newLength; i++) {
    const idx = Math.min(samples.length - 1, Math.round(i * ratio));
    const clamped = Math.max(-1, Math.min(1, samples[idx] ?? 0));
    downsampled[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }

  const buffer = new ArrayBuffer(44 + downsampled.length * 2);
  const view = new DataView(buffer);
  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + downsampled.length * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, targetRate, true);
  view.setUint32(28, targetRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, downsampled.length * 2, true);

  let offset = 44;
  for (let i = 0; i < downsampled.length; i++, offset += 2) {
    view.setInt16(offset, downsampled[i] ?? 0, true);
  }

  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i] ?? 0);
  return btoa(binary);
}

export function VoiceInput({
  sttProvider,
  sttMode,
  langCode,
  bcp47,
  forceRawBrowser = false,
  dictionaryContext = [],
  onConfirmed,
  confirmLabel = "Confirm & continue",
  placeholder = "Your spoken words will appear here...",
  disabled = false,
}: VoiceInputProps) {
  const shouldReduceMotion = useReducedMotion();
  const [recording, setRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [transcribing, setTranscribing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [interim, setInterim] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [showTyping, setShowTyping] = useState(false);

  const recRef = useRef<SpeechRecLike | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const chunksRef = useRef<Float32Array[]>([]);
  const lastDurationRef = useRef<number>(10);

  useEffect(() => {
    if (!recording) return;
    const id = setInterval(() => {
      setElapsedSec((s) => {
        lastDurationRef.current = s + 1;
        return s + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [recording]);

  useEffect(() => {
    return () => {
      recRef.current?.stop();
      streamRef.current?.getTracks().forEach((t) => t.stop());
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  const useBrowserEngine = forceRawBrowser || (sttProvider === "browser" && sttMode === "live");

  async function startRecording() {
    if (disabled || transcribing) return;
    setStatusMessage(null);
    setElapsedSec(0);
    lastDurationRef.current = 1;

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setStatusMessage("You appear to be offline. You can type your answer below.");
      setShowTyping(true);
      return;
    }

    if (sttMode === "mock" && !forceRawBrowser) {
      // Simulate brief capture in mock mode so 0 Wispr credits are used during dev
      setRecording(true);
      return;
    }

    if (useBrowserEngine) {
      const win = window as unknown as {
        SpeechRecognition?: new () => SpeechRecLike;
        webkitSpeechRecognition?: new () => SpeechRecLike;
      };
      const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
      if (!SpeechRec) {
        setStatusMessage("Browser speech recognition is unavailable. Please type your answer below.");
        setShowTyping(true);
        return;
      }

      try {
        const rec = new SpeechRec();
        rec.lang = bcp47;
        rec.continuous = true;
        rec.interimResults = true;
        rec.onresult = (event) => {
          let finalAdd = "";
          let interimText = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i];
            if (!res) continue;
            const piece = res[0]?.transcript ?? "";
            if (res.isFinal) finalAdd += piece + " ";
            else interimText += piece;
          }
          if (finalAdd.trim()) setTranscript((prev) => `${prev} ${finalAdd}`.trim());
          setInterim(interimText);
        };
        rec.onerror = (event) => {
          setRecording(false);
          setInterim("");
          if (event.error === "not-allowed" || event.error === "service-not-allowed") {
            setStatusMessage("Microphone access was denied. Allow permission or type below.");
            setShowTyping(true);
          } else if (event.error === "no-speech") {
            setStatusMessage("No speech detected. Tap the mic and speak clearly.");
          } else {
            setStatusMessage("Audio was unclear. Please retry or type below.");
            setShowTyping(true);
          }
        };
        rec.onend = () => {
          setRecording(false);
          setInterim("");
        };
        recRef.current = rec;
        rec.start();
        setRecording(true);
      } catch {
        setStatusMessage("Could not start microphone. Please type your answer below.");
        setShowTyping(true);
      }
      return;
    }

    // Wispr Flow live WAV capture
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const ctx = new AudioContext();
      ctxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const processor = ctx.createScriptProcessor(4096, 1, 1);
      chunksRef.current = [];
      processor.onaudioprocess = (e) => {
        chunksRef.current.push(new Float32Array(e.inputBuffer.getChannelData(0)));
      };
      source.connect(processor);
      processor.connect(ctx.destination);
      setRecording(true);
    } catch {
      setStatusMessage("Microphone access denied or unavailable. Please type your answer below.");
      setShowTyping(true);
    }
  }

  async function stopRecording() {
    if (!recording) return;
    setRecording(false);
    setInterim("");

    if (sttMode === "mock" && !forceRawBrowser) {
      setTranscribing(true);
      try {
        const res = await fetch("/api/stt", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ audio: "MOCK_WAV", lang: langCode, dictionaryContext }),
        });
        const data = (await res.json()) as { text?: string };
        if (data.text) setTranscript((prev) => `${prev} ${data.text}`.trim());
      } finally {
        setTranscribing(false);
      }
      return;
    }

    if (useBrowserEngine) {
      recRef.current?.stop();
      return;
    }

    setTranscribing(true);
    try {
      const sampleRate = ctxRef.current?.sampleRate ?? 48000;
      streamRef.current?.getTracks().forEach((t) => t.stop());
      await ctxRef.current?.close();
      const chunks = chunksRef.current;
      const totalLen = chunks.reduce((s, c) => s + c.length, 0);
      if (totalLen < sampleRate * 0.3) {
        setStatusMessage("Recording was too short. Tap the mic and speak clearly.");
        setTranscribing(false);
        return;
      }
      const merged = new Float32Array(totalLen);
      let offset = 0;
      for (const c of chunks) {
        merged.set(c, offset);
        offset += c.length;
      }
      const base64Wav = encodeWav16k(merged, sampleRate);
      const res = await fetch("/api/stt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audio: base64Wav, lang: langCode, dictionaryContext }),
      });
      const data = (await res.json()) as { text?: string; error?: string };
      if (!res.ok || !data.text) {
        setStatusMessage(data.error || "Could not transcribe. Please retry or type below.");
        setShowTyping(true);
      } else {
        setTranscript((prev) => `${prev} ${data.text}`.trim());
      }
    } catch {
      setStatusMessage("Voice upload failed. Please retry or type below.");
      setShowTyping(true);
    } finally {
      setTranscribing(false);
    }
  }

  function handleConfirm() {
    const final = transcript.trim();
    if (!final) {
      setStatusMessage("Please speak or type your response first.");
      return;
    }
    const dur = Math.max(3, lastDurationRef.current);
    setTranscript("");
    setInterim("");
    setStatusMessage(null);
    onConfirmed(final, dur);
  }

  const displayText = `${transcript}${interim ? ` ${interim}` : ""}`.trim();
  const formattedTime = `${String(Math.floor(elapsedSec / 60)).padStart(2, "0")}:${String(
    elapsedSec % 60
  ).padStart(2, "0")}`;
  const waveBars = [12, 22, 16, 28, 18, 26, 14];

  return (
    <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-7 space-y-5 shadow-[0_14px_38px_-6px_rgba(15,23,42,0.06)]">
      <div className="bg-gradient-to-b from-slate-50/80 via-white to-amber-50/25 border border-slate-200/70 rounded-2xl py-6 px-4 flex flex-col items-center gap-3.5 shadow-xs">
        <button
          type="button"
          onClick={recording ? stopRecording : startRecording}
          disabled={disabled || transcribing}
          aria-pressed={recording}
          aria-label={recording ? "Stop recording" : "Tap microphone to speak"}
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/40 hover:scale-105 active:scale-95 shadow-md ${
            recording
              ? "bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/30 animate-pulse"
              : "bg-slate-900 hover:bg-slate-800 text-white shadow-slate-900/20"
          } disabled:opacity-50`}
        >
          {recording ? (
            <Square className="w-8 h-8" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Mic className="w-9 h-9" strokeWidth={2} aria-hidden="true" />
          )}
        </button>

        {recording && (
          <div className="flex items-center gap-1.5 h-7" aria-hidden="true">
            {waveBars.map((h, i) => (
              <motion.span
                key={i}
                className="w-1.5 rounded-full bg-amber-600"
                animate={
                  shouldReduceMotion
                    ? { height: h }
                    : { height: [8, h, 8] }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 0.7, repeat: Infinity, delay: i * 0.08 }
                }
                style={{ height: h }}
              />
            ))}
          </div>
        )}

        <p className="text-[15px] font-bold text-slate-900">
          {transcribing
            ? "Transcribing speech..."
            : recording
            ? `Recording (${formattedTime}) — Tap to stop`
            : "Tap microphone to speak"}
        </p>
      </div>

      {statusMessage && (
        <div role="alert" className="bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl p-3.5 text-[14px] font-medium shadow-xs">
          {statusMessage}
        </div>
      )}

      <div aria-live="polite" className="border border-slate-200/80 rounded-2xl p-4 min-h-[110px] bg-slate-50/50 shadow-inner">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[12px] font-bold uppercase tracking-wider text-slate-500">Confirmed transcript</span>
          <div className="flex items-center gap-1.5">
            {transcript && (
              <button
                type="button"
                onClick={() => {
                  setTranscript("");
                  setInterim("");
                }}
                className="min-h-[36px] px-3 rounded-xl text-[12px] font-semibold text-slate-600 hover:bg-slate-200/60 inline-flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowTyping((v) => !v)}
              className="min-h-[36px] px-3 rounded-xl text-[12px] font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-100 shadow-xs inline-flex items-center gap-1.5 transition-all"
            >
              <Keyboard className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
              <span>{showTyping ? "Done editing" : "Type / edit"}</span>
            </button>
          </div>
        </div>

        {showTyping ? (
          <div>
            <label htmlFor="voice-textarea" className="sr-only">
              Type or edit your transcript
            </label>
            <textarea
              id="voice-textarea"
              rows={3}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder={placeholder}
              className="w-full rounded-xl border border-slate-200 bg-white p-3 text-[15px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 shadow-xs"
            />
          </div>
        ) : (
          <p className="text-[15px] text-slate-800 font-medium whitespace-pre-wrap leading-relaxed">
            {displayText || <span className="text-slate-400 font-normal">{placeholder}</span>}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={handleConfirm}
        disabled={disabled || transcribing || !transcript.trim()}
        className="w-full min-h-[48px] rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 shadow-lg shadow-slate-900/15 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:shadow-none"
      >
        <span>{confirmLabel}</span>
        <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
}
