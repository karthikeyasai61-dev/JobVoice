import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { text, voiceId } = (await req.json()) as { text?: string; voiceId?: string };

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ fallback: true, message: "ElevenLabs API key not configured" }, { status: 200 });
    }

    // Default to George ("JBFqnCBsd6RMkjVDRZzb")
    const selectedVoice = voiceId || process.env.ELEVENLABS_VOICE_ID || "JBFqnCBsd6RMkjVDRZzb";

    // Call ElevenLabs Turbo v2.5 endpoint
    const url = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(selectedVoice)}`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: text.slice(0, 1000), // Cap length for safety
        model_id: "eleven_turbo_v2_5",
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.8,
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.warn("ElevenLabs TTS error:", response.status, errText);
      return NextResponse.json(
        { fallback: true, error: "ElevenLabs TTS returned error, using fallback" },
        { status: 200 }
      );
    }

    const audioBuffer = await response.arrayBuffer();

    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (error) {
    console.error("TTS Route Exception:", error);
    return NextResponse.json(
      { fallback: true, error: "Internal TTS exception, fallback to browser speech" },
      { status: 200 }
    );
  }
}
