import { NextResponse } from "next/server";
import { z } from "zod";
import { getSttMode, getSttProviderName } from "@/lib/config";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { WisprFlowProvider } from "@/lib/stt";

const SttBodySchema = z.object({
  audio: z.string().min(4),
  lang: z.string().min(2).max(10).default("te"),
  dictionaryContext: z.array(z.string()).optional(),
});

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`stt:${ip}`, 30, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many voice requests. Please wait a few seconds." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();
    const parsed = SttBodySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Audio could not be read. Please retry or type your answer." },
        { status: 400 }
      );
    }

    if (getSttProviderName() === "browser" && getSttMode() === "live") {
      return NextResponse.json(
        { fallbackToBrowser: true, error: "Using browser speech recognition." },
        { status: 200 }
      );
    }

    const provider = new WisprFlowProvider();
    const result = await provider.transcribe(
      {
        base64Wav: parsed.data.audio,
        dictionaryContext: parsed.data.dictionaryContext,
      },
      parsed.data.lang
    );

    if (!result.text) {
      return NextResponse.json(
        { error: "No speech was heard. Please try again in a quieter place." },
        { status: 422 }
      );
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error("STT route error:", err);
    return NextResponse.json(
      {
        fallbackToBrowser: true,
        error: "Voice service is unavailable right now. You can use browser mic or type below.",
      },
      { status: 503 }
    );
  }
}
