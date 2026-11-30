export interface LanguageOption {
  code: string;
  label: string;
  nativeLabel: string;
  bcp47: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు", bcp47: "te-IN" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", bcp47: "hi-IN" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்", bcp47: "ta-IN" },
  { code: "kn", label: "Kannada", nativeLabel: "ಕನ್ನಡ", bcp47: "kn-IN" },
  { code: "mr", label: "Marathi", nativeLabel: "मराठी", bcp47: "mr-IN" },
  { code: "bn", label: "Bengali", nativeLabel: "বাংলা", bcp47: "bn-IN" },
  { code: "en", label: "English", nativeLabel: "English", bcp47: "en-IN" },
];

export const EXPERIENCE_LEVELS = [
  "Fresher",
  "1-2 Years Experience",
  "Career Switcher",
] as const;

export function getLaunchLangCode(): string {
  return (process.env.LAUNCH_LANG || "te").trim().toLowerCase();
}

export function getBcp47ForLang(code: string): string {
  return (
    SUPPORTED_LANGUAGES.find((l) => l.code === code)?.bcp47 ??
    (code === "en" ? "en-IN" : `${code}-IN`)
  );
}

export function getSttProviderName(): "wispr" | "browser" {
  return (process.env.STT_PROVIDER || "wispr").trim().toLowerCase() === "browser"
    ? "browser"
    : "wispr";
}

export function getSttMode(): "mock" | "live" {
  return (process.env.STT_MODE || "mock").trim().toLowerCase() === "live"
    ? "live"
    : "mock";
}

export function getLlmMode(): "mock" | "live" {
  return (process.env.LLM_MODE || "mock").trim().toLowerCase() === "live"
    ? "live"
    : "mock";
}
