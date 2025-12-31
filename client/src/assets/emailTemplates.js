export const EMAIL_VERIFY_TEMPLATE = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Email Verification</title>
</head>

<body style="margin:0;padding:0;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;">
  <div style="padding:40px 0;">
    <div style="max-width:520px;margin:auto;background:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 10px 25px rgba(0,0,0,0.08);">

      <div style="background:linear-gradient(135deg,#4f46e5,#7c3aed);padding:24px;text-align:center;color:#ffffff;">
        <h1 style="margin:0;font-size:22px;">Email Verification</h1>
      </div>

      <div style="padding:32px 28px;color:#1f2937;font-size:14px;line-height:1.6;">
        <p>Hello 👋,</p>

        <p>
          Please verify your email
          <strong>{{email}}</strong> using the OTP below.
        </p>

        <div style="margin:24px 0;text-align:center;">
          <div style="display:inline-block;background:#eef2ff;color:#4f46e5;
          font-size:28px;letter-spacing:6px;padding:14px 24px;
          border-radius:10px;font-weight:bold;">
            {{otp}}
          </div>
        </div>

        <p style="color:#6b7280;font-size:13px;">
          This OTP is valid for a limited time.
        </p>

        <p>Thanks,<br/><strong>MERN Auth Team</strong></p>
      </div>

      <div style="border-top:1px solid #e5e7eb;padding:16px;text-align:center;font-size:12px;color:#9ca3af;">
        © 2025 MERN Auth • Made with ❤️ by Krishna
      </div>

    </div>
  </div>
</body>
</html>
`;
