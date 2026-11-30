import { NextResponse } from "next/server";
import {
  getLaunchLangCode,
  getLlmMode,
  getSttMode,
  getSttProviderName,
  SUPPORTED_LANGUAGES,
} from "@/lib/config";

export async function GET() {
  return NextResponse.json({
    sttProvider: getSttProviderName(),
    sttMode: getSttMode(),
    llmMode: getLlmMode(),
    launchLang: getLaunchLangCode(),
    languages: SUPPORTED_LANGUAGES,
  });
}
