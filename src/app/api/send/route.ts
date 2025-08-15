import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, region } = body;

  await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: 'balaji.sivakumar@gmail.com',
    subject: 'New Demo Request',
    html: `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Region:</strong> ${region}</p>
    `
  });

  return NextResponse.json({ success: true });
}
