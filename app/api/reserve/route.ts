import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const { name, email, device, skipped, credit, deposit, unit } = body as {
    name?: string;
    email?: string;
    device?: string;
    skipped?: number;
    credit?: number;
    deposit?: number;
    unit?: number;
  };
  if (!name || !email) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  console.log("[reserve]", {
    at: new Date().toISOString(),
    name,
    email,
    device,
    skipped,
    credit,
    deposit,
    unit,
  });
  return NextResponse.json({ ok: true });
}
