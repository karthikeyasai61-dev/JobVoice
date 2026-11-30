export interface SttAudioInput {
  /** Base64-encoded 16kHz 16-bit mono PCM WAV audio */
  base64Wav: string;
  /** Optional vocabulary hints */
  dictionaryContext?: string[];
  /** Optional speaker identifier */
  userIdentifier?: string;
}

export interface SttResult {
  text: string;
  detectedLanguage?: string;
  provider: "wispr" | "browser" | "mock";
}

export interface SttProvider {
  transcribe(audio: SttAudioInput, lang: string): Promise<SttResult>;
}
