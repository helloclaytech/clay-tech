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
    const generatedId = `msg_mock_${Date.now()}`;
    const payload = { 
      _id: generatedId, 
      name, 
      email, 
      phone: phone || "", 
      message, 
      createdAt: new Date() 
    };

    let recordId = "";
    let mode = "fallback";

    if (db) {
      // Save directly to MongoDB Atlas
      const record = await Contact.create({
        name,
        email,
        phone: phone || "",
        message,
        createdAt: payload.createdAt
      });
      recordId = record._id;
      mode = "mongodb";
    } else {
      // Fallback local memory array
      localMessages.push(payload);
      recordId = generatedId;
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

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing required query parameter: id" }, { status: 400 });
    }

    const db = await dbConnect();
    let deleted = false;

    if (db) {
      const record = await Contact.findByIdAndDelete(id);
      if (record) deleted = true;
    } else {
      const idx = localMessages.findIndex(m => m._id === id);
      if (idx !== -1) {
        localMessages.splice(idx, 1);
        deleted = true;
      }
    }

    if (!deleted) {
      return NextResponse.json({ error: "Message record not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, id });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
