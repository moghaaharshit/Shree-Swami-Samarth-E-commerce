import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Razorpay keys are not set" },
        { status: 500 },
      );
    }

    const body = (await request.json()) as {
      amount?: unknown;
      receipt?: unknown;
      notes?: unknown;
    };
    const amount = Math.round(Number(body.amount));
    if (!Number.isFinite(amount) || amount < 1) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amount * 100,
        currency: "INR",
        receipt:
          typeof body.receipt === "string" && body.receipt.trim()
            ? body.receipt.trim().slice(0, 40)
            : undefined,
        notes:
          body.notes && typeof body.notes === "object"
            ? (body.notes as Record<string, string>)
            : undefined,
      }),
    });
    const data = (await res.json()) as {
      id?: string;
      amount?: number;
      currency?: string;
      error?: { description?: string };
    };
    if (!res.ok || !data.id) {
      console.error("Razorpay order failed", data);
      return NextResponse.json(
        {
          error:
            data.error?.description || "Could not start the payment. Try again.",
        },
        { status: 502 },
      );
    }
    return NextResponse.json({
      keyId,
      orderId: data.id,
      amount: data.amount,
      currency: data.currency ?? "INR",
    });
  } catch (err) {
    console.error("Razorpay order API error", err);
    return NextResponse.json(
      { error: "Could not start the payment" },
      { status: 500 },
    );
  }
}
