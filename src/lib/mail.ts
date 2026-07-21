"use strict";

import nodemailer from "nodemailer";

interface ContactMailPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  budget?: string;
  timeline?: string;
  services?: string[];
  details: string;
}

export async function sendContactEmails(payload: ContactMailPayload): Promise<boolean> {
  const { name, email, phone, company, budget, timeline, services, details } = payload;

  const smtpUser = process.env.SMTP_USER || "contact.claytech@gmail.com";
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpPass) {
    console.warn("SMTP_PASS is not configured in environment variables. Email notifications skipped.");
    return false;
  }

  // Create Nodemailer Transporter
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT || "465", 10),
    secure: process.env.SMTP_SECURE === "true" || process.env.SMTP_PORT === "465",
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  // Services label helper
  const servicesList = services && services.length > 0 ? services.join(", ") : "Not specified";

  // HTML Template for Admin Notification
  const adminHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Clay Tech Lead</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #f4f4f5; color: #18181b; margin: 0; padding: 20px; }
        .container { max-width: 600px; background-color: #ffffff; border: 1px solid #e4e4e7; border-radius: 12px; overflow: hidden; margin: 0 auto; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
        .header { background: linear-gradient(135deg, #06b6d4, #7c3aed); padding: 30px; text-align: center; color: #ffffff; }
        .header h1 { margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.025em; }
        .header p { margin: 5px 0 0 0; opacity: 0.9; font-size: 14px; }
        .content { padding: 30px; }
        .section-title { font-size: 11px; font-weight: 700; text-transform: uppercase; color: #71717a; tracking: 0.05em; margin-bottom: 12px; border-bottom: 1px solid #f4f4f5; padding-bottom: 6px; }
        .grid { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
        .grid td { padding: 8px 0; font-size: 14px; vertical-align: top; }
        .grid td.label { width: 30%; font-weight: 600; color: #52525b; }
        .grid td.value { width: 70%; color: #18181b; }
        .badge { display: inline-block; background-color: #ecfeff; border: 1px solid #cffafe; color: #0891b2; font-size: 12px; font-weight: 600; padding: 3px 8px; border-radius: 6px; margin: 2px; }
        .details-box { background-color: #fafafa; border: 1px solid #f4f4f5; border-radius: 8px; padding: 16px; font-size: 14px; line-height: 1.5; color: #27272a; white-space: pre-wrap; margin-bottom: 24px; }
        .footer { text-align: center; font-size: 12px; color: #a1a1aa; padding: 20px 30px; border-top: 1px solid #f4f4f5; background-color: #fafafa; }
        .btn-reply { display: inline-block; background-color: #06b6d4; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-size: 14px; font-weight: 700; margin-top: 10px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>New Inquiry Received</h1>
          <p>Clay Tech Lead Form Submission</p>
        </div>
        <div class="content">
          <div class="section-title">Client Details</div>
          <table class="grid">
            <tr>
              <td class="label">Name</td>
              <td class="value">${name}</td>
            </tr>
            <tr>
              <td class="label">Email</td>
              <td class="value"><a href="mailto:${email}" style="color: #06b6d4; text-decoration: none;">${email}</a></td>
            </tr>
            <tr>
              <td class="label">Phone</td>
              <td class="value">${phone || "Not provided"}</td>
            </tr>
            <tr>
              <td class="label">Company</td>
              <td class="value">${company || "Not provided"}</td>
            </tr>
          </table>

          <div class="section-title">Project Scope</div>
          <table class="grid">
            <tr>
              <td class="label">Budget</td>
              <td class="value"><span style="font-weight: 600; color: #0891b2;">${budget || "Not specified"}</span></td>
            </tr>
            <tr>
              <td class="label">Timeline</td>
              <td class="value">${timeline || "Not specified"}</td>
            </tr>
            <tr>
              <td class="label">Services</td>
              <td class="value">
                ${
                  services && services.length > 0 
                    ? services.map(s => `<span class="badge">${s}</span>`).join(" ") 
                    : "None selected"
                }
              </td>
            </tr>
          </table>

          <div class="section-title">Details / Message</div>
          <div class="details-box">${details || "No additional details provided."}</div>

          <div style="text-align: center;">
            <a href="mailto:${email}" class="btn-reply">Reply to Client</a>
          </div>
        </div>
        <div class="footer">
          Clay Tech Admin Notifications System &bull; Bengaluru, KA
        </div>
      </div>
    </body>
    </html>
  `;

  // HTML Template for User Thank You Auto-Responder
  const userHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Thank You - Clay Tech</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #fafafa; color: #18181b; margin: 0; padding: 20px; }
        .container { max-width: 600px; background-color: #ffffff; border: 1px solid #e4e4e7; border-radius: 16px; overflow: hidden; margin: 0 auto; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05); }
        .header { background: linear-gradient(135deg, #09090b, #18181b); padding: 35px 30px; text-align: left; border-bottom: 1px solid #27272a; }
        .header .logo { font-size: 20px; font-weight: 900; letter-spacing: -0.05em; color: #ffffff; text-transform: uppercase; }
        .header .logo span { color: #06b6d4; }
        .content { padding: 35px 30px; line-height: 1.6; }
        .greeting { font-size: 20px; font-weight: 700; color: #09090b; margin-top: 0; margin-bottom: 16px; }
        p { font-size: 14px; color: #4b5563; margin-bottom: 20px; }
        .recap-box { background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px; }
        .recap-title { font-size: 12px; font-weight: 700; text-transform: uppercase; color: #64748b; letter-spacing: 0.05em; margin-bottom: 12px; }
        .recap-item { font-size: 13px; margin-bottom: 8px; color: #334155; }
        .recap-item strong { color: #0f172a; }
        .footer { text-align: center; font-size: 11px; color: #94a3b8; padding: 24px 30px; border-top: 1px solid #f1f5f9; background-color: #f8fafc; }
        .footer a { color: #06b6d4; text-decoration: none; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">CLAY<span>TECH</span></div>
        </div>
        <div class="content">
          <div class="greeting">Hi ${name},</div>
          <p>Thank you for reaching out to us! We have successfully received your proposal request.</p>
          <p>One of our lead software architects is already reviewing your details. We will formulate a tailored development roadmap and get back to you with a layout plan and custom quote within the next 24 hours.</p>
          
          <div class="recap-box">
            <div class="recap-title">Summary of your submission:</div>
            <div class="recap-item"><strong>Services:</strong> ${servicesList}</div>
            ${budget ? `<div class="recap-item"><strong>Estimated Budget:</strong> ${budget}</div>` : ""}
            ${timeline ? `<div class="recap-item"><strong>Target Timeline:</strong> ${timeline}</div>` : ""}
            ${company ? `<div class="recap-item"><strong>Company:</strong> ${company}</div>` : ""}
          </div>

          <p>If you have any extra references, wireframes, or custom requests to add, simply reply directly to this email and they will be routed to your assigned engineer.</p>
          <p style="margin-bottom: 0;">Best regards,<br><strong style="color: #0f172a;">The Clay Tech Team</strong></p>
        </div>
        <div class="footer">
          &copy; ${new Date().getFullYear()} Clay Tech. All rights reserved.<br>
          Bharath Nagar, Bengaluru, KA &bull; <a href="mailto:contact.claytech@gmail.com">contact.claytech@gmail.com</a>
        </div>
      </div>
    </body>
    </html>
  `;

  let adminSent = false;
  let userSent = false;

  // 1. Send notification to admin (contact.claytech@gmail.com)
  try {
    await transporter.sendMail({
      from: `"Clay Tech Leads" <${smtpUser}>`,
      to: "contact.claytech@gmail.com",
      subject: `🔥 New Lead: ${name} (${company || "Individual"})`,
      text: `New Lead Request from ${name}.\nEmail: ${email}\nPhone: ${phone || "None"}\nCompany: ${company || "None"}\nServices: ${servicesList}\nBudget: ${budget || "None"}\nTimeline: ${timeline || "None"}\nDetails: ${details}`,
      html: adminHtml,
      replyTo: email, // Directly reply to client
    });
    adminSent = true;
    console.log("Admin notification email sent successfully.");
  } catch (err: any) {
    console.error("Failed to send admin notification email:", err.message);
  }

  // 2. Send Auto-Responder thank you to user
  try {
    await transporter.sendMail({
      from: `"Clay Tech Support" <${smtpUser}>`,
      to: email,
      subject: `Thank you for contacting Clay Tech!`,
      text: `Hi ${name},\n\nThank you for reaching out to Clay Tech! We have received your proposal request.\nOur team is reviewing your requirements and will reply within 24 hours.\n\nBest regards,\nClay Tech Team`,
      html: userHtml,
    });
    userSent = true;
    console.log(`User thank-you auto-responder email sent successfully to ${email}.`);
  } catch (err: any) {
    console.error("Failed to send user thank-you auto-responder email:", err.message);
  }

  return adminSent || userSent;
}
