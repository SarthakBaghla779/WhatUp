export function getHTMLForDocumentExpired(doc) {
    const expiredDocumentTemplate = `<!doctype html>
<html>
  <body style="margin:0; padding:0; background:#f4f6f8; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f8; padding:20px 0;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0"
                 style="background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 2px 6px rgba(0,0,0,0.05);">
            <!-- Header -->
            <tr>
              <td style="background:#0b5cff; padding:20px;">
                <h2 style="margin:0; color:#ffffff; font-size:20px; font-weight:700;">
                    Your document has expired
                </h2>
              </td>
            </tr>
            <!-- Body -->
            <tr>
              <td style="padding:25px;">
                <h1 style="margin:0 0 10px 0; color:#111827; font-size:22px;">
                    Hi {First Name},
                </h1>
 
           <p style="margin:0 0 16px 0; color:#4b5563; font-size:15px; line-height:1.5;">
             We wanted to inform you that your document has expired and is no longer accessible to you or any recipients.
                </p>
                 <p style="margin:0 0 16px 0; color:#4b5563; font-size:15px; line-height:1.5;">
                The document was automatically marked as expired after 14 days of pending signatures. If you still need this document signed, you’ll need to create a new signing request and resend it to your recipients.
 
                </p>
 
                   <p style="margin:0 0 16px 0; color:#4b5563; font-size:15px; line-height:1.5;">
               For security and privacy, expired documents cannot be recovered or accessed by anyone.
 
                </p>
                   <p style="margin:0 0 16px 0; color:#4b5563; font-size:15px; line-height:1.5;">
               If you notice anything unusual or did not initiate this request, please contact our support team immediately.
 
                </p>
 
                <p style="margin:0 0 16px 0; color:#4b5563; font-size:15px; line-height:1.5;">
                  Thank you for using <strong>SignODoc</strong> for secure and reliable document workflows.
                </p>
 
                      <p style="margin:0 0 16px 0; color:#4b5563; font-size:15px; line-height:1.5;">
                  Thank you for using <strong>SignODoc</strong> for secure and reliable document workflows.
                </p>
 
 
                 <p>Warm regards,
<br>
              The SignODoc Team</p>
 
 
              </td>
            </tr>
 
            <!-- Footer -->
               <tr>
              <td style="font-size:14px; color:#777777; text-align:center; line-height:1.5;">
                <p style="margin:0;">Support: <a href="mailto:support@signodoc.com" style="color:#0073e6; text-decoration:none;">support@signodoc.com</a></p>
                <p style="margin:5px 0;">
                  <a href="https://signodoc.com/privacy" style="color:#0073e6; text-decoration:none;">Privacy Policy</a> |
                  <a href="https://signodoc.com/terms" style="color:#0073e6; text-decoration:none;">Terms of Service</a>
                </p>
                <p style="margin:10px 0 0 0;">© {Year} SignODoc. All rights reserved.</p>
              </td>
            </tr>
         
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;

    const html = expiredDocumentTemplate
        .replace(/{{documentName}}/g, doc?.Name)
        .replace(
            /{{expiredAt}}/g,
            moment(doc?.ExpiryDate?.iso).format("DD/MM/YYYY"),
        )
        .replace(/{{supportEmail}}/g, "signodoc@invedus.com")
        .replace(/{{currentYear}}/g, new Date().getFullYear());
    return html;
}

export function getHTMLForDocumentExpiry(user, doc) {
    let navigatedURL = "";

    if (doc?.SentToOthers) {
        const payload = `${doc._id}/${user?.Email}/${user?.objectId}`;
        const encodedBase64 = Buffer.from(payload).toString("base64");

        navigatedURL = `${process.env.CLIENT_URL}/login/${encodedBase64}`;
    } else {
        navigatedURL = process.env.CLIENT_URL;
    }

    return `
    <p>Hi ${user?.Name || user?.name || ""},</p>
    <p>This is a friendly reminder to sign the document <b>${doc?.Name}</b>.</p>
 
    <p><b>Expiry Date:</b>
      ${new Date(doc?.ExpiryDate).toLocaleString("en-IN", { timeZone: TIMEZONE })}
    </p>
    <p><a href="${navigatedURL}" style="color:#1a73e8;">Click here to sign the document</a></p>
    <p>This reminder is sent because the document is still pending and will expire soon.</p>
    <p>If you’ve already signed, please ignore this email.</p>
    <p>Regards,<br/>SignoDoc Team</p>
  `;
}

export function getHTMLData(data) {
    return `<html>  
<head>
  <meta http-equiv='Content-Type' content='text/html; charset=UTF-8' />
</head>
<body style="font-family: Arial, sans-serif; padding: 8px; margin:0;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="margin: auto;">
          <tr>
            <td style="padding: 20px;">
 
              <!-- Intro -->
              <p style="margin-top: 20px; font-size: 14px; line-height: 1.6; margin: 0;">
                Hello <strong>${data?.Name}</strong>,
              </p>
 
              <!-- Expiry Notice -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="background-color: #3949AB; color: #ffffff; border-radius: 4px; padding: 14px; font-size: 15px; word-spacing: 2px; text-align: center;">
                    We wanted to let you know that your ${data?.planDetails?.planCode} plan has been expired.
                  </td>
                </tr>
              </table>
 
              <p style="font-size: 14px; line-height: 1.6; color: #333; margin-top: 15px; margin: 0;">
                Don’t miss out — renew today to restore full access to all features.
              </p>
 
              <!-- Benefits -->
              <p style="font-size: 14px; line-height: 1.6; margin-top: 20px; margin: 0;">
                By renewing your plan, you’ll continue to enjoy:
              </p>
 
              <ul style="font-size: 14px; line-height: 1.8; color: #333; padding-left: 20px; margin: 0; list-style: disc;">
                <li style="margin-bottom: 10px;">
                  ✔ <strong>Unlimited document signing</strong> – send and sign without limits
                </li>
                <li style="margin-bottom: 10px;">
                  ✔ <strong>Advanced security</strong> – encrypted, legally binding documents
                </li>
                <li style="margin-bottom: 10px;">
                  ✔ <strong>Priority support</strong> – faster help whenever you need it
                </li>
              </ul>
 
           
              <!-- CTA Button using table for better Outlook compatibility -->
 
       <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top: 30px; margin-bottom: 30px;">
       <tr>
      <td align="center" style="text-align: center;">
      <!-- Use a nested table to make the background + border-radius more reliable -->
      <table cellpadding="0" cellspacing="0" border="0" style="display: inline-block; background-color: #3949AB; border-radius: 4px;">
        <tr>
          <td align="center" style="padding: 12px 24px;">
            <a href="https://signodocfrontend-9ul9p.ondigitalocean.app/subscription" target="_blank"
               style="font-size: 16px; color: #ffffff; text-decoration: none; font-weight: bold; display: inline-block; border-radius: 4px;">
              View All Plans
            </a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
 
 
              <!-- Footer -->
              <p style="font-size: 12px; color: #666; margin-top: 30px; line-height: 1.5; margin: 0;">
                This is an automated email from <strong>Signodoc</strong>.
                For questions, please contact us at <a href="mailto:signodoc@invedus.com" style="color: #0073e6;">signodoc@invedus.com</a>.
              </p>
              <p style="font-size: 12px; color: #666; line-height: 1.5; margin: 0; margin-top: 10px;">
                If you believe this email was sent in error, you can report it
                <a href="https://signodoc-l88e.vercel.app/" target="_blank" style="color: #0073e6;">here</a>.
              </p>
 
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function getSoonExpiryEmailContent(data) {
    return `<html>
<head>
<meta http-equiv='Content-Type' content='text/html; charset=UTF-8' />
</head>
<body style="font-family: Arial, sans-serif; background-color: #f5f5f5; padding: 20px;">
<div style="max-width: 600px; margin: auto; background-color: #ffffff; border: 1px solid #ddd; padding: 20px;">
 
<div style="background-color: #0808ff">
<h2 style="color: #ffffff; margin: 0; padding: 8px; font-size: 18px;">Your Plan Is About to Expire</h2>
</div>
 
<p style="margin-top: 20px; font-size: 14px; line-height: 1.6;">
 
        Hello <strong>${data?.Name}</strong>,
</p>
 
      <!-- Main Message -->
<p style="font-size: 14px; line-height: 1.6; color: #333; margin-top: 20px;">
 
        We wanted to remind you that your <strong>${data?.planDetails?.planCode}</strong> plan with <strong>Signodoc</strong> is about to expire soon.
</p>
 
      <p style="font-size: 14px; line-height: 1.6; color: #333; margin-top: 10px;">
 
        To ensure uninterrupted access to your account and services, please renew or upgrade your plan.
</p>
 
      <!-- CTA -->
<div style="margin-top: 30px; text-align: center;">
<a href="https://signodocfrontend-9ul9p.ondigitalocean.app/subscription" target="_blank"
          style="background-color: #0808ff; color: #fff; padding: 12px 24px; text-decoration: none; font-weight: bold; border-radius: 4px;">
 
          View Plans
</a>
</div>
 
      <!-- Footer -->
<p style="font-size: 12px; color: #666; margin-top: 30px; line-height: 1.5;">
 
        This is an automated email from <strong>Signodoc</strong>.  
 
        For questions, please contact us at <a href="mailto:signodoc@invedus.com" style="color: #0073e6;">signodoc@invedus.com</a>.
</p>
<p style="font-size: 12px; color: #666; line-height: 1.5;">
 
        If you believe this email was sent in error, you can report it
<a href="https://signodoc-l88e.vercel.app" target="_blank" style="color: #0073e6;">here</a>.
</p>
    </div>
</body>
</html>
 `;
}

export function getHTMLContentAfterUserDeletedAutomatically(user) {
    const templateHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Account Deleted</title>
 </head>
 <body style="margin:0; padding:0; background-color:#f4f4f4; font-family:Arial, sans-serif;">
 
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4; padding:20px;">
    <tr>
      <td align="center">
 
        <!-- Container -->
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; overflow:hidden; border:1px solid #e0e0e0;">
         
          <!-- Header -->
          <tr>
            <td style="background-color:#2d2d2d; padding:20px; text-align:center;">
              <h1 style="color:#ffffff; margin:0; font-size:24px;">Account Deleted</h1>
            </td>
          </tr>
 
          <!-- Body -->
          <tr>
            <td style="padding:30px; color:#333333; font-size:16px; line-height:1.5;">
             
              <p>Hi {{userName}},</p>
 
              <p>We’re writing to let you know that your account on <strong>{{appName}}</strong> has been <strong>deleted</strong>.</p>
 
              <p>If you did not request this action or believe this was a mistake, please contact our support team immediately at <a href="mailto:{{supportEmail}}" style="color:#0066cc;">{{supportEmail}}</a>.</p>
 
              <p>Thank you for having been part of our community. We’re sorry to see you go.</p>
 
              <p>Best regards,<br>
              The {{appName}} Team</p>
 
            </td>
          </tr>
 
          <!-- Footer -->
          <tr>
            <td style="background:#f9f9f9; text-align:center; padding:10px; font-size:12px; color:#888888;">
              © {{currentYear}} {{appName}}. All rights reserved.
            </td>
          </tr>
 
        </table>
        <!-- /Container -->
 
      </td>
    </tr>
  </table>
 
</body>
</html>
`;

    const html = templateHTML
        .replace(/{{userName}}/g, user.get("Name"))
        .replace(/{{appName}}/g, "Signodoc")
        .replace(/{{deletedAt}}/g, "")
        .replace(/{{supportEmail}}/g, "signodoc@invedus.com")
        .replace(/{{currentYear}}/g, new Date().getFullYear());

    return html;
}

export function getEmailVerifiedContent(name) {
    const emailContent = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0; padding:0; background-color:#f5f5f5; font-family:Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f5f5; padding:20px 0;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; padding:30px; border:1px solid #e1e1e1;">
           
            <!-- Header -->
 
            <!-- Message Content -->
            <tr>
              <td style="font-size:16px; color:#333333; line-height:1.6;">
                <p style="margin:0 0 15px 0;">Hi <strong>${name}</strong>,</p>
 
                <p style="margin:0 0 15px 0;">
                  Great news! Your email address has been successfully verified!
                </p>
 
                <p style="margin:0 0 15px 0;">
                  Your SignODoc account is now fully secure and ready for uninterrupted signing, sending, and document management.
                </p>
 
                <p style="margin:0 0 15px 0;">
                  If you didn’t complete this verification or feel something is wrong,
                  please contact our support team right away.
                </p>
 
                <p style="margin:0 0 15px 0;">
                  Welcome to a smoother signing experience.
                </p>
 
                <p style="margin:0;">
                  Warm regards,<br>
                  <strong>The SignODoc Team</strong>
                </p>
              </td>
            </tr>
 
            <tr><td style="height:30px;"></td></tr>
 
            <!-- Footer -->
            <tr>
              <td style="font-size:14px; color:#777777; text-align:center; line-height:1.5;">
                <p style="margin:0;">Support: <a href="mailto:support@signodoc.com" style="color:#0073e6; text-decoration:none;">support@signodoc.com</a></p>
                <p style="margin:5px 0;">
                  <a href="https://signodocfrontend-9ul9p.ondigitalocean.app/privacy" style="color:#0073e6; text-decoration:none;">Privacy Policy</a> |
                  <a href="https://signodocfrontend-9ul9p.ondigitalocean.app/terms" style="color:#0073e6; text-decoration:none;">Terms of Service</a>
                </p>
                <p style="margin:10px 0 0 0;">© {Year} SignODoc. All rights reserved.</p>
              </td>
            </tr>
 
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
    return emailContent;
}

export function getDeclineDocContent(username, declinedBy) {
    const content = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0; padding:0; background-color:#f5f5f5; font-family:Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f5f5; padding:20px 0;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; padding:30px; border:1px solid #e1e1e1;">
 
            <!-- Header -->
                <tr>
              <td style="background:linear-gradient(90deg,#2563eb,#4f46e5); padding:25px; text-align:center;">
                <h2 style="margin:0; color:#ffffff; font-size:22px; letter-spacing:0.5px;">
                  SignODoc Alert
                </h2>
                <p style="margin:5px 0 0; color:#e0e7ff; font-size:13px;">
                  Document Status Update
                </p>
              </td>
            </tr>
 
            <!-- Body Content -->
            <tr>
              <td style="font-size:16px; padding:30px; color:#333333; line-height:1.6;">
               
                <p style="margin:0 0 15px 0; font-size:20px;">Hi <strong>${username}</strong>,</p>
 
                <p style="margin:0 0 15px 0;">
                  We wanted to let you know that one of your recipients (${declinedBy}) has declined to sign your document.
                </p>
 
                <p style="margin:0 0 15px 0;">
                  You can view the details and the reason (if provided) by logging into your SignODoc dashboard under the
                  <strong>Pending Documents</strong> section.
                </p>
 
                <p style="margin:0 0 15px 0;">
                  Since the document was declined, you may need to update the document or recipient details and create a new signing request if you still need the signatures.
                </p>
 
                <p style="margin:0 0 15px 0;">
                  If you didn’t initiate this request or notice any unusual activity, please contact our support team immediately.
                </p>
 
                <p style="margin:0 0 15px 0;">
                  Thank you for using SignODoc for secure and transparent document workflows.
                </p>
 
                <p style="margin:0;">
                  Warm regards,<br>
                  <strong>The SignODoc Team</strong>
                </p>
              </td>
            </tr>
 
            <tr><td style="height:30px;"></td></tr>
 
            <!-- Footer -->
            <tr>
              <td style="font-size:14px; color:#777777; text-align:center; line-height:1.5;">
               
                <p style="margin:0 0 10px 0;">
                  You’re receiving this email because you created a signing request through your SignODoc account.
                </p>
 
                <p style="margin:0;">
                  Support: <a href="mailto:support@signodoc.com" style="color:#0073e6; text-decoration:none;">support@signodoc.com</a>
                </p>
 
                <p style="margin:5px 0;">
                  <a href="https://signodocfrontend-9ul9p.ondigitalocean.app/privacy" style="color:#0073e6; text-decoration:none;">Privacy Policy</a> |
                  <a href="https://signodocfrontend-9ul9p.ondigitalocean.app/terms" style="color:#0073e6; text-decoration:none;">Terms of Service</a>
                </p>
 
                <p style="margin:10px 0 0 0;">© {Year} SignODoc. All rights reserved.</p>
 
              </td>
            </tr>
 
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
    return content;
}

export function getUserSignUpContent(username) {
    return `
 
 
<!DOCTYPE html>
<html>
  <body style="margin:0; padding:0; background:#f4f6f9; font-family:Arial, sans-serif;">
   
    <table width="100%" cellpadding="0" cellspacing="0" style="padding:30px 0;">
      <tr>
        <td align="center">
 
          <!-- Main Container -->
          <table width="600" cellpadding="0" cellspacing="0"
            style="background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 20px rgba(0,0,0,0.08);">
 
            <!-- Header -->
            <tr>
              <td style="background:linear-gradient(135deg,#4f46e5,#3b82f6); padding:30px; text-align:center;">
                <h1 style="color:#ffffff; margin:0; font-size:26px;">
                  Welcome to SignODoc 🚀
                </h1>
                <p style="color:#e0e7ff; margin-top:8px; font-size:14px;">
                  Smart. Fast. Secure document signing.
                </p>
              </td>
            </tr>
 
            <!-- Content -->
            <tr>
              <td style="padding:30px;">
 
                <h2 style="color:#111827; margin-bottom:10px;">
                  Hi ${username},
                </h2>
               
                        <p style="color:#555555; font-size:15px; line-height:22px; margin:0 0 15px;">
                  Welcome to <strong>SignODoc!</strong> We’re thrilled to have you here!
                </p>
 
                <p style="color:#4b5563; font-size:15px; line-height:24px;">
                    You’ve just unlocked a smarter, faster, and more secure way to handle documents. Whether you’re signing, sending, or managing important files, SignODoc is built to make every step effortless, reliable, and stress-free.
                </p>
               
                <h3 style="color:#333333; margin:20px 0 10px; font-size:18px;">Here’s what you can do right away:</h3>
                <ul style="color:#555555; font-size:15px; line-height:22px; padding-left:40px; margin:0 0 20px;">
                  <li>✔ Create or upload your first document</li>
                  <li>✔ Add signers and set signing order</li>
                  <li>✔ Use your preferred signature style (Draw, Type, Upload)</li>
                  <li>✔ Track progress in real time</li>
                  <li>✔ Access your dashboard across any
 
                <!-- CTA Button -->
                <div style="text-align:center; margin:30px 0;">
                  <a href="${dashboardLink}" target="_blank"
                    style="background:#4f46e5; color:#fff; padding:14px 30px;
                    border-radius:8px; text-decoration:none; font-weight:bold; display:inline-block;">
                    Go to Dashboard
                  </a>
                </div>
 
                <!-- Features Section -->
                <h3 style="color:#111827; margin-bottom:15px;">
                  Get started in seconds:
                </h3>
 
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:10px;">
                      <div style="background:#f9fafb; padding:15px; border-radius:8px;">
                        📄 Upload & manage documents
                      </div>
                    </td>
                    <td style="padding:10px;">
                      <div style="background:#f9fafb; padding:15px; border-radius:8px;">
                        ✍️ Add signatures easily
                      </div>
                    </td>
                  </tr>
 
                  <tr>
                    <td style="padding:10px;">
                      <div style="background:#f9fafb; padding:15px; border-radius:8px;">
                        👥 Add signers & workflows
                      </div>
                    </td>
                    <td style="padding:10px;">
                      <div style="background:#f9fafb; padding:15px; border-radius:8px;">
                        📊 Track progress in real-time
                      </div>
                    </td>
                  </tr>
                </table>
 
                <!-- Info Section -->
                <p style="color:#4b5563; font-size:15px; margin-top:25px;">
                  🔐And yes, everything is encrypted, compliant, and designed with your privacy and security first.
                </p>
               
                         <h3 style="color:#333333; margin:20px 0 10px; font-size:18px;">We’re here if you need us</h3>
                <p style="color:#555555; font-size:15px; line-height:22px; margin:0 0 20px;">
                  If you ever get stuck or have a question, our support team is just a message away. Simply reply to this email or visit our Help Center.
                </p>
 
                <p style="color:#333333; font-size:15px; line-height:22px; margin:0 0 20px;">
                  Welcome again to SignODoc: where signing becomes simple.
                </p>
               
                    <h3 style="color:#333333; margin:20px 0 10px; font-size:18px;">Need a quick start?</h3>
                <p style="color:#555555; font-size:15px; line-height:22px; margin:0 0 15px;">
                  Visit your dashboard anytime to explore templates, manage preferences, and customize your signature and stamp.
                </p>
       
 
                <!-- Help Section -->
                <div style="background:#f3f4f6; padding:20px; border-radius:8px; margin-top:25px;">
                  <p style="margin:0; color:#374151; font-size:14px;">
                    Need help? Just reply to this email or contact our support team anytime.
                  </p>
                </div>
               
                            <p style="color:#333333; font-size:15px; line-height:22px; margin:10px 0 20px;">
                  Warm regards,<br>
                  <strong>The SignODoc Team</strong>
                </p>
 
                <!-- Footer -->
                <hr style="margin:30px 0; border:none; border-top:1px solid #e5e7eb;">
 
                <p style="text-align:center; font-size:13px; color:#6b7280;">
                  support@signodoc.com
                </p>
 
                <p style="text-align:center; font-size:12px; color:#9ca3af;">
                  © 2025 SignODoc. All rights reserved.
                </p>
 
              </td>
            </tr>
 
          </table>
 
        </td>
      </tr>
    </table>
 
  </body>
</html>
 
 
  `;
}

export const getUserSignUpByAdminContent = (data) => {
    return `
  <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Account Created</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f4f4;
      margin: 0;
      padding: 0;
    }
    .container {
      width: 100%;
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .header {
      background-color: #4a90e2;
      color: #ffffff;
      padding: 20px;
      text-align: center;
    }
    .header img {
      max-width: 120px;
      margin-bottom: 10px;
    }
    .content {
      padding: 30px;
      color: #333333;
      line-height: 1.5;
    }
    .button {
      display: inline-block;
      background-color: #4a90e2;
      color: #ffffff;
      padding: 15px 25px;
      text-decoration: none;
      border-radius: 5px;
      margin-top: 20px;
      font-weight: bold;
    }
    .footer {
      text-align: center;
      padding: 20px;
      font-size: 12px;
      color: #777777;
      background-color: #f4f4f4;
    }
  </style>
</head>
<body>
  <div class="container">
 
    <!-- Header -->
    <div class="header">
      <!-- Optional: Your Logo Here -->
      <h2>Welcome to SignOdoc!</h2>
    </div>
 
    <!-- Main Content -->
    <div class="content">
      <p>Hi <strong>${data?.name}</strong>,</p>
 
      <p>Your account has been successfully created by the administrator. Below are your login details:</p>
 
      <p><strong>Username:</strong> ${data?.username}<br>
      <strong>Temporary Password:</strong> ${data?.password}</p>
 
      <p>For your security, please change your password as soon as you log in for the first time.</p>
 
      <!-- Optional Button to Login -->
<a href="${process.env.CLIENT_URL}" target="_blank" class="button">
  Login to Your Account
</a>
 
      <p>If you didn’t expect this email or have any questions, feel free to reach out to our support team.</p>
 
      <p>Thank you,<br>
      The SignOdoc Team</p>
    </div>
 
    <!-- Footer -->
    <div class="footer">
      &copy; ${new Date().getFullYear()} SignOdoc. All rights reserved.
    </div>
 
  </div>
</body>
</html>
 
  `;
};
Signodoc
