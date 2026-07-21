"use strict";

import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Lead } from "@/lib/models";
import { sendContactEmails } from "@/lib/mail";

// In-memory fallback database for leads
let localLeads: any[] = [
  {
    _id: "lead_mock_1",
    name: "Vikram Malhotra",
    email: "vikram@zenithdigital.in",
    phone: "+91 9988776655",
    company: "Zenith Digital",
    budget: "₹35,000 - ₹75,000",
    timeline: "1 - 2 months",
    services: ["Website Development", "SEO"],
    details: "We want to redesign our core client portal and index listings.",
    status: "New",
    createdAt: new Date(Date.now() - 3600000 * 2) // 2 hours ago
  },
  {
    _id: "lead_mock_2",
    name: "Ananya Roy",
    email: "ananya@healthplus.org",
    phone: "+91 9888877777",
    company: "HealthPlus Clinique",
    budget: "₹75,000 - ₹1.5L+",
    timeline: "Less than 1 month",
    services: ["AI Solutions", "Custom Software Development"],
    details: "Integrate doctor slot calendars and AI chatbot for automatic bookings.",
    status: "In Progress",
    createdAt: new Date(Date.now() - 3600000 * 24) // 24 hours ago
  }
];

export async function POST(req: Request) {
  try {
    const { name, email, phone, company, budget, timeline, services, details } = await req.json();

    if (!name || !email) {
      return NextResponse.json(
        { error: "Missing required fields (name, email)" },
        { status: 400 }
      );
    }

    const db = await dbConnect();
    const payload = {
      name,
      email,
      phone: phone || "",
      company: company || "",
      budget: budget || "",
      timeline: timeline || "",
      services: services || [],
      details: details || "",
      status: "New",
      createdAt: new Date()
    };

    let recordId = "";
    let mode = "fallback";

    if (db) {
      const record = await Lead.create(payload);
      recordId = record._id;
      mode = "mongodb";
    } else {
      const generatedId = `lead_mock_${Date.now()}`;
      const mockRecord = { _id: generatedId, ...payload };
      localLeads.unshift(mockRecord);
      recordId = generatedId;
      console.log("Recorded Lead in Fallback Cache:", mockRecord);
    }

    // Try sending email notifications
    let emailSent = false;
    try {
      emailSent = await sendContactEmails({
        name,
        email,
        phone: phone || "",
        company: company || "",
        budget: budget || "Not specified",
        timeline: timeline || "Not specified",
        services: services || [],
        details: details || ""
      });
    } catch (mailErr: any) {
      console.error("Failed to send lead emails:", mailErr);
    }

    return NextResponse.json({ success: true, id: recordId, mode, emailSent });
  } catch (err: any) {
    console.error("API lead error:", err);
    return NextResponse.json({ error: err.message || "Failed to save lead" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const db = await dbConnect();
    if (db) {
      const records = await Lead.find().sort({ createdAt: -1 });
      return NextResponse.json({ success: true, data: records, mode: "mongodb" });
    } else {
      return NextResponse.json({ success: true, data: localLeads, mode: "fallback" });
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const { id, status } = await req.json();

    if (!id || !status) {
      return NextResponse.json({ error: "Missing required fields (id, status)" }, { status: 400 });
    }

    const db = await dbConnect();
    let updated = false;

    if (db) {
      const record = await Lead.findByIdAndUpdate(id, { status }, { new: true });
      if (record) updated = true;
    } else {
      const idx = localLeads.findIndex(l => l._id === id);
      if (idx !== -1) {
        localLeads[idx].status = status;
        updated = true;
      }
    }

    if (!updated) {
      return NextResponse.json({ error: "Lead record not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, id, status });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
