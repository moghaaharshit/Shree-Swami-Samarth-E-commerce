import { NextResponse } from "next/server";
import { logoutWhatsApp } from "@/lib/whatsapp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const state = await logoutWhatsApp();
    return NextResponse.json(state);
  } catch (err) {
    console.error("WhatsApp logout API error", err);
    return NextResponse.json(
      { error: "Could not disconnect WhatsApp" },
      { status: 500 },
    );
  }
}
