"use strict";

import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Contact } from "@/lib/models";
import { sendContactEmails } from "@/lib/mail";

// In-memory fallback database for local review when MongoDB URI is absent
let localMessages: any[] = [];

export async function POST(req: Request) {
  try {
    const { name, email, phone, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields (name, email, message)" },
        { status: 400 }
      );
    }

    const db = await dbConnect();
    const payload = { name, email, phone: phone || "", message, createdAt: new Date() };

    let recordId = "";
    let mode = "fallback";

    if (db) {
      // Save directly to MongoDB Atlas
      const record = await Contact.create(payload);
      recordId = record._id;
      mode = "mongodb";
    } else {
      // Fallback local memory array
      localMessages.push(payload);
      recordId = `msg_mock_${Date.now()}`;
      console.log("Recorded direct contact message in Fallback Cache:", payload);
    }

    // Try sending email notifications
    let emailSent = false;
    try {
      emailSent = await sendContactEmails({
        name,
        email,
        phone: phone || "",
        details: message,
        budget: "Not specified",
        timeline: "Not specified",
        services: []
      });
    } catch (mailErr: any) {
      console.error("Failed to send emails:", mailErr);
    }

    return NextResponse.json({ success: true, id: recordId, mode, emailSent });
  } catch (err: any) {
    console.error("API contact error:", err);
    return NextResponse.json({ error: err.message || "Failed to process request" }, { status: 500 });
  }
}

export async function GET() {
  // Secured in dashboard, returns messages
  try {
    const db = await dbConnect();
    if (db) {
      const records = await Contact.find().sort({ createdAt: -1 });
      return NextResponse.json({ success: true, data: records, mode: "mongodb" });
    } else {
      return NextResponse.json({ success: true, data: localMessages, mode: "fallback" });
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
