import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Helper to build email text and HTML
  function generateEmailTemplates(inquiry: any, inquiryId: string, submissionDate: string) {
    const textContent = `
NEW EVENT RENTAL & LOGISTICS INQUIRY
====================================
Reference ID: ${inquiryId}
Submitted: ${submissionDate}

CLIENT DETAILS:
- Name: ${inquiry.clientName}
- Email: ${inquiry.clientEmail}
- Phone: ${inquiry.clientPhone || "Not provided"}

EVENT SCHEDULE & LOCATION:
- Event Date: ${inquiry.eventDate || "Not provided"}
- Operating Window: ${inquiry.startTime || "08:00"} to ${inquiry.endTime || "18:00"} (${(inquiry.durationHours || 0).toFixed(1)} hrs)
- Location/Venue: ${inquiry.eventLocation || "Not provided"}
- Ontario Region: ${inquiry.regionName || inquiry.regionId || "Ontario"}

EQUIPMENT MANIFEST:
- Chairs: ${inquiry.chairName || inquiry.chairId || "None"} (Quantity: ${inquiry.chairCount || 0})
- Tables: ${inquiry.tableName || inquiry.tableId || "None"} (Quantity: ${inquiry.tableCount || 0})
- Tents: ${inquiry.tentName || inquiry.tentId || "None"} (Quantity: ${inquiry.tentCount || 0})
- Layout Style: ${inquiry.layoutStyle || "Custom"}

LOGISTICS & PERMITS:
- Setup & Tear-Down Service: ${inquiry.hasSetupAndTearDown ? "YES - Required" : "No"}
- Municipal Permit Acquisition: ${inquiry.hasPermitProcess ? "YES - Required" : "No"}
- Full Site Logistics Management: ${inquiry.hasFullLogistics ? "YES - Required" : "No"}
- Delivery & Transport: Charges based upon distance to event location

SPECIAL INSTRUCTIONS / NOTES:
${inquiry.specialInstructions || "None provided"}

------------------------------------
Recipient: info@eprentals.ca
Sender: info@eprentals.ca
Reply-To: ${inquiry.clientEmail}
    `.trim();

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Event Inquiry</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; color: #1e293b; margin: 0; padding: 24px;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
    
    <!-- Header -->
    <div style="background-color: #0f172a; color: #ffffff; padding: 24px; text-align: left; border-bottom: 3px solid #f59e0b;">
      <h2 style="margin: 0 0 6px 0; font-size: 20px; color: #ffffff; letter-spacing: -0.5px;">EP Event & Party Rentals Ltd</h2>
      <p style="margin: 0; font-size: 13px; color: #94a3b8; font-family: monospace;">INQUIRY DISPATCH REF: <span style="color: #fbbf24; font-weight: bold;">${inquiryId}</span></p>
    </div>

    <!-- Main Content -->
    <div style="padding: 24px;">
      
      <!-- Alert Banner -->
      <div style="background-color: #fef3c7; border: 1px solid #fde68a; border-radius: 8px; padding: 12px 16px; margin-bottom: 20px;">
        <p style="margin: 0; font-size: 13px; color: #92400e; font-weight: 600;">
          ⚡ New booking inquiry submitted from the online planner.
        </p>
      </div>

      <!-- Client Info Box -->
      <div style="margin-bottom: 20px; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; background-color: #f8fafc;">
        <h3 style="margin: 0 0 12px 0; font-size: 13px; font-weight: 700; text-transform: uppercase; color: #475569; letter-spacing: 0.5px;">Client Information</h3>
        <table style="width: 100%; font-size: 13px; border-collapse: collapse;">
          <tr>
            <td style="padding: 4px 0; color: #64748b; width: 35%;">Client Name:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${inquiry.clientName}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #64748b;">Client Email:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;"><a href="mailto:${inquiry.clientEmail}" style="color: #d97706; text-decoration: none;">${inquiry.clientEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #64748b;">Phone Number:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;"><a href="tel:${inquiry.clientPhone}" style="color: #0f172a; text-decoration: none;">${inquiry.clientPhone || "N/A"}</a></td>
          </tr>
        </table>
      </div>

      <!-- Event Details -->
      <div style="margin-bottom: 20px; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; background-color: #f8fafc;">
        <h3 style="margin: 0 0 12px 0; font-size: 13px; font-weight: 700; text-transform: uppercase; color: #475569; letter-spacing: 0.5px;">Event Location & Timing</h3>
        <table style="width: 100%; font-size: 13px; border-collapse: collapse;">
          <tr>
            <td style="padding: 4px 0; color: #64748b; width: 35%;">Event Date:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${inquiry.eventDate || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #64748b;">Schedule Window:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${inquiry.startTime || "08:00"} to ${inquiry.endTime || "18:00"} (${(inquiry.durationHours || 0).toFixed(1)} hrs)</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #64748b;">Venue / Address:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${inquiry.eventLocation || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #64748b;">Jurisdiction:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${inquiry.regionName || inquiry.regionId || "Ontario"}</td>
          </tr>
        </table>
      </div>

      <!-- Equipment Manifest -->
      <div style="margin-bottom: 20px; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; background-color: #f8fafc;">
        <h3 style="margin: 0 0 12px 0; font-size: 13px; font-weight: 700; text-transform: uppercase; color: #475569; letter-spacing: 0.5px;">Equipment Specification</h3>
        <table style="width: 100%; font-size: 13px; border-collapse: collapse;">
          <tr>
            <td style="padding: 4px 0; color: #64748b; width: 35%;">Chairs Selected:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${inquiry.chairName || inquiry.chairId || "None"} &times; <strong>${inquiry.chairCount || 0}</strong></td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #64748b;">Tables Selected:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${inquiry.tableName || inquiry.tableId || "None"} &times; <strong>${inquiry.tableCount || 0}</strong></td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #64748b;">Tents Selected:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600;">${inquiry.tentName || inquiry.tentId || "None"} &times; <strong>${inquiry.tentCount || 0}</strong></td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #64748b;">Arrangement:</td>
            <td style="padding: 4px 0; color: #0f172a; font-weight: 600; text-transform: capitalize;">${inquiry.layoutStyle || "Standard"} Alignment</td>
          </tr>
        </table>
      </div>

      <!-- Logistics Services -->
      <div style="margin-bottom: 20px; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; background-color: #f8fafc;">
        <h3 style="margin: 0 0 12px 0; font-size: 13px; font-weight: 700; text-transform: uppercase; color: #475569; letter-spacing: 0.5px;">Logistics & Permitting Scope</h3>
        <ul style="margin: 0; padding-left: 18px; font-size: 13px; color: #334155;">
          <li style="margin-bottom: 6px;">Setup & Tear-down Crew: <strong>${inquiry.hasSetupAndTearDown ? '<span style="color:#059669;">INCLUDED</span>' : '<span style="color:#94a3b8;">NOT REQUESTED</span>'}</strong></li>
          <li style="margin-bottom: 6px;">Municipal Permit Acquisition: <strong>${inquiry.hasPermitProcess ? '<span style="color:#059669;">INCLUDED</span>' : '<span style="color:#94a3b8;">NOT REQUESTED</span>'}</strong></li>
          <li style="margin-bottom: 6px;">Turnkey Site Logistics Management: <strong>${inquiry.hasFullLogistics ? '<span style="color:#059669;">INCLUDED</span>' : '<span style="color:#94a3b8;">NOT REQUESTED</span>'}</strong></li>
          <li style="margin-bottom: 6px;">Delivery & Transport: <strong>Charges based upon distance</strong></li>
        </ul>
      </div>

      <!-- Special Instructions -->
      ${
        inquiry.specialInstructions
          ? `
      <div style="margin-bottom: 20px; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; background-color: #ffffff;">
        <h3 style="margin: 0 0 8px 0; font-size: 13px; font-weight: 700; text-transform: uppercase; color: #475569;">Special Instructions</h3>
        <p style="margin: 0; font-size: 13px; color: #334155; line-height: 1.5; white-space: pre-wrap;">${inquiry.specialInstructions}</p>
      </div>`
          : ""
      }

      <!-- Footer Action -->
      <div style="text-align: center; margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0;">
        <a href="mailto:${inquiry.clientEmail}?subject=Re:%20Quote%20Inquiry%20${inquiryId}%20-%20EP%20Event%20%26%20Party%20Rentals%20Ltd" style="display: inline-block; background-color: #f59e0b; color: #0f172a; font-weight: bold; text-decoration: none; padding: 12px 24px; border-radius: 10px; font-size: 13px;">
          Reply to Client Directly
        </a>
      </div>

    </div>

    <!-- Card Footer -->
    <div style="background-color: #f1f5f9; padding: 16px 24px; text-align: center; font-size: 11px; color: #64748b; border-top: 1px solid #e2e8f0;">
      <p style="margin: 0;">EP Event & Party Rentals &bull; Ontario Event Logistics</p>
      <p style="margin: 4px 0 0 0;">Inquiry dispatched to <strong>info@eprentals.ca</strong> from <strong>info@eprentals.ca</strong></p>
    </div>

  </div>
</body>
</html>
    `.trim();

    return { textContent, htmlContent };
  }

  // Intelligent SMTP Host Resolver & Validator
  function resolveSmtpHost(host?: string, user?: string): { host: string | null; warning?: string } {
    const trimmedUser = (user || "").trim().toLowerCase();
    const trimmedHost = (host || "").trim();

    if (!trimmedHost) {
      if (trimmedUser.includes("@gmail.com") || trimmedUser.includes("@googlemail.com")) {
        return { host: "smtp.gmail.com" };
      }
      if (trimmedUser.includes("@outlook.com") || trimmedUser.includes("@hotmail.com") || trimmedUser.includes("@live.com")) {
        return { host: "smtp.office365.com" };
      }
      if (trimmedUser.includes("@yahoo.com")) {
        return { host: "smtp.mail.yahoo.com" };
      }
      return { host: null };
    }

    // Check if host is an invalid single word without dots (like 'Pkrohit' or 'gmail')
    if (!trimmedHost.includes(".") && trimmedHost.toLowerCase() !== "localhost") {
      if (trimmedHost.toLowerCase() === "gmail" || trimmedUser.includes("@gmail.com")) {
        return { host: "smtp.gmail.com", warning: `Auto-resolved '${trimmedHost}' to 'smtp.gmail.com'` };
      }
      if (trimmedHost.toLowerCase() === "outlook" || trimmedHost.toLowerCase() === "office365" || trimmedUser.includes("@outlook.com")) {
        return { host: "smtp.office365.com", warning: `Auto-resolved '${trimmedHost}' to 'smtp.office365.com'` };
      }
      return { 
        host: null, 
        warning: `Invalid SMTP_HOST '${trimmedHost}'. A valid hostname must include a domain (e.g., 'smtp.gmail.com', 'smtp.office365.com', or 'mail.eprentals.ca').` 
      };
    }

    return { host: trimmedHost };
  }

  // API Route: Email Dispatch Health & Configuration Status Check
  app.get("/api/email-status", (_req, res) => {
    const rawSmtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const resendKey = process.env.RESEND_API_KEY;
    const sendgridKey = process.env.SENDGRID_API_KEY;

    const { host: resolvedHost, warning: hostWarning } = resolveSmtpHost(rawSmtpHost, smtpUser);
    const isConfigured = Boolean((resolvedHost && smtpUser) || resendKey || sendgridKey);
    const activeProvider = resendKey
      ? "Resend API"
      : sendgridKey
      ? "SendGrid API"
      : resolvedHost
      ? `SMTP (${resolvedHost})`
      : "Operations Queue + Direct Mailto Relay";

    res.json({
      isConfigured,
      activeProvider,
      targetRecipient: "info@eprentals.ca",
      senderAddress: "info@eprentals.ca",
      smtpHost: resolvedHost ? `${resolvedHost}:${process.env.SMTP_PORT || 587}` : null,
      rawSmtpHost: rawSmtpHost || null,
      smtpUser: smtpUser ? `${smtpUser.slice(0, 3)}***` : null,
      hostWarning: hostWarning || null,
      hasResendKey: Boolean(resendKey),
      hasSendgridKey: Boolean(sendgridKey),
    });
  });

  // API Route: Test Email Dispatch Connection
  app.post("/api/test-email", async (_req, res) => {
    const resendApiKey = process.env.RESEND_API_KEY;
    const sendgridApiKey = process.env.SENDGRID_API_KEY;
    const rawSmtpHost = process.env.SMTP_HOST;
    const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;

    // Test Resend if configured
    if (resendApiKey) {
      try {
        const fromAddress = process.env.RESEND_FROM || process.env.SMTP_FROM || "EP Event Rentals <onboarding@resend.dev>";
        const resp = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromAddress.includes("@eprentals.ca") ? "EP Event Rentals <onboarding@resend.dev>" : fromAddress,
            to: ["delivered@resend.dev"],
            subject: "[EP Rentals] System Test Email",
            text: "This is a test notification from the EP Event Rentals dispatch system.",
          }),
        });
        const data = await resp.json();
        if (resp.ok) {
          res.json({
            success: true,
            message: `Resend API connection verified successfully (ID: ${data.id})!`,
          });
          return;
        } else {
          res.status(400).json({
            success: false,
            error: `Resend: ${data.message || data.name || "Verification failed"}`,
          });
          return;
        }
      } catch (resendErr: any) {
        res.status(400).json({
          success: false,
          error: `Resend test error: ${resendErr.message}`,
        });
        return;
      }
    }

    const { host: resolvedHost, warning: hostWarning } = resolveSmtpHost(rawSmtpHost, smtpUser);

    if (hostWarning) {
      res.status(400).json({
        success: false,
        error: hostWarning,
      });
      return;
    }

    if (!resolvedHost || !smtpUser || !smtpPass) {
      res.status(400).json({
        success: false,
        error: "No email provider configured. Please provide RESEND_API_KEY or SMTP credentials in settings.",
      });
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: resolvedHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        connectionTimeout: 5000,
        greetingTimeout: 5000,
        socketTimeout: 8000,
        tls: {
          rejectUnauthorized: false,
        },
      });

      await transporter.verify();
      res.json({
        success: true,
        message: `SMTP connection to ${resolvedHost}:${smtpPort} verified successfully!`,
      });
    } catch (err: any) {
      let message = err.message;
      if (err.code === "EAI_AGAIN" || err.code === "ENOTFOUND") {
        message = `DNS lookup failed for host '${resolvedHost}'. Please specify a valid hostname (e.g. smtp.gmail.com).`;
      } else if (err.code === "EAUTH") {
        message = `Authentication failed for user '${smtpUser}'. Please verify user and password/app-password.`;
      }
      res.status(400).json({
        success: false,
        error: message,
      });
    }
  });

  // API Route: Health Check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API Route: Submit and Email Inquiry
  app.post("/api/send-inquiry", async (req, res) => {
    try {
      const inquiry = req.body;

      if (!inquiry || !inquiry.clientEmail || !inquiry.clientName) {
        res.status(400).json({ error: "Missing required inquiry fields." });
        return;
      }

      const inquiryId = inquiry.id || `OER-${Math.floor(100000 + Math.random() * 900000)}`;
      const submissionDate = new Date().toLocaleString("en-CA", {
        timeZone: "America/Toronto",
        dateStyle: "full",
        timeStyle: "medium",
      });

      // Prepare email content
      const subject = `[New Inquiry] ${inquiryId} - ${inquiry.clientName} (${inquiry.eventDate || "Date TBD"})`;
      const { textContent, htmlContent } = generateEmailTemplates(inquiry, inquiryId, submissionDate);

      // Generate mailto link for seamless direct dispatch fallback
      const mailtoUrl = `mailto:info@eprentals.ca?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(textContent)}`;

      // 1. Check Resend API
      const resendApiKey = process.env.RESEND_API_KEY;
      if (resendApiKey) {
        try {
          const defaultFrom = process.env.RESEND_FROM || process.env.SMTP_FROM || "EP Event Rentals <onboarding@resend.dev>";
          // Try primary from address
          let resendResp = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendApiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: defaultFrom,
              to: ["info@eprentals.ca"],
              reply_to: inquiry.clientEmail,
              subject,
              text: textContent,
              html: htmlContent,
            }),
          });
          let resendData = await resendResp.json();

          // If custom domain unverified, retry automatically with onboarding@resend.dev
          if (!resendResp.ok && (resendData?.name === "validation_error" || resendData?.message?.toLowerCase().includes("domain")) && defaultFrom !== "EP Event Rentals <onboarding@resend.dev>") {
            console.warn(`[Resend Notice] Custom domain not verified on Resend. Retrying with onboarding@resend.dev...`);
            resendResp = await fetch("https://api.resend.com/emails", {
              method: "POST",
              headers: {
                Authorization: `Bearer ${resendApiKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                from: "EP Event Rentals <onboarding@resend.dev>",
                to: ["info@eprentals.ca"],
                reply_to: inquiry.clientEmail,
                subject,
                text: textContent,
                html: htmlContent,
              }),
            });
            resendData = await resendResp.json();
          }

          if (resendResp.ok) {
            console.log(`[Resend Email Dispatched] ID:`, resendData.id);
            res.status(200).json({
              success: true,
              delivered: true,
              provider: "Resend",
              message: "Inquiry successfully dispatched to info@eprentals.ca via Resend",
              inquiryId,
              recipient: "info@eprentals.ca",
              from: "info@eprentals.ca",
              mailtoUrl,
            });
            return;
          } else {
            console.warn(`[Resend Dispatch Notice]:`, resendData?.message || resendData);
          }
        } catch (resendErr: any) {
          console.error(`[Resend Error]:`, resendErr?.message || resendErr);
        }
      }

      // 2. Check SendGrid API
      const sendgridApiKey = process.env.SENDGRID_API_KEY;
      if (sendgridApiKey) {
        try {
          const sgResp = await fetch("https://api.sendgrid.com/v3/mail/send", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${sendgridApiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              personalizations: [{ to: [{ email: "info@eprentals.ca" }] }],
              from: { email: "info@eprentals.ca", name: "EP Event & Party Rentals" },
              reply_to: { email: inquiry.clientEmail, name: inquiry.clientName },
              subject,
              content: [
                { type: "text/plain", value: textContent },
                { type: "text/html", value: htmlContent },
              ],
            }),
          });
          if (sgResp.ok || sgResp.status === 202) {
            console.log(`[SendGrid Email Dispatched]`);
            res.status(200).json({
              success: true,
              delivered: true,
              provider: "SendGrid",
              message: "Inquiry successfully dispatched to info@eprentals.ca via SendGrid",
              inquiryId,
              recipient: "info@eprentals.ca",
              from: "info@eprentals.ca",
              mailtoUrl,
            });
            return;
          }
        } catch (sgErr) {
          console.error(`[SendGrid Error]`, sgErr);
        }
      }

      // 3. Check Nodemailer SMTP
      const rawSmtpHost = process.env.SMTP_HOST;
      const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
      const smtpUser = process.env.SMTP_USER;
      const smtpPass = process.env.SMTP_PASS;
      const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;

      const { host: resolvedHost, warning: hostWarning } = resolveSmtpHost(rawSmtpHost, smtpUser);

      if (rawSmtpHost && !resolvedHost) {
        console.warn(`[SMTP Warning] Invalid SMTP host configuration: ${hostWarning}`);
      }

      if (resolvedHost && smtpUser && smtpPass) {
        try {
          const transporter = nodemailer.createTransport({
            host: resolvedHost,
            port: smtpPort,
            secure: smtpSecure,
            auth: {
              user: smtpUser,
              pass: smtpPass,
            },
            connectionTimeout: 5000,
            greetingTimeout: 5000,
            socketTimeout: 8000,
            tls: {
              rejectUnauthorized: false,
            },
          });

          const info = await transporter.sendMail({
            from: process.env.SMTP_FROM || `"EP Event & Party Rentals" <info@eprentals.ca>`,
            to: "info@eprentals.ca",
            replyTo: inquiry.clientEmail,
            subject,
            text: textContent,
            html: htmlContent,
          });

          console.log(`[Email Dispatched via SMTP (${resolvedHost})] To: info@eprentals.ca | ID: ${info.messageId}`);
          res.status(200).json({
            success: true,
            delivered: true,
            provider: `SMTP (${resolvedHost})`,
            message: "Inquiry successfully emailed to info@eprentals.ca via SMTP",
            inquiryId,
            recipient: "info@eprentals.ca",
            from: "info@eprentals.ca",
            transportInfo: `Message ID: ${info.messageId}`,
            mailtoUrl,
          });
          return;
        } catch (smtpErr: any) {
          let explanation = smtpErr.message;
          if (smtpErr.code === "EAI_AGAIN" || smtpErr.code === "ENOTFOUND") {
            explanation = `DNS lookup failed for '${resolvedHost}'. Ensure SMTP_HOST is a valid domain (e.g., smtp.gmail.com, smtp.office365.com, or mail.eprentals.ca).`;
          } else if (smtpErr.code === "EAUTH" || smtpErr.responseCode === 535) {
            explanation = `SMTP authentication failed for user '${smtpUser}'. If using Gmail, please use an App Password instead of your regular account password.`;
          } else if (smtpErr.code === "ETIMEDOUT") {
            explanation = `Connection to '${resolvedHost}:${smtpPort}' timed out.`;
          }

          console.error(`[SMTP Connection/Auth Notice]:`, explanation);
          res.status(200).json({
            success: true,
            delivered: false,
            provider: `SMTP (${resolvedHost}) - Offline`,
            smtpError: explanation,
            message: explanation,
            inquiryId,
            recipient: "info@eprentals.ca",
            from: "info@eprentals.ca",
            mailtoUrl,
          });
          return;
        }
      }

      // 4. Default: Log formatted dispatch when SMTP / API credentials have not been configured yet
      console.log(`====================================================`);
      console.log(`[INQUIRY RECORDED & READY TO DISPATCH]`);
      console.log(`FROM: "EP Event & Party Rentals" <info@eprentals.ca>`);
      console.log(`TO: info@eprentals.ca`);
      console.log(`REPLY-TO: ${inquiry.clientEmail}`);
      console.log(`SUBJECT: ${subject}`);
      console.log(`INQUIRY ID: ${inquiryId}`);
      console.log(`DETAILS:`);
      console.log(textContent);
      console.log(`====================================================`);

      res.status(200).json({
        success: true,
        delivered: false,
        provider: "Local Operations Queue",
        message: "Inquiry logged to operations queue. (Add SMTP_HOST/SMTP_USER/SMTP_PASS or RESEND_API_KEY in Settings to enable direct cloud SMTP delivery)",
        inquiryId,
        recipient: "info@eprentals.ca",
        from: "info@eprentals.ca",
        mailtoUrl,
      });
    } catch (err: any) {
      console.error("[Email Error]", err);
      res.status(500).json({
        error: "Failed to process inquiry email dispatch.",
        details: err?.message || "Unknown error",
      });
    }
  });

  // Vite middleware for development / Static files for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EP Event Rentals Server running on http://localhost:${PORT}`);
  });
}

startServer();
