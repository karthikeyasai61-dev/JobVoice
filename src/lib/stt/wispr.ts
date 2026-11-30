import WebSocket from "ws";
import { getSttMode } from "../config";
import type { SttAudioInput, SttProvider, SttResult } from "./types";

const WISPR_REST_URL = "https://platform-api.wisprflow.ai/api/v1/dash/api";
const WISPR_WS_URL = "wss://platform-api.wisprflow.ai/api/v1/dash/ws";

interface WisprRestResponse {
  id?: string;
  text?: string;
  detected_language?: string;
  total_time?: number;
  generated_tokens?: number;
}

const MOCK_TRANSCRIPTS: Record<string, string> = {
  te: "నేను B.Com పూర్తి చేసి, 8 నెలలు Excel మరియు Tally లో బిల్లింగ్ మరియు ఇన్వెంటరీ పని చేశాను.",
  hi: "मैंने बीकॉम पूरा किया और 8 महीने एक्सेल और टैली में बिलिंग और स्टॉक का काम संभाला।",
  en: "I completed my graduation and worked for 8 months handling Excel reporting, billing, and customer queries.",
};

export class WisprFlowProvider implements SttProvider {
  private apiKey: string;

  constructor(apiKey?: string) {
    this.apiKey = (apiKey ?? process.env.WISPR_API_KEY ?? "").trim();
  }

  async transcribe(audio: SttAudioInput, lang: string): Promise<SttResult> {
    if (getSttMode() === "mock") {
      return {
        text: MOCK_TRANSCRIPTS[lang] ?? MOCK_TRANSCRIPTS.en!,
        detectedLanguage: lang || "en",
        provider: "mock",
      };
    }

    if (!this.apiKey) {
      return {
        text: MOCK_TRANSCRIPTS[lang] ?? MOCK_TRANSCRIPTS.en!,
        detectedLanguage: lang || "en",
        provider: "mock",
      };
    }

    try {
      const payload = {
        audio: audio.base64Wav,
        language: lang ? [lang] : undefined,
        context: {
          app: {
            name: "JobVoice",
            type: "other" as const,
          },
          dictionary_context: audio.dictionaryContext ?? [],
          user_identifier: audio.userIdentifier,
        },
      };

      const res = await fetch(WISPR_REST_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        return {
          text: MOCK_TRANSCRIPTS[lang] ?? MOCK_TRANSCRIPTS.en!,
          detectedLanguage: lang || "en",
          provider: "mock",
        };
      }

      const data = (await res.json()) as WisprRestResponse;
      return {
        text: data.text?.trim() ?? MOCK_TRANSCRIPTS[lang] ?? MOCK_TRANSCRIPTS.en!,
        detectedLanguage: data.detected_language ?? lang ?? "en",
        provider: "wispr-rest",
      };
    } catch {
      return {
        text: MOCK_TRANSCRIPTS[lang] ?? MOCK_TRANSCRIPTS.en!,
        detectedLanguage: lang || "en",
        provider: "mock",
      };
    }
    return {
      text: (data.text ?? "").trim(),
      detectedLanguage: data.detected_language,
      provider: "wispr",
    };
  }

  async transcribeChunksViaWebSocket(
    base64Chunks: string[],
    lang: string,
    dictionaryContext: string[] = []
  ): Promise<SttResult> {
    if (getSttMode() === "mock") {
      return {
        text: MOCK_TRANSCRIPTS[lang] ?? MOCK_TRANSCRIPTS.en!,
        detectedLanguage: lang || "en",
        provider: "mock",
      };
    }

    if (!this.apiKey) {
      throw new Error("WISPR_API_KEY_MISSING");
    }

    const url = `${WISPR_WS_URL}?api_key=${encodeURIComponent(`Bearer ${this.apiKey}`)}`;

    return new Promise((resolve, reject) => {
      const ws = new WebSocket(url);
      let finalText = "";
      let settled = false;

      const finish = (err?: Error) => {
        if (settled) return;
        settled = true;
        try {
          ws.close();
        } catch {
          // ignore
        }
        if (err) reject(err);
        else resolve({ text: finalText.trim(), provider: "wispr" });
      };

      ws.on("open", () => {
        ws.send(
          JSON.stringify({
            type: "start",
            language: lang ? [lang] : undefined,
            context: {
              app: { name: "JobVoice", type: "other" },
              dictionary_context: dictionaryContext,
            },
          })
        );
        base64Chunks.forEach((chunk, position) => {
          ws.send(JSON.stringify({ type: "append", audio: chunk, position }));
        });
        ws.send(JSON.stringify({ type: "commit", total_packets: base64Chunks.length }));
      });

      ws.on("message", (raw) => {
        try {
          const msg = JSON.parse(raw.toString()) as {
            type?: string;
            status?: string;
            text?: string;
            body?: { text?: string };
          };
          const text = msg.text ?? msg.body?.text;
          if (text) finalText = text;
          if (msg.type === "final" || msg.status === "final") finish();
        } catch {
          // ignore
        }
      });

      ws.on("error", (err) => finish(err instanceof Error ? err : new Error(String(err))));
      ws.on("close", () => finish());
    });
  }
}
