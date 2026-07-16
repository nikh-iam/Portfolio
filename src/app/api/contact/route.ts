import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

const RECIPIENT_EMAIL = process.env.NEXT_PUBLIC_RECIPIENT_EMAIL || 'example@gmail.com';

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    // Validate inputs
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    const result = await resend.emails.send({
      from: 'My Portfolio <onboarding@resend.dev>',
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `New Portfolio Message - ${name}`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Portfolio Contact</title>
</head>

<body
  style="
    margin:0;
    padding:0;
    background:#05060a;
    font-family:Inter,Arial,sans-serif;
    color:#ffffff;
  "
>
  <table
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="
      background:
        linear-gradient(rgba(124,92,252,0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(124,92,252,0.05) 1px, transparent 1px),
        #05060a;
      background-size: 42px 42px;
      padding:40px 20px;
    "
  >
    <tr>
      <td align="center">

        <!-- MAIN CONTAINER -->
        <table
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="
            max-width:700px;
            background:linear-gradient(
              135deg,
              rgba(18,18,28,0.98),
              rgba(10,10,18,0.98)
            );
            border:1px solid rgba(124,92,252,0.18);
            border-radius:28px;
            overflow:hidden;
            box-shadow:
              0 0 0 1px rgba(124,92,252,0.08),
              0 20px 80px rgba(0,0,0,0.65);
          "
        >

          <!-- HEADER -->
          <tr>
            <td
              style="
                padding:32px 40px 24px;
                border-bottom:1px solid rgba(255,255,255,0.06);
              "
            >
              <table width="100%">
                <tr>
                  <td valign="middle">

                    <!-- LOGO -->
                    <div
                      style="
                        display:inline-block;
                        padding:10px 16px;
                        border-radius:999px;
                        background:rgba(124,92,252,0.12);
                        border:1px solid rgba(124,92,252,0.25);
                        margin-bottom:18px;
                      "
                    >
                      <span
                        style="
                          color:#7c5cfc;
                          font-size:14px;
                          font-weight:700;
                          letter-spacing:0.12em;
                          text-transform:uppercase;
                        "
                      >
                        My Portfolio
                      </span>
                    </div>

                    <h1
                      style="
                        margin:0;
                        font-size:34px;
                        line-height:1.2;
                        font-weight:800;
                        color:#ffffff;
                      "
                    >
                      New Contact Message
                    </h1>

                    <p
                      style="
                        margin:14px 0 0;
                        color:#9ca3af;
                        font-size:15px;
                        line-height:1.7;
                      "
                    >
                      Someone reached out through your portfolio website.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CONTENT -->
          <tr>
            <td style="padding:40px;">

              <!-- INFO CARD -->
              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  background:
                    linear-gradient(
                      135deg,
                      rgba(124,92,252,0.08),
                      rgba(0,212,170,0.04)
                    );
                  border:1px solid rgba(255,255,255,0.06);
                  border-radius:22px;
                  overflow:hidden;
                "
              >

                <!-- NAME -->
                <tr>
                  <td
                    style="
                      padding:24px 28px;
                      border-bottom:1px solid rgba(255,255,255,0.06);
                    "
                  >
                    <p
                      style="
                        margin:0 0 8px;
                        color:#00d4aa;
                        font-size:12px;
                        letter-spacing:0.16em;
                        text-transform:uppercase;
                        font-weight:700;
                      "
                    >
                      Name
                    </p>

                    <p
                      style="
                        margin:0;
                        color:#ffffff;
                        font-size:20px;
                        font-weight:700;
                      "
                    >
                      ${safeName}
                    </p>
                  </td>
                </tr>

                <!-- EMAIL -->
                <tr>
                  <td
                    style="
                      padding:24px 28px;
                      border-bottom:1px solid rgba(255,255,255,0.06);
                    "
                  >
                    <p
                      style="
                        margin:0 0 8px;
                        color:#00d4aa;
                        font-size:12px;
                        letter-spacing:0.16em;
                        text-transform:uppercase;
                        font-weight:700;
                      "
                    >
                      Email
                    </p>

                    <a
                      href="mailto:${safeEmail}"
                      style="
                        color:#7c5cfc;
                        text-decoration:none;
                        font-size:18px;
                        font-weight:600;
                      "
                    >
                      ${safeEmail}
                    </a>
                  </td>
                </tr>

                <!-- MESSAGE -->
                <tr>
                  <td style="padding:28px;">
                    <p
                      style="
                        margin:0 0 12px;
                        color:#00d4aa;
                        font-size:12px;
                        letter-spacing:0.16em;
                        text-transform:uppercase;
                        font-weight:700;
                      "
                    >
                      Message
                    </p>

                    <div
                      style="
                        color:#d1d5db;
                        font-size:16px;
                        line-height:1.9;
                        white-space:pre-wrap;
                      "
                    >
                      ${safeMessage}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- FOOTER -->
              <div
                style="
                  margin-top:28px;
                  padding-top:24px;
                  border-top:1px solid rgba(255,255,255,0.06);
                "
              >
                <p
                  style="
                    margin:0;
                    color:#6b7280;
                    font-size:13px;
                    line-height:1.7;
                  "
                >
                  Sent from your portfolio contact form.
                </p>

                <p
                  style="
                    margin:8px 0 0;
                    color:#4b5563;
                    font-size:12px;
                  "
                >
                  &copy; ${new Date().getFullYear()} Nikhil A Mathew
                </p>
              </div>

            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>
</body>
</html>
      `,
    });

    if (result.error) {
      console.error('Resend error:', result.error);

      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Email sent successfully',
        id: result.data?.id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('API error:', error);

    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// Escape HTML
function escapeHtml(text: string): string {
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };

  return text.replace(/[&<>"']/g, (m) => map[m]);
}
