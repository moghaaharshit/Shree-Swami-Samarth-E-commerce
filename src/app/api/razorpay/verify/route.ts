import crypto from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return NextResponse.json(
        { verified: false, error: "Razorpay keys are not set" },
        { status: 500 },
      );
    }
    const body = (await request.json()) as {
      razorpay_order_id?: unknown;
      razorpay_payment_id?: unknown;
      razorpay_signature?: unknown;
    };
    const orderId =
      typeof body.razorpay_order_id === "string"
        ? body.razorpay_order_id
        : "";
    const paymentId =
      typeof body.razorpay_payment_id === "string"
        ? body.razorpay_payment_id
        : "";
    const signature =
      typeof body.razorpay_signature === "string"
        ? body.razorpay_signature
        : "";
    if (!orderId || !paymentId || !signature) {
      return NextResponse.json({ verified: false }, { status: 400 });
    }

    const expected = crypto
      .createHmac("sha256", keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");
    const expectedBuf = Buffer.from(expected);
    const signatureBuf = Buffer.from(signature);
    const valid =
      expectedBuf.length === signatureBuf.length &&
      crypto.timingSafeEqual(expectedBuf, signatureBuf);

    if (!valid) {
      console.error("Razorpay signature mismatch", orderId, paymentId);
      return NextResponse.json({ verified: false }, { status: 400 });
    }
    return NextResponse.json({ verified: true });
  } catch (err) {
    console.error("Razorpay verify API error", err);
    return NextResponse.json({ verified: false }, { status: 500 });
  }
}
