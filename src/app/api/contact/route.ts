import { Resend } from "resend";
import { NextRequest } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json();

    // Basic validation
    if (!name || !email || !subject || !message) {
      return Response.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;
    if (!receiverEmail) {
      console.error("CONTACT_RECEIVER_EMAIL is not set.");
      return Response.json(
        { error: "Server configuration error." },
        { status: 500 }
      );
    }

    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [receiverEmail],
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #e2e8f0; border-radius: 16px; overflow: hidden;">
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #334155 0%, #1e293b 100%); padding: 32px 40px;">
            <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #f1f5f9; letter-spacing: -0.5px;">
              📬 New Portfolio Message
            </h1>
            <p style="margin: 6px 0 0; color: #94a3b8; font-size: 13px;">
              Someone reached out through your contact form
            </p>
          </div>

          <!-- Body -->
          <div style="padding: 32px 40px; background: #111111;">

            <!-- Sender Info -->
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 28px;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #1e293b; width: 110px;">
                  <span style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #64748b;">From</span>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #1e293b; font-size: 14px; font-weight: 600; color: #e2e8f0;">
                  ${name}
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #1e293b;">
                  <span style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #64748b;">Email</span>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #1e293b; font-size: 14px; color: #94a3b8;">
                  <a href="mailto:${email}" style="color: #94a3b8; text-decoration: none;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0;">
                  <span style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #64748b;">Subject</span>
                </td>
                <td style="padding: 12px 0; font-size: 14px; font-weight: 600; color: #e2e8f0;">
                  ${subject}
                </td>
              </tr>
            </table>

            <!-- Message -->
            <div>
              <p style="margin: 0 0 12px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #64748b;">Message</p>
              <div style="background: #1a1a1a; border: 1px solid #1e293b; border-radius: 12px; padding: 20px 24px;">
                <p style="margin: 0; font-size: 14px; line-height: 1.75; color: #cbd5e1; white-space: pre-wrap;">${message}</p>
              </div>
            </div>

            <!-- Reply CTA -->
            <div style="margin-top: 28px; text-align: center;">
              <a
                href="mailto:${email}?subject=Re: ${subject}"
                style="display: inline-block; background: linear-gradient(135deg, #e2e8f0, #94a3b8); color: #0a0a0a; font-size: 13px; font-weight: 700; text-decoration: none; padding: 12px 28px; border-radius: 8px; letter-spacing: 0.5px;"
              >
                Reply to ${name}
              </a>
            </div>
          </div>

          <!-- Footer -->
          <div style="padding: 20px 40px; background: #0a0a0a; border-top: 1px solid #1e293b; text-align: center;">
            <p style="margin: 0; font-size: 11px; color: #475569;">
              Sent via your Portfolio Contact Form
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json(
        { error: "Failed to send email. Please try again." },
        { status: 500 }
      );
    }

    return Response.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Unexpected error in /api/contact:", err);
    return Response.json({ error: "Internal server error." }, { status: 500 });
  }
}
