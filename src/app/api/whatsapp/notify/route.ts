import { NextResponse } from "next/server";
import { sendOrderNotification, type WhatsAppOrderPayload } from "@/lib/whatsapp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<WhatsAppOrderPayload>;
    if (
      !body ||
      typeof body.orderId !== "string" ||
      !body.customer ||
      typeof body.customer.fullName !== "string" ||
      typeof body.customer.phone !== "string" ||
      typeof body.customer.address !== "string" ||
      !Array.isArray(body.items) ||
      typeof body.total !== "number"
    ) {
      return NextResponse.json({ error: "Invalid order data" }, { status: 400 });
    }
    const payload: WhatsAppOrderPayload = {
      orderId: body.orderId,
      customer: {
        fullName: body.customer.fullName,
        phone: body.customer.phone,
        address: body.customer.address,
      },
      items: body.items.map((it) => ({
        name: String(it?.name ?? ""),
        variantLabel: String(it?.variantLabel ?? ""),
        qty: Number(it?.qty ?? 0),
        lineTotal: Number(it?.lineTotal ?? 0),
      })),
      total: body.total,
      paymentMethod: body.paymentMethod === "online" ? "online" : "cod",
      locationLink:
        typeof body.locationLink === "string" ? body.locationLink : undefined,
    };
    const result = await sendOrderNotification(payload);
    return NextResponse.json(result);
  } catch (err) {
    console.error("WhatsApp notify API error", err);
    return NextResponse.json({ sent: false }, { status: 500 });
  }
}
