import type { SttAudioInput, SttProvider, SttResult } from "./types";

/**
 * BrowserProvider wraps the browser's native Web Speech API (SpeechRecognition /
 * webkitSpeechRecognition). Used as fallback on no key/rate limit/error AND as the
 * raw, uncleaned transcript source for the English Fluency Test.
 */
export class BrowserProvider implements SttProvider {
  async transcribe(_audio: SttAudioInput, _lang: string): Promise<SttResult> {
    throw new Error("BrowserProvider executes in the browser via Web Speech API.");
  }
}
