import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body?.email === "string" ? body.email.trim() : "";

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Hook in Resend / ConvertKit / Mailchimp here using process.env.RESEND_API_KEY
    return NextResponse.json({
      ok: true,
      message: `Welcome home! Your 3 complimentary 4K Abrantépa moments are queued for ${email}.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process request right now." },
      { status: 500 }
    );
  }
}
