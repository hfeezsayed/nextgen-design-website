
import nodemailer from "nodemailer";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_PASS?.replace(/\s/g, "");

    // Safe diagnostic: never log actual credentials
    console.info("[send-contact] Gmail environment check:", {
      hasGmailUser: Boolean(gmailUser),
      hasGmailPass: Boolean(gmailPass),
    });

    if (!gmailUser || !gmailPass) {
      console.error("[send-contact] Gmail credentials are missing.");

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
    });

    console.info("[send-contact] Attempting to send email.");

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

    console.info("[send-contact] Email sent successfully.");

    return Response.json({ success: true });

  } catch (error) {
    const err = error as Error & {
      code?: string;
      command?: string;
      responseCode?: number;
    };

    console.error("[send-contact] Email error:", {
      name: err.name,
      message: err.message,
      code: err.code,
      command: err.command,
      responseCode: err.responseCode,
    });

    return Response.json(
      { success: false, message: "Unable to send email" },
      { status: 500 }
    );
  }
}
