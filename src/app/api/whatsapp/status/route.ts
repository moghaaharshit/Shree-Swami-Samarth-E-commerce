import { NextResponse } from "next/server";
import { getWhatsAppState } from "@/lib/whatsapp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(getWhatsAppState());
}
