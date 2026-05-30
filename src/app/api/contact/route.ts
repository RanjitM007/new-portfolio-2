import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/constants";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";

interface ContactBody {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  botcheck?: string;
}

export async function POST(request: Request) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    return NextResponse.json(
      { success: false, message: "Contact form is not configured." },
      { status: 500 }
    );
  }

  let body: ContactBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request." },
      { status: 400 }
    );
  }

  if (body.botcheck) {
    return NextResponse.json({ success: true });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();
  const subject = body.subject?.trim();
  const message = body.message?.trim();

  if (!name || !email || !subject || !message) {
    return NextResponse.json(
      { success: false, message: "All fields are required." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { success: false, message: "Invalid email address." },
      { status: 400 }
    );
  }

  const res = await fetch(WEB3FORMS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      name,
      email,
      subject,
      message,
      from_name: `${SITE_CONFIG.name} Portfolio`,
      replyto: email,
    }),
  });

  const data = (await res.json()) as { success?: boolean; message?: string };

  if (!res.ok || !data.success) {
    return NextResponse.json(
      {
        success: false,
        message: data.message || "Failed to send message. Please try again.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true, message: data.message });
}
