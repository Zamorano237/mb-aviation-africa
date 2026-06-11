import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("[MBAviation Africa] Contact form submission:", body);

    // TODO: integrate Resend / SMTP → africa@mbaviation.eu
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
