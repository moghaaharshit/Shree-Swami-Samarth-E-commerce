import { NextResponse } from "next/server";
import { startWhatsApp } from "@/lib/whatsapp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function POST(request: Request) {
  try {
    let restart = false;
    try {
      const body = (await request.json()) as { restart?: unknown };
      restart = body?.restart === true;
    } catch {}
    const state = await startWhatsApp({ restart, waitForQrMs: 15000 });
    return NextResponse.json(state);
  } catch (err) {
    console.error("WhatsApp connect API error", err);
    return NextResponse.json(
      { error: "Could not start WhatsApp" },
      { status: 500 },
    );
  }
}
