
export const runtime = "nodejs";

import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_PASS?.replace(/\s/g, "");

    if (!gmailUser || !gmailPass) {
      console.error("Gmail credentials are missing.");

      return Response.json(
        { success: false, message: "Email configuration error" },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },

      // TEMPORARY LOCAL TEST ONLY
      // Do not deploy this TLS setting to production.
      tls: {
        rejectUnauthorized: false,
      },
    });

    await transporter.sendMail({
      from: `"NextGen Design" <${gmailUser}>`,
      to: gmailUser,
      replyTo: data.email,
      subject: "New Lead Received - NextGen Design",
      text: `
Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email}
City: ${data.city}
Service: ${data.service}
Message: ${data.message}
      `,
    });

    return Response.json({ success: true });

  } catch (error) {
    console.error("Email error:", error);

    return Response.json(
      { success: false, message: "Unable to send email" },
      { status: 500 }
    );
  }
}
